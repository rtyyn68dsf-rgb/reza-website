"use server";

import { headers } from "next/headers";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { isRateLimited } from "@/lib/rate-limit";
import { MailerNotConfiguredError } from "@/lib/mailer";
import { ContactDeliveryTimeoutError, deliverContactSubmission } from "@/lib/contact-inbox";
import { isInterestKey, validateContactForm } from "@/lib/contact-validation";
import type { ContactFormState } from "@/lib/contact-form-state";

/**
 * Server action achter het contactformulier. Bewust hier (i.p.v. een
 * losse API-route) omdat Next.js Server Actions al bescherming tegen
 * cross-site formulierverzending bieden via een ingebouwde Origin-check
 * — geen los CSRF-token nodig voor dit formulier.
 *
 * `locale` wordt door de client via `.bind(null, locale)` meegegeven,
 * zodat foutmeldingen altijd in de taal van de bezoeker terugkomen.
 */
export async function submitContactForm(
  locale: Locale,
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const dictionary = getDictionary(locale);

  // Honeypot: onzichtbaar veld voor mensen (visueel verborgen, niet
  // display:none — sommige bots negeren display:none), wel invulbaar
  // voor simpele formulier-bots. Gevuld → stil negeren, zonder een
  // ontvangstbevestiging te faken.
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot.trim() !== "") {
    return { status: "idle", errors: {} };
  }

  const rawInterest = String(formData.get("interest") ?? "").trim();

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    interest: rawInterest,
    message: String(formData.get("message") ?? "").trim(),
    consent: formData.get("consent") === "on",
  };

  const errors = validateContactForm(values);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", errors: {}, formError: dictionary.contact.form.errors.rateLimited, values };
  }

  // Onbekende `interest`-waarde (bv. een handmatige POST buiten de
  // <select> om) wordt genegeerd i.p.v. de aanvraag te blokkeren of
  // ongefilterd in de e-mail te zetten.
  const interestLabel = isInterestKey(rawInterest) ? dictionary.contact.form.interestOptions[rawInterest] : undefined;

  try {
    await deliverContactSubmission({
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      interest: interestLabel,
      message: values.message,
    });
    return { status: "success", errors: {} };
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error("[REZA contact] Mailer is niet geconfigureerd; aanvraag niet verzonden.");
      return { status: "error", errors: {}, formError: dictionary.contact.form.errors.sendFailed, values };
    } else if (error instanceof ContactDeliveryTimeoutError) {
      console.error("[REZA contact] Provider-timeout; bezorging niet bevestigd.");
      return { status: "error", errors: {}, formError: dictionary.contact.form.errors.timeout, values };
    } else {
      console.error("[REZA contact] Providerfout; bezorging niet bevestigd.");
        // TIJDELIJKE DIAGNOSE (Claude, 23-09-2026): geen wachtwoorden, alleen
        // SMTP-foutvelden van Zoho. Verwijderen zodra de oorzaak vaststaat.
        if (error instanceof Error) {
          const smtpError = error as Error & { code?: string; responseCode?: number; response?: string; command?: string };
          console.error("[REZA contact][diagnose]", {
            name: smtpError.name,
            message: smtpError.message,
            code: smtpError.code,
            responseCode: smtpError.responseCode,
            response: smtpError.response,
            command: smtpError.command,
          });
        }
      return { status: "error", errors: {}, formError: dictionary.contact.form.errors.sendFailed, values };
    }
  }
}
