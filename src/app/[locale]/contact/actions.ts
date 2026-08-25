"use server";

import { headers } from "next/headers";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { isRateLimited } from "@/lib/rate-limit";
import { MailerNotConfiguredError, sendContactEmail } from "@/lib/mailer";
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
  // voor simpele formulier-bots. Gevuld → doe alsof het gelukt is,
  // verstuur en log niets.
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot.trim() !== "") {
    return { status: "success", errors: {} };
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
    return { status: "error", errors };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", errors: {}, formError: dictionary.contact.form.errors.rateLimited };
  }

  // Onbekende `interest`-waarde (bv. een handmatige POST buiten de
  // <select> om) wordt genegeerd i.p.v. de aanvraag te blokkeren of
  // ongefilterd in de e-mail te zetten.
  const interestLabel = isInterestKey(rawInterest) ? dictionary.contact.form.interestOptions[rawInterest] : undefined;

  try {
    await sendContactEmail({
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      interest: interestLabel,
      message: values.message,
    });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      // Bewuste tussenstand (Roberto's keuze "Wachten op Zoho", Notulen
      // 11 augustus 2026): totdat de Zoho-omgevingsvariabelen zijn
      // ingevuld landt een aanvraag hier in de Vercel-functielogs i.p.v.
      // verloren te gaan. Duidelijk gelabeld zodat dit vindbaar is.
      console.warn("[REZA contact] Nieuwe aanvraag ontvangen (e-mailverzending nog niet geconfigureerd):", {
        name: values.name,
        email: values.email.replace(/(.).*(@.*)/, "$1***$2"),
        phone: values.phone ? values.phone.replace(/^(.+).(.*)$/, "$1***$2") : undefined,
        interest: interestLabel,
        message: values.message.slice(0, 100) + (values.message.length > 100 ? "..." : ""),
        ip: "***", // Don't log IP addresses in production logs
        timestamp: new Date().toISOString(),
      });
    } else {
      console.error("[REZA contact] Verzenden van contactaanvraag mislukt:", error);
      return { status: "error", errors: {}, formError: dictionary.contact.form.errors.sendFailed };
    }
  }

  return { status: "success", errors: {} };
}
