import "server-only";

import { headers } from "next/headers";

/**
 * Auth Bridge Layer (L2-extensie) voor de JARVIS-integratie.
 *
 * Principe: Provider-agnostic interface — geen harde dependency op
 * next-auth, Supabase, Clerk, etc. De implementatie is een stub
 * (MVP fase 1/2a) die later vervangen wordt door:
 *
 *   next-auth:      → getCurrentCoach() leest session via next-auth
 *   Supabase:       → getCurrentCoach() leest user via @supabase/supabase-js
 *   REZA Health App: → getCurrentCoach() leest via OAuth-token bridge
 *
 * Security: Alle functies zijn server-side (`server-only`).
 * Coach-data wordt via HTTP headers doorgegeven (geen cookies in de URL).
 *
 * Zie TASK-HEALTH-006 Fase 2 — architectuurdefinitie.
 */

/**
 * Coach-identity die JARVIS gebruikt voor context-aware responses.
 * In Fase 1/2a: altijd null (publiek). In Fase 2b+: populated bij login.
 */
export interface CoachIdentity {
  /** Unieke coach-ID (supabase UUID / clerk user_id / etc.). */
  coachId: string;
  /** Coach e-mail (nooit naar client sturen — admin-only). */
  email: string;
  /** Coach display name (optioneel, voor personalisatie in prompts). */
  name?: string;
  /** Voorkeur-taal (NL/EN) — override van browser-detectie. */
  preferredLocale?: "nl" | "en";
}

/**
 * Resolt de huidige ingelogde coach op basis van HTTP headers.
 *
 * In de MVP (fase 1/2a) retourneert deze functie altijd null —
 * de JARVIS-chat is publiek en gebaseerd op de evidence library.
 *
 * Integratie-punten (toekomstig):
 * - next-auth: headers.get("x-coach-id") ← gezet door next-auth middleware
 * - Supabase:  headers.get("x-coach-id") ← gezet door Supabase middleware
 * - Clerk:     headers.get("x-coach-id") ← gezet door Clerk middleware
 *
 * @returns CoachIdentity of null (niet ingelogd / publiek)
 */
export async function getCurrentCoach(): Promise<CoachIdentity | null> {
  // Fail closed: request headers are not proof of identity. The proxy strips
  // caller-supplied coach headers, but this second boundary prevents a future
  // proxy/configuration change from silently turning them into production
  // authentication. Production remains unavailable until a real server-side
  // session (Supabase/Auth.js/OIDC) is validated here.
  const localDevelopmentOnly =
    process.env.NODE_ENV === "development" &&
    process.env.VERCEL_ENV !== "production" &&
    process.env.VERCEL_ENV !== "preview" &&
    process.env.ENABLE_DEV_COACH_INJECTION === "true";

  if (!localDevelopmentOnly) return null;

  // Graceful degradation: outside Next.js request context (headlesse tests,
  // background jobs, edge cases) return null instead of crashing.
  // In productie (Vercel) is headers() altijd binnen request scope.
  let headersList: { get(name: string): string | null };
  try {
    headersList = await headers();
  } catch {
    return null; // geen request context — publiek
  }

  const coachId = headersList.get("x-coach-id");

  if (!coachId) {
    return null;
  }

  const email = headersList.get("x-coach-email");
  const name = headersList.get("x-coach-name") ?? undefined;
  const preferredLocale = headersList.get("x-coach-locale") as "nl" | "en" | null;

  if (!email) {
    return null;
  }

  return {
    coachId,
    email,
    name: name ?? undefined,
    preferredLocale: preferredLocale ?? undefined,
  };
}

/**
 * Type-guard: is de opgegeven waarde een geldige CoachIdentity?
 */
export function isCoachIdentity(obj: unknown): obj is CoachIdentity {
  if (typeof obj !== "object" || obj === null) return false;
  const candidate = obj as Record<string, unknown>;
  return (
    typeof candidate.coachId === "string" &&
    typeof candidate.email === "string"
  );
}
