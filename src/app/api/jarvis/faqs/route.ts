import { type NextRequest, NextResponse } from "next/server";
import { jarvisFaqs } from "@/lib/jarvis/faq";
import type { Locale } from "@/i18n/config";
import { isJarvisPublicApiEnabled, jarvisDisabledResponse } from "@/lib/jarvis/availability";

/**
 * GET /api/jarvis/faqs — exposeert de FAQ-presets voor de UI.
 * Wordt door de ChatWidget gebruikt om quick-reply buttons te renderen.
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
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
    requiresAuth: f.requiresAuth ?? false,
  }));

  return NextResponse.json({ faqs, count: faqs.length }, {
    headers: { "Cache-Control": "public, s-maxage=300" }, // FAQs zijn statisch
  });
}
