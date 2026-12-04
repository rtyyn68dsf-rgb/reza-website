import "server-only";

import { SlidingWindowLimiter } from "@/lib/lead-generator/security";

/*
 * Drempels voor het kennismakingsformulier, in-memory per serverinstantie
 * (best-effort, zelfde bewuste beperking als de wachtlijst). De privacy-
 * verklaring belooft een begrenzing per tien minuten op IP-adres.
 * Bewust níet in het "use server"-bestand: elke export daarvan is een
 * publiek aanroepbare actie.
 */
/** Vijf berichten per tien minuten per (gehasht) IP. */
export const kennismakingIpLimiter = new SlidingWindowLimiter(5, 10 * 60 * 1000);
/** Drie berichten per dag per (gehasht) e-mailadres. */
export const kennismakingEmailLimiter = new SlidingWindowLimiter(3, 24 * 60 * 60 * 1000);

export function resetKennismakingLimitersForTests(): void {
  kennismakingIpLimiter.reset();
  kennismakingEmailLimiter.reset();
}
