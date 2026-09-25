import { type NextRequest, NextResponse } from "next/server";

import { generateJarvisResponse, type JarvisResponse } from "@/lib/jarvis/orchestrator";
import { jarvisFaqs } from "@/lib/jarvis/faq";
import type { Locale } from "@/i18n/config";
import { isJarvisPublicApiEnabled, jarvisDisabledResponse } from "@/lib/jarvis/availability";

/**
 * API-route voor JARVIS AI Orchestration (L3 → L4 bridge).
 *
 * End-point: POST /api/jarvis
 *
 * Accepteert JSON:
 * ```json
 * {
 *   "query": "krachttraining en ultiede herstel",
 *   "locale": "nl",
 *   "pillars": ["training"],   // optioneel
 *   "minRating": "A",           // optioneel
 *   "maxResults": 5             // optioneel
 * }
 * ```
 *
 * Retourneert:
 * ```json
 * {
 *   "answer": "...markdown...",
 *   "citedStudies": [...],
 *   "source": "ai" | "fallback",
 *   "generatedAt": "2026-08-20T...",
 *   "warnings": [...]
   * }
 * ```
 *
 * Security: rate-gated (in-memory, per IP — zelfde pattern als contactformulier).
 * Geen auth vereist in MVP-fase 1 — response is read-only (evidence library lookup).
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

// ───────────────────────────────────────────────────────────────
// Simple in-memory rate limiter (re-use pattern from contact form)
// ───────────────────────────────────────────────────────────────

const WINDOW_MS = 60_000; // 1 minuut
const MAX_REQUESTS = 10;     // max 10 requests/minuut per IP

const recentIps = new Map<string, number[]>();
const MAX_BODY_BYTES = 16_384;
const VALID_LOCALES = ["nl", "en"] as const;
const VALID_PILLARS = ["training", "voeding", "mentaal", "prestatie", "herstel"] as const;
const VALID_RATINGS = ["A", "B", "C", "D"] as const;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentIps.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    recentIps.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentIps.set(ip, recent);
  return false;
}

// ───────────────────────────────────────────────────────────────
// Helpers
// ───────────────────────────────────────────────────────────────

/**
 * Sanitizes error objects before logging — strips potential secrets
 * from stack traces and error messages. Logs only error.message
 * and a sanitized name.
 */
function sanitizeError(err: unknown): string {
  if (err instanceof Error) {
    // Provider- en parsermeldingen kunnen URL's, payloadfragmenten of
    // credentials bevatten. Alleen het fouttype is operationeel nodig.
    return err.name;
  }
  return "UnknownError";
}

function invalidRequest(error: string, status = 400) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

// ───────────────────────────────────────────────────────────────
// Route handler
// ───────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  if (!isJarvisPublicApiEnabled()) return jarvisDisabledResponse();

  // IP extractie (Vercel x-forwarded-for of direct)
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip as string)) {
    return NextResponse.json(
      { error: "Te veel verzoeken. Probeer over een minuut opnieuw." },
      { status: 429 },
    );
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return invalidRequest("Content-Type moet application/json zijn.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return invalidRequest("Verzoek is te groot.", 413);
  }

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return invalidRequest("Ongeldige JSON.");
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return invalidRequest("Ongeldige aanvraag.");
    }

    const { query, locale = "nl", pillars, minRating, maxResults } = body as Record<string, unknown>;

    // Validatie
    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return invalidRequest("Query is verplicht.");
    }

    if (query.length > 500) {
      return invalidRequest("Query te lang (max 500 tekens).");
    }

    // Locale validatie
    if (typeof locale !== "string" || !VALID_LOCALES.includes(locale as (typeof VALID_LOCALES)[number])) {
      return invalidRequest("Ongeldige locale.");
    }

    if (
      pillars !== undefined &&
      (!Array.isArray(pillars) ||
        pillars.length > 1 ||
        pillars.some((pillar) =>
          typeof pillar !== "string" || !VALID_PILLARS.includes(pillar as (typeof VALID_PILLARS)[number])
        ))
    ) {
      return invalidRequest("Ongeldige pijlerfilter.");
    }

    if (
      minRating !== undefined &&
      (typeof minRating !== "string" ||
        !VALID_RATINGS.includes(minRating as (typeof VALID_RATINGS)[number]))
    ) {
      return invalidRequest("Ongeldige minimumrating.");
    }

    if (
      maxResults !== undefined &&
      (typeof maxResults !== "number" ||
        !Number.isInteger(maxResults) ||
        maxResults < 1 ||
        maxResults > 10)
    ) {
      return invalidRequest("maxResults moet een geheel getal van 1 tot en met 10 zijn.");
    }

    const result: JarvisResponse = await generateJarvisResponse(query.trim(), locale as Locale, {
      locale: locale as Locale,
      pillar: pillars?.[0],
      minRating: minRating as "A" | "B" | "C" | "D" | undefined,
      maxResults: (maxResults as number | undefined) ?? 5,
    });

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store, max-age=0", // geen caching van AI-responses
      },
    });
  } catch (err) {
    console.error("[/api/jarvis] Fout:", sanitizeError(err));
    return NextResponse.json(
      { error: "Interne server-fout.", source: "error" },
      { status: 500 },
    );
  }
}

/**
 * GET /api/jarvis/faqs — exposeert de FAQ-presets voor de UI.
 * Wordt door de ChatWidget gebruikt om quick-reply buttons te renderen.
 */
export async function GET(request: NextRequest) {
  if (!isJarvisPublicApiEnabled()) return jarvisDisabledResponse();

  const { searchParams } = new URL(request.url);
  const locale = (searchParams.get("locale") ?? "nl") as Locale;

  if (!["nl", "en"].includes(locale)) {
    return NextResponse.json({ error: "Ongeldige locale." }, { status: 400 });
  }

  const faqs = jarvisFaqs.map((f) => ({
    id: f.id,
    label: f.label[locale],
    query: f.query,
  }));

  return NextResponse.json({ faqs, count: faqs.length }, {
    headers: { "Cache-Control": "public, s-maxage=300" }, // FAQs zijn statisch
  });
}
