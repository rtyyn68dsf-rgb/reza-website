import { BRAND_RULES } from "@/lib/lead-generator/brand";

/*
 * Ontvangstcontract voor de REZA-leadgenerator (scan.rezalegal.nl /
 * profiel.rezahealthandperformance.nl). De generator draait als apart
 * Vercel-project en post via een server-to-server webhook naar
 * /api/internal/lead-generator. Deze module vertrouwt de generator niet
 * blind: elk veld wordt opnieuw gevalideerd, ingekort en ontdaan van
 * stuurtekens, en alles wat niet in het contract staat valt weg.
 *
 * Zuivere functies zonder I/O, zodat de regels los te testen zijn.
 */

export type LeadBrand = "legal" | "health";
export type LeadPriority = "high" | "standard" | "nurture";

export type LeadProfile = {
  id: string;
  title: string;
  summary: string;
  priorities: [string, string, string];
  action: string;
  route: string;
  bookingLabel: string;
  bookingUrl: string;
};

export type Lead = {
  brand: LeadBrand;
  name: string;
  email: string;
  profile: LeadProfile;
  intent: { priority: LeadPriority; timing: string; routeHint: string };
  attribution: Record<string, string>;
  sessionId: string;
  source: string;
  consent: { privacyAccepted: true; marketingOptIn: boolean; version: string; timestamp: string };
  submittedAt: string;
  /** Alleen Legal: compacte antwoord-ID's voor het interne diagnoseblok. */
  answers?: Record<string, string>;
  /** Alleen Legal: dimensiescores 0-100. */
  scores?: Record<string, number>;
};

export type LeadValidationCode =
  | "invalid_payload"
  | "invalid_brand"
  | "invalid_name"
  | "invalid_email"
  | "invalid_consent"
  | "invalid_profile"
  | "invalid_intent"
  | "invalid_session";

export type LeadParseResult = { ok: true; lead: Lead } | { ok: false; code: LeadValidationCode };

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const CODE_PATTERN = /^[a-z0-9_-]{1,40}$/;
const SESSION_PATTERN = /^[A-Za-z0-9_-]{1,80}$/;
const VERSION_PATTERN = /^[A-Za-z0-9._-]{1,50}$/;
const PRIORITIES: readonly LeadPriority[] = ["high", "standard", "nurture"];
const ATTRIBUTION_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "referrer"];
const ATTRIBUTION_KEYS = new Set(
  ATTRIBUTION_FIELDS.flatMap((field) => [`first_${field}`, `last_${field}`]),
);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Stuurtekens (incl. regeleindes) eruit, witruimte samenvoegen, inkorten. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 40) return false;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)) return false;
  return Number.isFinite(Date.parse(value));
}

export function isValidEmail(value: string): boolean {
  return value.length > 0 && value.length <= 254 && EMAIL_PATTERN.test(value);
}

/** Alleen https-links naar de eigen merkdomeinen; anders de vaste contactpagina. */
export function safeBookingUrl(value: unknown): string {
  if (typeof value !== "string" || value.length > 500) return BRAND_RULES.fallbackBookingUrl;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return BRAND_RULES.fallbackBookingUrl;
    if (!BRAND_RULES.bookingHosts.includes(url.hostname)) return BRAND_RULES.fallbackBookingUrl;
    return url.toString();
  } catch {
    return BRAND_RULES.fallbackBookingUrl;
  }
}

function parseProfile(value: unknown): LeadProfile | null {
  if (!isRecord(value)) return null;
  const id = typeof value.id === "string" && CODE_PATTERN.test(value.id) ? value.id : "";
  const title = cleanText(value.title, 120);
  const summary = cleanText(value.summary, 600);
  const action = cleanText(value.action, 300);
  const route = cleanText(value.route, 160);
  const bookingLabel = cleanText(value.bookingLabel, 120);
  if (!Array.isArray(value.priorities) || value.priorities.length !== 3) return null;
  const priorities = value.priorities.map((p) => cleanText(p, 300));
  if (!id || !title || !summary || !action || !route || !bookingLabel || priorities.some((p) => !p)) {
    return null;
  }
  return {
    id,
    title,
    summary,
    priorities: [priorities[0], priorities[1], priorities[2]],
    action,
    route,
    bookingLabel,
    bookingUrl: safeBookingUrl(value.bookingUrl),
  };
}

