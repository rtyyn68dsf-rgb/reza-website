import "server-only";

import type { Lead } from "@/lib/lead-generator/contract";

/*
 * Doorzetten van een gevalideerde leadgenerator-inzending naar de REZA Lead Desk.
 *
 * Plaats: src/lib/lead-generator/lead-desk-forward.ts in REZA-Legal én reza-website.
 * Aanroep: in src/app/api/internal/lead-generator/route.ts, direct NA een
 * geslaagde deliverLead() (interne Zoho-mail is de bestaande bron van waarheid
 * voor ontvangst; de Lead Desk wordt de operationele waarheid voor opvolging).
 *
 * Ontwerpkeuzes:
 * - Fail-soft: een storing in de Lead Desk blokkeert nooit de lead of de
 *   bevestigingsmail. De Zoho-mail blijft het vangnet; het ontbreken in de
 *   Lead Desk is zichtbaar via de dagelijkse controle "Zoho vs. Lead Desk".
 * - Idempotent: de Lead Desk dedupliceert op merk + sessionId en merk + e-mail.
 * - Dataminimalisatie: alleen naam, e-mail, profieltitel (alleen Legal),
 *   prioriteit, routehint, toestemming en attributie. Nooit antwoorden of scores.
 * - Geen PII in logs: alleen merk en een generieke code.
 * - Geen service_role-sleutel op de websites: elk merk heeft een eigen
 *   ingest-token (LEAD_DESK_INGEST_TOKEN, Vercel "sensitive", alleen Production)
 *   dat uitsluitend leads voor dát merk kan aanleveren via
 *   rpc/ld_ingest_inbound_token. De database bewaart alleen de SHA-256-hash.
 *   LEAD_DESK_URL en LEAD_DESK_PUBLISHABLE_KEY zijn niet geheim, maar staan
 *   ook alleen server-side (nooit NEXT_PUBLIC_*).
 */

const TIMEOUT_MS = 5_000;

export type ForwardResult = "forwarded" | "duplicate" | "skipped_not_configured" | "failed";

export async function forwardToLeadDesk(lead: Lead, fetchImpl: typeof fetch = fetch): Promise<ForwardResult> {
  const base = process.env.LEAD_DESK_URL;
  const key = process.env.LEAD_DESK_PUBLISHABLE_KEY;
  const token = process.env.LEAD_DESK_INGEST_TOKEN;
  if (!base || !key || !token || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base)) return "skipped_not_configured";

  const payload = {
    business_unit: lead.brand,
    name: lead.name,
    email: lead.email,
    session_id: lead.sessionId,
    submitted_at: lead.submittedAt,
    // Health: geen profieltitel doorsturen (kan gezondheidsinformatie bevatten).
    profile_title: lead.brand === "legal" ? lead.profile.title : undefined,
    intent_priority: lead.intent.priority,
    route_hint: lead.intent.routeHint,
    consent: {
      privacyAccepted: true,
      marketingOptIn: lead.consent.marketingOptIn,
      version: lead.consent.version,
    },
    attribution: lead.attribution,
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
      console.error(`[lead-desk-forward] ${lead.brand} http_${res.status}`);
      return "failed";
    }
    const body = (await res.json()) as { created?: boolean };
    return body.created ? "forwarded" : "duplicate";
  } catch {
    console.error(`[lead-desk-forward] ${lead.brand} network_or_timeout`);
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}
