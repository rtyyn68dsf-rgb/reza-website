import "server-only";

import { SlidingWindowLimiter } from "@/lib/lead-generator/security";

/*
 * Drempels voor de wachtlijst, in-memory per serverinstantie (best-effort,
 * zelfde bewuste beperking als het Performance Profile). Bewust níet in het
 * "use server"-bestand: elke export daarvan is een publiek aanroepbare actie.
 */
/** Tien aanmeldingen per uur per (gehasht) IP. */
export const waitlistIpLimiter = new SlidingWindowLimiter(10, 60 * 60 * 1000);
/** Drie pogingen per dag per (gehashte) lijst + e-mailadres. */
export const waitlistEmailLimiter = new SlidingWindowLimiter(3, 24 * 60 * 60 * 1000);

export function resetWaitlistLimitersForTests(): void {
  waitlistIpLimiter.reset();
  waitlistEmailLimiter.reset();
}
