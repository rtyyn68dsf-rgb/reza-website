import "server-only";

import { createHash } from "node:crypto";
import type { Lead } from "@/lib/lead-generator/contract";
import { buildLeadCreatedEvent, dispatchLeadCreatedEvent } from "./lead-event";

/*
 * Doorzetten van een gevalideerde leadgenerator-inzending naar de REZA Lead Desk.
 *
 * Plaats: src/lib/lead-generator/lead-desk-forward.ts in REZA-Legal én reza-website.
 * Aanroep: alleen server-side, direct na een geslaagde interne bezorging. De
 * Lead Desk is de centrale operationele bron voor opvolging; Zoho blijft een
 * onafhankelijk aflevervangnet.
 *
 * Ontwerpkeuzes:
 * - Fail-soft: een storing in de Lead Desk blokkeert nooit de lead of de
 *   bevestigingsmail. De Zoho-mail blijft het vangnet; het ontbreken in de
 *   Lead Desk is zichtbaar via de dagelijkse controle "Zoho vs. Lead Desk".
 * - Idempotent: de Lead Desk dedupliceert op merk + sessionId en merk + e-mail.
 * - Dataminimalisatie: alleen naam, e-mail, profieltitel (alleen Legal),
 *   prioriteit, routehint, toestemming en attributie. Nooit antwoorden of scores.
 * - Geen PII in logs: alleen merk en een generieke code.
 * - De browser praat nooit met n8n. Alleen na een geldig Lead Desk-bewijs gaat
 *   een PII-vrij `lead.created.v1`-event server-to-server naar n8n.
 * - Geen service_role-sleutel op de websites: elk merk heeft een eigen
 *   ingest-token (LEAD_DESK_INGEST_TOKEN, Vercel "sensitive", alleen Production)
 *   dat uitsluitend leads voor dát merk kan aanleveren via
 *   rpc/ld_ingest_inbound_token. De database bewaart alleen de SHA-256-hash.
 *   LEAD_DESK_URL en LEAD_DESK_PUBLISHABLE_KEY zijn niet geheim, maar staan
 *   ook alleen server-side (nooit NEXT_PUBLIC_*).
 */

const TIMEOUT_MS = 5_000;

export type ForwardResult = "forwarded" | "duplicate" | "skipped_not_configured" | "failed";

export type LeadDeskSourceKind =
  | "reality_scan"
  | "performance_profile"
  | "legal_intake"
  | "legal_contact"
  | "health_contact";

export type LeadDeskSubmission = {
  brand: "legal" | "health";
  name: string;
  email: string;
  sessionId: string;
  submittedAt: string;
  sourceKind: LeadDeskSourceKind;
  organization?: string;
  phone?: string;
  profileTitle?: string;
  intentPriority?: "high" | "standard" | "nurture";
  routeHint?: string;
  lawfulBasis: "toestemming" | "precontractueel" | "gerechtvaardigd_belang";
  consentVersion: string;
  marketingOptIn?: boolean;
  attribution?: Record<string, string>;
};

/**
 * Stabiele, niet-terugrekenbare referentie voor een formulierinzending.
 * De Lead Desk gebruikt dit alleen voor idempotentie; de ruwe invoer verlaat
 * deze functie niet.
 */
export function formSubmissionSessionId(parts: string[]): string {
  return `form_${createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 40)}`;
}

export async function forwardSubmissionToLeadDesk(
  submission: LeadDeskSubmission,
  fetchImpl: typeof fetch = fetch,
): Promise<ForwardResult> {
  const base = process.env.LEAD_DESK_URL;
  const key = process.env.LEAD_DESK_PUBLISHABLE_KEY;
  const token = process.env.LEAD_DESK_INGEST_TOKEN;
  if (!base || !key || !token || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base)) {
    return "skipped_not_configured";
  }

  const payload = {
    business_unit: submission.brand,
    name: submission.name,
    email: submission.email,
    organization: submission.organization,
    phone: submission.phone,
    session_id: submission.sessionId,
    submitted_at: submission.submittedAt,
    source_kind: submission.sourceKind,
    profile_title: submission.brand === "legal" ? submission.profileTitle : undefined,
    intent_priority: submission.intentPriority,
    route_hint: submission.routeHint,
    lawful_basis: submission.lawfulBasis,
    consent: {
      privacyAccepted: true,
      marketingOptIn: submission.marketingOptIn ?? false,
      version: submission.consentVersion,
    },
    attribution: submission.attribution ?? {},
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(`${base}/rest/v1/rpc/ld_ingest_inbound_token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
      },
      body: JSON.stringify({ p: payload, p_token: token }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(`[lead-desk-forward] ${submission.brand} http_${res.status}`);
      return "failed";
    }
    const body = (await res.json()) as {
      id?: string;
      created?: boolean;
      duplicate?: boolean;
      idempotent?: boolean;
    };
    if (
      body.id
      && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.id)
      && (body.created === true || body.idempotent === true)
    ) {
      await dispatchLeadCreatedEvent(
        buildLeadCreatedEvent(submission, body.id, body.created ? "created" : "duplicate"),
        fetchImpl,
      );
    } else if (!body.duplicate) {
      console.error(`[lead-desk-forward] ${submission.brand} invalid_receipt`);
    }
    return body.created ? "forwarded" : "duplicate";
  } catch {
    console.error(`[lead-desk-forward] ${submission.brand} network_or_timeout`);
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}

export async function forwardToLeadDesk(lead: Lead, fetchImpl: typeof fetch = fetch): Promise<ForwardResult> {
  return forwardSubmissionToLeadDesk({
    brand: lead.brand,
    name: lead.name,
    email: lead.email,
    sessionId: lead.sessionId,
    submittedAt: lead.submittedAt,
    sourceKind: lead.brand === "legal" ? "reality_scan" : "performance_profile",
    profileTitle: lead.profile.title,
    intentPriority: lead.intent.priority,
    routeHint: lead.intent.routeHint,
    lawfulBasis: "toestemming",
    consentVersion: lead.consent.version,
    marketingOptIn: lead.consent.marketingOptIn,
    attribution: lead.attribution,
  }, fetchImpl);
}
