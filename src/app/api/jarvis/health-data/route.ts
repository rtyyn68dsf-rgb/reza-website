import { NextResponse } from "next/server";

import { getHealthData } from "@/lib/jarvis/health-bridge";
import { getCurrentCoach } from "@/lib/jarvis/auth";
import { isJarvisPublicApiEnabled, jarvisDisabledResponse } from "@/lib/jarvis/availability";

/**
 * API-route: JARVIS Health Data Proxy (Fase 3 — bridge stub)
 *
 * End-point: GET /api/jarvis/health-data
 *
 * Principe: Coach-scoped proxy naar REZA Health App API.
 * Alleen bereikbaar voor ingelogde coaches (via x-coach-id header).
 * Public callers (geen coach) krijgen 401.
 *
 * In de MVP: retourneert {data: null, error: "..."} omdat
 * REZA_HEALTH_API_* niet is geconfigureerd. Geen externe calls.
 *
 * Zie TASK-HEALTH-006 Fase 3 — architectuurdefinitie.
 */

export async function GET() {
  if (!isJarvisPublicApiEnabled()) return jarvisDisabledResponse();

  // 1. Auth-gating: geen coach → 401
  const coach = await getCurrentCoach();
  if (!coach) {
    return NextResponse.json(
      { data: null, error: "Niet geauthenticeerd. Log in om health data te bekijken." },
      { status: 401 },
    );
  }

  // 2. Haal coach-scoped health data (server-side, via health-bridge)
  const result = await getHealthData();

  return NextResponse.json(result, {
    headers: {
      // Private response — nooit gedeeld in CDN cache
      "Cache-Control": "private, no-store, max-age=0",
    },
  });
}
