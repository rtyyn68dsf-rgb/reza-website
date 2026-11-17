import { parseCspReports } from "@/lib/csp-report";

/*
 * POST /api/csp-report
 *
 * Ontvangt CSP-overtredingen (afdwingend sinds 17-11-2026). Antwoordt altijd
 * 204, ook bij onzin of te grote rapporten, zodat een browser of bot er
 * niets uit kan afleiden. Logt per overtreding één regel zonder
 * persoonsgegevens (zie lib/csp-report.ts).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_192;
const NO_CONTENT = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return NO_CONTENT();

  let text: string;
  try {
    text = await request.text();
  } catch {
    return NO_CONTENT();
  }
  if (text.length > MAX_BODY_BYTES) return NO_CONTENT();

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return NO_CONTENT();
  }

  for (const summary of parseCspReports(raw).slice(0, 5)) {
    console.warn(`[csp] ${summary.directive} blocked=${summary.blocked} page=${summary.page}`);
  }
  return NO_CONTENT();
}
