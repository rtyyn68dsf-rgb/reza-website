import "server-only";
import nodemailer from "nodemailer";

/**
 * Verzendlaag voor het contactformulier (Website Plan van Aanpak, Fase 7:
 * "Contactformulier server-side valideren en koppelen aan een apart
 * REZA-e-mailaccount"). Zoho Mail Lite is als e-mailpakket gekozen
 * (Notulen, 11 augustus 2026) maar nog niet actief ingericht. Roberto
 * koos er op 11 augustus 2026 expliciet voor deze flow nu al volledig te
 * bouwen ("Wachten op Zoho") en pas echt te laten verzenden zodra de
 * Zoho-SMTP-gegevens er zijn. Tot die tijd ontbreken de environment
 * variables hieronder bewust; `sendContactEmail` gooit dan
 * `MailerNotConfiguredError`. De aanroepende server action toont in dat
 * geval een fout en meldt nooit dat een bericht is ontvangen.
 *
 * Zodra Zoho actief is: vul in Vercel (Project Settings → Environment
 * Variables) de variabelen uit `.env.example` in. Geen codewijziging
 * nodig — dit bestand hoeft dan niet meer aangepast te worden.
 */

export class MailerNotConfiguredError extends Error {
  constructor() {
    super("Contact mailer is not configured (missing Zoho SMTP environment variables).");
    this.name = "MailerNotConfiguredError";
  }
}

export type ContactSubmission = {
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  message: string;
};

export type DeliveryReceipt = {
  messageId: string;
  accepted: string[];
};

type MailerConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
  from: string;
};

function readMailerConfig(): MailerConfig | null {
  const host = process.env.ZOHO_SMTP_HOST;
  const port = process.env.ZOHO_SMTP_PORT;
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? user;

  if (!host || !port || !user || !pass || !to || !from) return null;

  const parsedPort = Number(port);
  if (!Number.isFinite(parsedPort)) return null;

  return { host, port: parsedPort, user, pass, to, from };
}

/** true zodra Roberto de Zoho-omgevingsvariabelen heeft ingevuld. */
export function isMailerConfigured(): boolean {
  return readMailerConfig() !== null;
}

/**
 * Verwijdert regeleindes uit gebruikersinvoer die in e-mail-headers
 * terechtkomt (naam, onderwerp, reply-to). Voorkomt SMTP/header-injectie
 * via het formulier, bv. extra `Bcc:`-headers door `\r\n` in het
 * naamveld (Foutenpreventie-checklist: "input server-side gevalideerd").
 */
function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendContactEmail(submission: ContactSubmission): Promise<DeliveryReceipt> {
  const config = readMailerConfig();
  if (!config) throw new MailerNotConfiguredError();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });

  const safeName = sanitizeHeaderValue(submission.name);
  const safeInterest = submission.interest ? sanitizeHeaderValue(submission.interest) : undefined;
  const safePhone = submission.phone ? sanitizeHeaderValue(submission.phone) : undefined;

  const result = await transporter.sendMail({
    from: `"REZA-website" <${config.from}>`,
    to: config.to,
    replyTo: `"${safeName}" <${submission.email}>`,
    subject: safeInterest ? `Nieuwe kennismaking — ${safeInterest}` : "Nieuwe kennismaking via de website",
    text: [
      `Naam: ${safeName}`,
      `E-mail: ${submission.email}`,
      safePhone ? `Telefoon: ${safePhone}` : null,
      safeInterest ? `Interesse: ${safeInterest}` : null,
      "",
      submission.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n"),
  });

  const accepted = result.accepted.map(String);
  if (!result.messageId || accepted.length === 0) {
    throw new Error("Mail provider did not confirm delivery acceptance.");
  }

  return { messageId: result.messageId, accepted };
}
