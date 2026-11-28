import "server-only";
import nodemailer from "nodemailer";
import { escapeHtml, sanitizeHeaderValue } from "@/lib/lead-generator/mail-content";
import type { ContactVoorkeur, KennismakingValues } from "@/lib/kennismaking";

/*
 * Aflevering van een kennismakingsaanvraag via Zoho SMTP (dezelfde variabelen
 * als de wachtlijst en het Performance Profile: ZOHO_SMTP_*, CONTACT_TO_EMAIL,
 * CONTACT_FROM_EMAIL). Fail-closed: zonder configuratie of zonder bevestiging
 * van de provider geldt een aanvraag als níet binnen, en ziet de bezoeker dat.
 *
 * 1. Interne melding aan REZA met alle velden, ook het bericht.
 * 2. Ontvangstbevestiging aan de bezoeker, bewust zónder het ingevulde bericht
 *    (privacyverklaring, artikel "Het contactformulier"): zo kan niemand via
 *    het formulier berichten met eigen inhoud naar anderen laten sturen.
 */

export class KennismakingMailerNotConfiguredError extends Error {
  constructor() {
    super("Kennismaking-mailer is niet geconfigureerd.");
    this.name = "KennismakingMailerNotConfiguredError";
  }
}

export class KennismakingDeliveryError extends Error {
  constructor() {
    super("Mailprovider bevestigde de aflevering niet.");
    this.name = "KennismakingDeliveryError";
  }
}

export type KennismakingAanvraag = KennismakingValues & { locale: "nl" | "en"; submittedAt: string };

type MailerConfig = { host: string; port: number; user: string; pass: string; to: string; from: string };

function readMailerConfig(): MailerConfig | null {
  const host = process.env.ZOHO_SMTP_HOST;
  const port = Number(process.env.ZOHO_SMTP_PORT);
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || user;
  if (!host || !Number.isFinite(port) || !user || !pass || !to || !from) return null;
  return { host, port, user, pass, to, from };
}

function transport(config: MailerConfig) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
}

function accepted(result: { messageId?: string; accepted?: unknown[] }): boolean {
  return Boolean(result.messageId) && (result.accepted ?? []).length > 0;
}

const VOORKEUR: Record<ContactVoorkeur, { nl: string; en: string }> = {
  email: { nl: "per e-mail", en: "by email" },
  telefoon: { nl: "telefonisch", en: "by phone" },
  whatsapp: { nl: "via WhatsApp", en: "on WhatsApp" },
};

/** De interne melding: alles wat de bezoeker invulde, als platte tekst. */
export function buildKennismakingInternalText(aanvraag: KennismakingAanvraag): string {
  return [
    `Naam: ${aanvraag.name}`,
    `E-mail: ${aanvraag.email}`,
    `Telefoon: ${aanvraag.phone || "(niet ingevuld)"}`,
    `Wil benaderd worden: ${VOORKEUR[aanvraag.contactVoorkeur].nl}`,
    `Interesse: ${aanvraag.formule === "" ? "(niet ingevuld)" : aanvraag.formule === "weet-niet" ? "weet nog niet" : aanvraag.formule}`,
    `Taal: ${aanvraag.locale}`,
    `Verstuurd op: ${aanvraag.submittedAt}`,
    "",
    "Bericht:",
    aanvraag.message || "(geen bericht)",
  ].join("\n");
}

/** De ontvangstbevestiging: zonder het ingevulde bericht. */
export function buildKennismakingConfirmation(aanvraag: KennismakingAanvraag): { subject: string; text: string } {
  const name = sanitizeHeaderValue(aanvraag.name);
  if (aanvraag.locale === "en") {
    return {
      subject: "Your request to get acquainted with REZA",
      text: [
        `Hi ${name},`,
        "",
        `Thank you for your request. We'll get back to you ${VOORKEUR[aanvraag.contactVoorkeur].en} within one working day to plan a first conversation.`,
        "",
        "Didn't send this request yourself? Reply to this email and we'll delete your details.",
        "",
        "Kind regards,",
        "",
        "REZA Health & Performance",
        "rezahealthandperformance.nl",
      ].join("\n"),
    };
  }
  return {
    subject: "Uw aanvraag voor een kennismaking met REZA",
    text: [
      `Beste ${name},`,
      "",
      `Dank voor uw aanvraag. We nemen binnen één werkdag ${VOORKEUR[aanvraag.contactVoorkeur].nl} contact met u op om een eerste gesprek in te plannen.`,
      "",
      "Heeft u deze aanvraag niet zelf verstuurd? Antwoord dan op deze e-mail, dan verwijderen we uw gegevens.",
      "",
      "Met vriendelijke groet,",
      "",
      "REZA Health & Performance",
      "rezahealthandperformance.nl",
    ].join("\n"),
  };
}

function textToHtml(text: string): string {
  return text
    .split("\n\n")
    .map((block) => `<p style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${escapeHtml(block).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

/** Stap 1: interne melding. Gooit als de aanvraag niet aantoonbaar is afgeleverd. */
export async function sendKennismakingInternalMail(aanvraag: KennismakingAanvraag): Promise<void> {
  const config = readMailerConfig();
  if (!config) throw new KennismakingMailerNotConfiguredError();
  const result = await transport(config).sendMail({
    from: { name: "REZA Health & Performance website", address: config.from },
    to: config.to,
    replyTo: aanvraag.email,
    subject: sanitizeHeaderValue(`Kennismaking personal training: ${aanvraag.name}`),
    text: buildKennismakingInternalText(aanvraag),
  });
  if (!accepted(result)) throw new KennismakingDeliveryError();
}

/** Stap 2: ontvangstbevestiging. Geeft false terug in plaats van te gooien. */
export async function sendKennismakingConfirmation(aanvraag: KennismakingAanvraag): Promise<boolean> {
  const config = readMailerConfig();
  if (!config) return false;
  const { subject, text } = buildKennismakingConfirmation(aanvraag);
  try {
    const result = await transport(config).sendMail({
      from: { name: "REZA Health & Performance", address: config.from },
      to: { name: sanitizeHeaderValue(aanvraag.name), address: aanvraag.email },
      replyTo: config.to,
      subject,
      text,
      html: textToHtml(text),
      headers: { "Auto-Submitted": "auto-generated" },
    });
    return accepted(result);
  } catch {
    return false;
  }
}
