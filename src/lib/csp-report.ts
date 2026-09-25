/**
 * Maakt van een CSP-overtredingsrapport één korte, geanonimiseerde
 * logregel. Alleen de directive, het geblokkeerde domein en het pad van
 * de pagina; nooit querystrings, fragmenten, scriptfragmenten of
 * IP-adressen. Zo blijft de meetweek bruikbaar zonder dat er
 * persoonsgegevens in Vercel-logs belanden.
 */

export type CspSummary = { directive: string; blocked: string; page: string };

const MAX_FIELD = 120;

function short(value: string): string {
  return value.replace(/[^\x20-\x7e]/g, "").slice(0, MAX_FIELD);
}

function originOnly(value: unknown): string {
  if (typeof value !== "string" || value.length === 0) return "unknown";
  // Sleutelwoorden die browsers in plaats van een URL sturen.
  if (/^(inline|eval|data|blob|self|wasm-eval|trusted-types-policy|trusted-types-sink)$/i.test(value)) {
    return short(value.toLowerCase());
  }
  try {
    return short(new URL(value).origin);
  } catch {
    return "unknown";
  }
}

function pathOnly(value: unknown): string {
  if (typeof value !== "string") return "unknown";
  try {
    return short(new URL(value).pathname);
  } catch {
    return "unknown";
  }
}

function summarize(report: Record<string, unknown>): CspSummary | null {
  const directive = report["effective-directive"] ?? report["effectiveDirective"] ?? report["violated-directive"];
  if (typeof directive !== "string") return null;
  return {
    directive: short(directive.split(" ")[0] ?? directive),
    blocked: originOnly(report["blocked-uri"] ?? report["blockedURL"]),
    page: pathOnly(report["document-uri"] ?? report["documentURL"]),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Ondersteunt zowel `report-uri` (csp-report) als de Reporting API (array). */
export function parseCspReports(raw: unknown): CspSummary[] {
  if (isRecord(raw) && isRecord(raw["csp-report"])) {
    const one = summarize(raw["csp-report"]);
    return one ? [one] : [];
  }
  if (Array.isArray(raw)) {
    return raw
      .slice(0, 20)
      .filter((entry): entry is Record<string, unknown> => isRecord(entry) && entry.type === "csp-violation")
      .map((entry) => (isRecord(entry.body) ? summarize(entry.body) : null))
      .filter((summary): summary is CspSummary => summary !== null);
  }
  return [];
}
