import { type NextRequest, NextResponse } from "next/server";

import { generateJarvisResponse, type JarvisResponse } from "@/lib/jarvis/orchestrator";
import { jarvisFaqs } from "@/lib/jarvis/faq";
import type { Locale } from "@/i18n/config";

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
    // Log only the message, not the full object which may contain headers/env vars
    return `${err.name}: ${err.message}`;
  }
  return String(err).slice(0, 500);
}

// ───────────────────────────────────────────────────────────────
// Route handler
// ───────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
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

  try {
    const body = await request.json();
    const { query, locale = "nl", pillars, minRating, maxResults } = body;

    // Validatie
    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json({ error: "Query is verplichtag." }, { status: 400 });
    }

    if (query.length > 500) {
      return NextResponse.json({ error: "Query te lang (max 500 tekens)." }, { status: 400 });
    }

    // Locale validatie
    const validLocales: readonly string[] = ["nl", "en"];
    if (!validLocales.includes(locale)) {
      return NextResponse.json({ error: `Ongeldige locale: ${locale}` }, { status: 400 });
    }

    const result: JarvisResponse = await generateJarvisResponse(query.trim(), locale as Locale, {
      locale: locale as Locale,
      pillar: pillars?.[0],
      minRating,
      maxResults: maxResults ?? 5,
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
