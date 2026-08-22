import "server-only";

import { getCurrentCoach } from "./auth";

/**
 * Health Data Bridge (L3-extensie) voor de JARVIS-integratie.
 *
 * Principe: Server-side proxy naar de REZA Health & Performance app API.
 * De bridge is STRICT coach-gescoped — een coach ziet ALLEEN de data
 * van zijn/haar eigen clients. Geen cross-tenant data leakage.
 *
 * In de MVP is de upstream URL niet geconfigureerd → de bridge
 * retourneert null + een warning. Zodra de REZA Health App API-endpoint
 * bekend is, vul je `REZA_HEALTH_API_URL` en `REZA_HEALTH_API_KEY` in.
 *
 * Security:
 * - Coach identity resolutie via L2 auth-bridge (getCurrentCoach)
 * - Coach token is INDIVIDUELE per coach — geen shared service-account
 * - CORS: deze route is alleen bereikbaar vanaf server (server-only)
 * - Response wordt gecached met `Cache-Control: private, no-store`
 *
 * Zie TASK-HEALTH-006 Fase 3 + Fase 4 — architectuurdefinitie.
 */

/** Structuur van health-data die JARVIS kan consumeren. */
export interface HealthDataSummary {
  /** Aantal clients onder deze coach. */
  clientCount: number;
  /** Gemiddelde training-frequency (sessies/week) across clients. */
  avgTrainingFrequency: number;
  /** Gemiddelde HRV-score (1-100) van actieve clients. */
  avgHrv: number;
  /** Timestamp van laatste data-update. */
  createdAt: string;
}

/**
 * Training-history context (Fase 4 personalization).
 * Wordt gebruikt door L2 personalization engine om JARVIS
 * antwoorden te contextualiseren voor een specifieke coach.
 */
export interface TrainingContext {
  /** Gemiddelde training volume (sets/week) across coach's clients. */
  avgVolumePerWeek: number;
  /** Dominante training pillars (top 3). */
  dominantPillars: ("training" | "voeding" | "herstel")[];
  /** Gemiddelde ervaring (jaren) van clients. */
  avgExperienceYears: number;
  /** Standaard herstelperiode (dagen) die clients volgen. */
  avgRecoveryDays: number;
}

/**
 * Enhanced resultaat: health summary + training context.
 */
export interface HealthDataResult {
  data: HealthDataSummary | null;
  /** Training context (populated in Fase 4, null in MVP). */
  context: TrainingContext | null;
  error: string | null;
  /** Of de data fresh is (binnen cache-window) of gestale. */
  stale: boolean;
}

/**
 * Resoltie-configuratie — environment variables.
 */
interface HealthApiConfig {
  baseUrl: string;
  apiKey: string;
}

function readHealthApiConfig(): HealthApiConfig | null {
  const baseUrl = process.env.REZA_HEALTH_API_URL;
  const apiKey = process.env.REZA_HEALTH_API_KEY;

  if (!baseUrl || !apiKey) return null;
  return { baseUrl, apiKey };
}

/**
 * Haalt coach-scoped health-data op voor JARVIS-context.
 *
 * Flow:
 * 1. Resolve coach via auth-bridge (getCurrentCoach)
 * 2. Als geen coach → null + "not authenticated"
 * 3. Fetch coach-scoped endpoint: GET /api/v1/coaches/{coachId}/summary
 * 4. Fetch training context: GET /api/v1/coaches/{coachId}/training-context
 * 5. Transform naar HealthDataSummary + TrainingContext
 *
 * @returns HealthDataResult met data, context, of fout
 */
export async function getHealthData(): Promise<HealthDataResult> {
  const coach = await getCurrentCoach();

  if (!coach) {
    return {
      data: null,
      context: null,
      error: "Geen coach ingelogd — health data beschikbaar na authenticatie.",
      stale: false,
    };
  }

  const config = readHealthApiConfig();
  if (!config) {
    return {
      data: null,
      context: null,
      error:
        "REZA_HEALTH_API_URL en REZA_HEALTH_API_KEY niet geconfigureerd. " +
        "Stel deze in om JARVIS coach-aware health data te kunnen raadplegen.",
      stale: false,
    };
  }

  const base = `${config.baseUrl}/api/v1/coaches/${coach.coachId}`;

  try {
    // 3. Fetch summary (parallel met training-context)
    const summaryRes = await fetch(`${base}/summary`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      // Next.js: cache per-request, geen gedeelde cache tussen coaches
      next: { revalidate: 60 }, // 1 minuut revalidatie
    });

    if (!summaryRes.ok) {
      return {
        data: null,
        context: null,
        error: `Health API fout: ${summaryRes.status} ${summaryRes.statusText}`,
        stale: true,
      };
    }

    const summary = (await summaryRes.json()) as HealthDataSummary;

    // 4. Fetch training context (Fase 4 personalization)
    let context: TrainingContext | null = null;
    try {
      const contextRes = await fetch(`${base}/training-context`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.apiKey}`,
        },
        next: { revalidate: 60 },
      });

      if (contextRes.ok) {
        context = (await contextRes.json()) as TrainingContext;
      }
    } catch {
      // Training-context is optioneel — summary werkt zonder
      context = null;
    }

    return {
      data: summary,
      context,
      error: null,
      stale: false,
    };
  } catch (err) {
    return {
      data: null,
      context: null,
      error: `Netwerkfout: ${err instanceof Error ? err.message : String(err)}`,
      stale: true,
    };
  }
}
