import "server-only";

import { SlidingWindowLimiter } from "@/lib/lead-generator/security";

/** Tien mislukte authenticaties per tien minuten per (gehasht) IP. */
export const authFailureLimiter = new SlidingWindowLimiter(10, 10 * 60 * 1000);
/** Vijf leads per uur per (gehasht) e-mailadres. */
export const emailLimiter = new SlidingWindowLimiter(5, 60 * 60 * 1000);

export function resetLimitersForTests(): void {
  authFailureLimiter.reset();
  emailLimiter.reset();
}
