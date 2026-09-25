import { NextResponse } from "next/server";

/**
 * Harde uitschakelaar voor de publieke JARVIS-API op productie.
 *
 * Achtergrond (productie-audit 25-09-2026): de ChatWidget staat op geen
 * enkele pagina, maar /api/jarvis, /api/jarvis/faqs en
 * /api/jarvis/health-data waren wel openbaar bereikbaar. Zodra iemand ooit
 * JARVIS_AI_KEY invult, werd dat een onbeperkt LLM-endpoint op REZA's
 * kosten, met alleen een per-instantie-limiet ervoor.
 *
 * Op productie antwoorden de routes daarom 404 tot JARVIS_PUBLIC_API_ENABLED
 * expliciet op "true" staat. Lokaal en op previews blijft alles werken.
 */
export function isJarvisPublicApiEnabled(): boolean {
  if (process.env.VERCEL_ENV !== "production") return true;
  return process.env.JARVIS_PUBLIC_API_ENABLED === "true";
}

export function jarvisDisabledResponse() {
  return NextResponse.json(
    { error: "Niet gevonden." },
    { status: 404, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
