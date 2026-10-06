import "server-only";

import { createHash } from "node:crypto";
import type { LeadDeskSourceKind, LeadDeskSubmission } from "./lead-desk-forward";

const TIMEOUT_MS = 5_000;

export type LeadCreatedV1 = {
  specversion: "1.0";
  type: "lead.created.v1";
  id: string;
  source: "urn:reza:website:legal" | "urn:reza:website:health";
  subject: string;
  time: string;
  datacontenttype: "application/json";
  correlationId: string;
  data: {
    leadId: string;
    businessUnit: "legal" | "health";
    sourceKind: LeadDeskSourceKind;
    persistence: "created" | "duplicate";
    intentPriority?: "high" | "standard" | "nurture";
    routeHint?: string;
    consent: {
      privacyAccepted: true;
      marketingOptIn: boolean;
      version: string;
      lawfulBasis: LeadDeskSubmission["lawfulBasis"];
    };
  };
};

export type LeadEventDispatchResult = "dispatched" | "skipped_not_configured" | "failed";

function validWebhookUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:"
      && !url.username
      && !url.password
      && !url.hash
      && url.pathname.includes("/webhook/");
  } catch {
    return false;
  }
}

export function buildLeadCreatedEvent(
  submission: LeadDeskSubmission,
  leadId: string,
  persistence: "created" | "duplicate",
): LeadCreatedV1 {
  const id = `evt_${createHash("sha256")
    .update(`lead.created.v1:${submission.brand}:${submission.sessionId}`)
    .digest("hex")
    .slice(0, 48)}`;

  return {
    specversion: "1.0",
    type: "lead.created.v1",
    id,
    source: `urn:reza:website:${submission.brand}`,
    subject: `lead/${leadId}`,
    time: submission.submittedAt,
    datacontenttype: "application/json",
    correlationId: submission.sessionId,
    data: {
      leadId,
      businessUnit: submission.brand,
      sourceKind: submission.sourceKind,
      persistence,
      intentPriority: submission.intentPriority,
      routeHint: submission.routeHint,
      consent: {
        privacyAccepted: true,
        marketingOptIn: submission.marketingOptIn ?? false,
        version: submission.consentVersion,
        lawfulBasis: submission.lawfulBasis,
      },
    },
  };
}

/**
 * Stuurt uitsluitend de minimale Lead Desk-referentie naar n8n. Namen,
 * e-mailadressen, telefoonnummers, formulierteksten en profielantwoorden
 * blijven buiten de automatiseringslaag.
 */
export async function dispatchLeadCreatedEvent(
  event: LeadCreatedV1,
  fetchImpl: typeof fetch = fetch,
): Promise<LeadEventDispatchResult> {
  const webhookUrl = process.env.N8N_LEAD_EVENT_URL;
  const webhookSecret = process.env.N8N_LEAD_EVENT_SECRET;
  if (!webhookUrl || !webhookSecret || webhookSecret.length < 32 || !validWebhookUrl(webhookUrl)) {
    return "skipped_not_configured";
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetchImpl(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-REZA-Webhook-Key": webhookSecret,
        "X-Correlation-ID": event.correlationId,
        "Idempotency-Key": event.id,
      },
      body: JSON.stringify(event),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error(`[lead-event] ${event.data.businessUnit} ${event.id} http_${response.status}`);
      return "failed";
    }
    return "dispatched";
  } catch {
    console.error(`[lead-event] ${event.data.businessUnit} ${event.id} network_or_timeout`);
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}
