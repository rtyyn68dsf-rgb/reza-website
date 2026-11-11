"use server";

import { headers } from "next/headers";
import type { Locale } from "@/i18n/config";
import { hashKey } from "@/lib/lead-generator/security";
import { waitlistEmailLimiter as emailLimiter, waitlistIpLimiter as ipLimiter } from "@/lib/waitlist-limiters";
import { formSubmissionSessionId, forwardSubmissionToLeadDesk } from "@/lib/lead-generator/lead-desk-forward";
import {
  isWaitlistTopic,
  validateWaitlist,
  WAITLIST_CONSENT_VERSION,
  WAITLIST_ROUTE_HINT,
  type WaitlistState,
} from "@/lib/waitlist";
import { sendWaitlistConfirmation, sendWaitlistInternalMail, type WaitlistSignup } from "@/lib/waitlist-mailer";

/*
 * Server action achter de wachtlijstformulieren (11-11-2026). Server Actions
 * hebben een ingebouwde Origin-check, dus geen los CSRF-token.
 *
 * Volgorde: honeypot → validatie → drempels (gehasht IP en e-mail, in-memory,
 * best-effort) → interne melding via Zoho (fail-closed) → Lead Desk (fail-soft,
 * zelfde koppeling als het Performance Profile) → bevestiging aan de aanmelder.
 * Geen persoonsgegevens in logs.
 */

export async function joinWaitlist(locale: Locale, topic: string, _prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  if (!isWaitlistTopic(topic)) return { status: "idle" };

  // Honeypot: voor mensen onzichtbaar; gevuld → stil negeren, geen nep-bevestiging.
  if (String(formData.get("website") ?? "").trim() !== "") return { status: "idle" };

  const values = {
    firstName: String(formData.get("firstName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    consent: formData.get("consent") === "on",
  };
  const kept = { firstName: values.firstName, email: values.email };

  const errors = validateWaitlist(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values: kept };

  const requestHeaders = await headers();
  const ipKey = hashKey(requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown");
  const emailKey = hashKey(`${topic}:${values.email.toLowerCase()}`);
  if (ipLimiter.isLimited(ipKey) || emailLimiter.isLimited(emailKey)) {
    return { status: "error", errors: {}, formError: "rateLimited", values: kept };
  }
  ipLimiter.hit(ipKey);
  emailLimiter.hit(emailKey);

  const signup: WaitlistSignup = {
    topic,
    locale: locale === "en" ? "en" : "nl",
    email: values.email,
    firstName: values.firstName || undefined,
    submittedAt: new Date().toISOString(),
  };

  try {
    await sendWaitlistInternalMail(signup);
  } catch {
    console.error("[REZA wachtlijst] Aanmelding niet afgeleverd (mailer niet geconfigureerd of geweigerd).");
    return { status: "error", errors: {}, formError: "sendFailed", values: kept };
  }

  await forwardSubmissionToLeadDesk({
    brand: "health",
    // De Lead Desk verwacht een naam; zonder voornaam een herkenbare markering in plaats van een verzonnen naam.
    name: signup.firstName ?? "(wachtlijst)",
    email: signup.email,
    sessionId: formSubmissionSessionId([WAITLIST_ROUTE_HINT[topic], signup.email.toLowerCase()]),
    submittedAt: signup.submittedAt,
    sourceKind: "health_contact",
    intentPriority: "nurture",
    routeHint: WAITLIST_ROUTE_HINT[topic],
    lawfulBasis: "toestemming",
    consentVersion: WAITLIST_CONSENT_VERSION,
    marketingOptIn: true,
  });

  const confirmed = await sendWaitlistConfirmation(signup);
  return { status: "success", confirmed };
}
