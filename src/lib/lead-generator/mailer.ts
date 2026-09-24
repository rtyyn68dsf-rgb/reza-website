import "server-only";
import nodemailer from "nodemailer";
import { BRAND_RULES } from "@/lib/lead-generator/brand";
import type { Lead } from "@/lib/lead-generator/contract";
import {
  buildConfirmationHtml,
  buildConfirmationText,
  buildInternalHtml,
  buildInternalSubject,
  buildInternalText,
  sanitizeHeaderValue,
} from "@/lib/lead-generator/mail-content";

/*
 * Zoho-SMTP-verzending voor leads uit de generator. Zelfde variabelen en
 * dezelfde principes als het contactformulier: timeouts, header-
 * sanitizing en pas "geaccepteerd" na een messageId plus minstens één
 * door de provider geaccepteerde ontvanger.
 */

export class LeadMailerNotConfiguredError extends Error {
  constructor() {
    super("Lead-mailer is niet geconfigureerd.");
    this.name = "LeadMailerNotConfiguredError";
  }
}

export class LeadDeliveryRejectedError extends Error {
  constructor() {
    super("Mailprovider bevestigde de aflevering niet.");
    this.name = "LeadDeliveryRejectedError";
  }
}

export type DeliveryReceipt = { messageId: string; accepted: string[] };

type MailerConfig = { host: string; port: number; user: string; pass: string; to: string; from: string };

function readMailerConfig(): MailerConfig | null {
  const host = process.env.ZOHO_SMTP_HOST;
  const port = process.env.ZOHO_SMTP_PORT;
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || user;
  if (!host || !port || !user || !pass || !to || !from) return null;
  const parsedPort = Number(port);
  if (!Number.isFinite(parsedPort)) return null;
  return { host, port: parsedPort, user, pass, to, from };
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

function toReceipt(result: { messageId?: string; accepted?: unknown[] }): DeliveryReceipt {
  const accepted = (result.accepted ?? []).map(String);
  if (!result.messageId || accepted.length === 0) throw new LeadDeliveryRejectedError();
  return { messageId: result.messageId, accepted };
}

/** Interne leadmail naar het merkadres (CONTACT_TO_EMAIL); reply-to is de invuller. */
export async function sendInternalLeadMail(lead: Lead): Promise<DeliveryReceipt> {
  const config = readMailerConfig();
  if (!config) throw new LeadMailerNotConfiguredError();
  const result = await transport(config).sendMail({
    from: { name: `${BRAND_RULES.brandLabel} leadgenerator`, address: config.from },
    to: config.to,
    replyTo: { name: sanitizeHeaderValue(lead.name), address: lead.email },
    subject: buildInternalSubject(lead),
    text: buildInternalText(lead),
    html: buildInternalHtml(lead),
  });
  return toReceipt(result);
}

/** Transactionele bevestiging aan de invuller; los van marketingtoestemming. */
export async function sendLeadConfirmationMail(lead: Lead): Promise<DeliveryReceipt> {
  const config = readMailerConfig();
  if (!config) throw new LeadMailerNotConfiguredError();
  const result = await transport(config).sendMail({
    from: { name: BRAND_RULES.senderName, address: config.from },
    to: { name: sanitizeHeaderValue(lead.name), address: lead.email },
    replyTo: config.to,
    subject: BRAND_RULES.confirmationSubject,
    text: buildConfirmationText(lead),
    html: buildConfirmationHtml(lead),
    headers: { "Auto-Submitted": "auto-generated", "X-Auto-Response-Suppress": "All" },
  });
  return toReceipt(result);
}