function parseAttribution(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, raw] of Object.entries(value)) {
    if (!ATTRIBUTION_KEYS.has(key)) continue;
    const clean = cleanText(raw, 120);
    if (clean) result[key] = clean;
  }
  return result;
}

function parseAnswers(value: unknown): Record<string, string> | undefined {
  if (!isRecord(value)) return undefined;
  const result: Record<string, string> = {};
  for (const [key, raw] of Object.entries(value).slice(0, 20)) {
    if (CODE_PATTERN.test(key) && typeof raw === "string" && CODE_PATTERN.test(raw)) result[key] = raw;
  }
  return Object.keys(result).length ? result : undefined;
}

function parseScores(value: unknown): Record<string, number> | undefined {
  if (!isRecord(value)) return undefined;
  const result: Record<string, number> = {};
  for (const [key, raw] of Object.entries(value).slice(0, 10)) {
    if (!CODE_PATTERN.test(key) || typeof raw !== "number" || !Number.isFinite(raw)) continue;
    result[key] = Math.max(0, Math.min(100, Math.round(raw)));
  }
  return Object.keys(result).length ? result : undefined;
}

export function parseLeadPayload(raw: unknown): LeadParseResult {
  if (!isRecord(raw)) return { ok: false, code: "invalid_payload" };
  if (raw.brand !== BRAND_RULES.brand) return { ok: false, code: "invalid_brand" };

  const name = cleanText(raw.name, 101);
  if (!name || name.length > 100) return { ok: false, code: "invalid_name" };

  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) return { ok: false, code: "invalid_email" };

  const consent = raw.consent;
  if (
    !isRecord(consent) ||
    consent.privacyAccepted !== true ||
    typeof consent.marketingOptIn !== "boolean" ||
    typeof consent.version !== "string" ||
    !VERSION_PATTERN.test(consent.version) ||
    !isIsoDate(consent.timestamp)
  ) {
    return { ok: false, code: "invalid_consent" };
  }

  const profile = parseProfile(raw.profile);
  if (!profile) return { ok: false, code: "invalid_profile" };

  const intent = raw.intent;
  if (
    !isRecord(intent) ||
    typeof intent.priority !== "string" ||
    !PRIORITIES.includes(intent.priority as LeadPriority) ||
    typeof intent.timing !== "string" ||
    !CODE_PATTERN.test(intent.timing) ||
    typeof intent.routeHint !== "string" ||
    !CODE_PATTERN.test(intent.routeHint)
  ) {
    return { ok: false, code: "invalid_intent" };
  }

  if (typeof raw.sessionId !== "string" || !SESSION_PATTERN.test(raw.sessionId)) {
    return { ok: false, code: "invalid_session" };
  }
  if (!isIsoDate(raw.submittedAt)) return { ok: false, code: "invalid_payload" };

  const lead: Lead = {
    brand: BRAND_RULES.brand,
    name,
    email,
    profile,
    intent: {
      priority: intent.priority as LeadPriority,
      timing: intent.timing,
      routeHint: intent.routeHint,
    },
    attribution: parseAttribution(raw.attribution),
    sessionId: raw.sessionId,
    source: cleanText(raw.source, 500),
    consent: {
      privacyAccepted: true,
      marketingOptIn: consent.marketingOptIn,
      version: consent.version,
      timestamp: consent.timestamp as string,
    },
    submittedAt: raw.submittedAt,
  };

  // Diagnosegegevens alleen waar het merk dat toestaat (Legal). Bij Health
  // vallen ruwe antwoorden en dimensiescores hier altijd weg, ook als de
  // generator ze per ongeluk toch zou meesturen.
  if (BRAND_RULES.allowDiagnostics) {
    const answers = parseAnswers(raw.answers);
    const scores = parseScores(raw.scores);
    if (answers) lead.answers = answers;
    if (scores) lead.scores = scores;
  }

  return { ok: true, lead };
}
