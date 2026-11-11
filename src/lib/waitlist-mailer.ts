import "server-only";
import nodemailer from "nodemailer";
import { escapeHtml, sanitizeHeaderValue } from "@/lib/lead-generator/mail-content";
import type { WaitlistTopic } from "@/lib/waitlist";

/*
 * Aflevering van een wachtlijstaanmelding via Zoho SMTP (dezelfde variabelen
 * als het Performance Profile: ZOHO_SMTP_*, CONTACT_TO_EMAIL,
 * CONTACT_FROM_EMAIL). Fail-closed: zonder configuratie of zonder bevestiging
 * van de provider geldt een aanmelding als níet binnen, en ziet de bezoeker
 * dat eerlijk.
 *
 * 1. Interne melding aan REZA (de aanmelding is pas binnen als Zoho die
 *    accepteert).
 * 2. Bevestiging aan de aanmelder, met afmeldmogelijkheid (antwoorden, of de
 *    List-Unsubscribe-knop in de mailapp). Mislukt alleen stap 2, dan staat
 *    de aanmelding wel en hoort de bezoeker dat.
 */

export class WaitlistMailerNotConfiguredError extends Error {
  constructor() {
    super("Wachtlijst-mailer is niet geconfigureerd.");
    this.name = "WaitlistMailerNotConfiguredError";
  }
}

export class WaitlistDeliveryError extends Error {
  constructor() {
    super("Mailprovider bevestigde de aflevering niet.");
    this.name = "WaitlistDeliveryError";
  }
}

export type WaitlistSignup = {
  topic: WaitlistTopic;
  locale: "nl" | "en";
  email: string;
  firstName?: string;
  submittedAt: string;
};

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

const LIST_NAME: Record<WaitlistTopic, { nl: string; en: string }> = {
  app: { nl: "Wachtlijst REZA Strength Tracker", en: "REZA Strength Tracker waitlist" },
  "2028": { nl: "Wachtlijst 2028", en: "2028 waitlist" },
};

export function buildWaitlistConfirmation(signup: WaitlistSignup): { subject: string; text: string } {
  const name = signup.firstName ? sanitizeHeaderValue(signup.firstName) : "";
  if (signup.locale === "en") {
    const body =
      signup.topic === "app"
        ? "You're on the waitlist for the REZA Strength Tracker. Every so often we'll send you an update on how the app is being built: new features, choices behind the scenes and sneak peeks. And you'll hear it when the app goes live, expected in summer 2027."
        : "You're on the list for what REZA Health & Performance is preparing for 2028. Until then we're keeping it under wraps, except for the people on this list: you'll hear what it is, where and when.";
    return {
      subject: LIST_NAME[signup.topic].en,
      text: [
        name ? `Hi ${name},` : "Hi,",
        "",
        body,
        "",
        "Don't want these updates any more? Reply to this email with \"unsubscribe\" and we'll remove your address. Didn't sign up yourself? Reply as well, and we'll delete it.",
        "",
        "Kind regards,",
        "",
        "REZA Health & Performance",
        "rezahealthandperformance.nl",
      ].join("\n"),
    };
  }
  const body =
    signup.topic === "app"
      ? "U staat op de wachtlijst voor de REZA Strength Tracker. Periodiek sturen we u een update over het bouwproces: nieuwe features, keuzes achter de schermen en sneak peeks. En u hoort het wanneer de app live gaat, verwacht in de zomer van 2027."
      : "U staat op de lijst voor wat REZA Health & Performance voorbereidt voor 2028. Tot die tijd houden we het stil, behalve voor wie op deze lijst staat: u hoort wat het wordt, waar en wanneer.";
  return {
    subject: LIST_NAME[signup.topic].nl,
    text: [
      name ? `Beste ${name},` : "Beste lezer,",
      "",
      body,
      "",
      "Wilt u geen updates meer? Antwoord op deze e-mail met \"afmelden\" en we verwijderen uw adres. Heeft u zich niet zelf aangemeld? Antwoord dan ook, dan verwijderen we het.",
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

/** Stap 1: interne melding. Gooit als de aanmelding niet aantoonbaar is afgeleverd. */
export async function sendWaitlistInternalMail(signup: WaitlistSignup): Promise<void> {
  const config = readMailerConfig();
  if (!config) throw new WaitlistMailerNotConfiguredError();
  const text = [
    `Lijst: ${LIST_NAME[signup.topic].nl}`,
    `E-mail: ${signup.email}`,
    `Voornaam: ${signup.firstName || "(niet ingevuld)"}`,
    `Taal: ${signup.locale}`,
    `Aangemeld op: ${signup.submittedAt}`,
    "Toestemming: ja, los vakje aangevinkt op de website.",
  ].join("\n");
  const result = await transport(config).sendMail({
    from: { name: "REZA Health & Performance wachtlijst", address: config.from },
    to: config.to,
    replyTo: signup.email,
    subject: sanitizeHeaderValue(`Nieuwe aanmelding: ${LIST_NAME[signup.topic].nl}`),
    text,
  });
  if (!accepted(result)) throw new WaitlistDeliveryError();
}

/** Stap 2: bevestiging aan de aanmelder. Geeft false terug in plaats van te gooien. */
export async function sendWaitlistConfirmation(signup: WaitlistSignup): Promise<boolean> {
  const config = readMailerConfig();
  if (!config) return false;
  const { subject, text } = buildWaitlistConfirmation(signup);
  try {
    const result = await transport(config).sendMail({
      from: { name: "REZA Health & Performance", address: config.from },
      to: signup.firstName ? { name: sanitizeHeaderValue(signup.firstName), address: signup.email } : signup.email,
      replyTo: config.to,
      subject,
      text,
      html: textToHtml(text),
      headers: {
        "List-Unsubscribe": `<mailto:${config.to}?subject=${encodeURIComponent(signup.locale === "en" ? "unsubscribe" : "afmelden")}>`,
        "Auto-Submitted": "auto-generated",
      },
    });
    return accepted(result);
  } catch {
    return false;
  }
}
