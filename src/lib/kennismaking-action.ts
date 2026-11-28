"use server";

import { headers } from "next/headers";
import type { Locale } from "@/i18n/config";
import { hashKey } from "@/lib/lead-generator/security";
import { kennismakingEmailLimiter as emailLimiter, kennismakingIpLimiter as ipLimiter } from "@/lib/kennismaking-limiters";
import { formSubmissionSessionId, forwardSubmissionToLeadDesk } from "@/lib/lead-generator/lead-desk-forward";
import {
  KENNISMAKING_CONSENT_VERSION,
  KENNISMAKING_ROUTE_HINT,
  readKennismaking,
  validateKennismaking,
  type KennismakingState,
} from "@/lib/kennismaking";
import { sendKennismakingConfirmation, sendKennismakingInternalMail, type KennismakingAanvraag } from "@/lib/kennismaking-mailer";

/*
 * Server action achter het kennismakingsformulier (28-11-2026). Server Actions
 * hebben een ingebouwde Origin-check, dus geen los CSRF-token.
 *
 * Volgorde: honeypot → validatie → drempels (gehasht IP en e-mail) → interne
 * melding via Zoho (fail-closed) → Lead Desk (fail-soft; alleen naam,
 * e-mail, telefoon en herkomst, nooit het bericht) → ontvangstbevestiging.
 * Geen persoonsgegevens in logs.
 */
export async function requestKennismaking(locale: Locale, _prev: KennismakingState, formData: FormData): Promise<KennismakingState> {
  // Honeypot: voor mensen onzichtbaar; gevuld → stil negeren, geen nep-bevestiging.
  if (String(formData.get("website") ?? "").trim() !== "") return { status: "idle" };

  const values = readKennismaking(formData);
  const errors = validateKennismaking(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const requestHeaders = await headers();
  const ipKey = hashKey(requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown");
  const emailKey = hashKey(`kennismaking:${values.email.toLowerCase()}`);
  if (ipLimiter.isLimited(ipKey) || emailLimiter.isLimited(emailKey)) {
    return { status: "error", errors: {}, formError: "rateLimited", values };
  }
  ipLimiter.hit(ipKey);
  emailLimiter.hit(emailKey);

  const aanvraag: KennismakingAanvraag = { ...values, locale: locale === "en" ? "en" : "nl", submittedAt: new Date().toISOString() };

  try {
    await sendKennismakingInternalMail(aanvraag);
  } catch {
    console.error("[REZA kennismaking] Aanvraag niet afgeleverd (mailer niet geconfigureerd of geweigerd).");
    return { status: "error", errors: {}, formError: "sendFailed", values };
  }

  await forwardSubmissionToLeadDesk({
    brand: "health",
    name: aanvraag.name,
    email: aanvraag.email,
    phone: aanvraag.phone || undefined,
    sessionId: formSubmissionSessionId([KENNISMAKING_ROUTE_HINT, aanvraag.email.toLowerCase(), aanvraag.submittedAt]),
    submittedAt: aanvraag.submittedAt,
    sourceKind: "health_contact",
    intentPriority: "high",
    routeHint: KENNISMAKING_ROUTE_HINT,
    lawfulBasis: "precontractueel",
    consentVersion: KENNISMAKING_CONSENT_VERSION,
    marketingOptIn: false,
  });

  const confirmed = await sendKennismakingConfirmation(aanvraag);
  return { status: "success", confirmed };
}
