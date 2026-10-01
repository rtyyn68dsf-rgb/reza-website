import { NextResponse } from "next/server";
import { BRAND_RULES } from "@/lib/lead-generator/brand";
import { parseLeadPayload } from "@/lib/lead-generator/contract";
import { deliverLead, LeadDeliveryTimeoutError } from "@/lib/lead-generator/delivery";
import { LeadMailerNotConfiguredError } from "@/lib/lead-generator/mailer";
import { authFailureLimiter, emailLimiter } from "@/lib/lead-generator/limiters";
import { hashKey, isAuthorized, readBodyWithLimit } from "@/lib/lead-generator/security";
import { forwardToLeadDesk } from "@/lib/lead-generator/lead-desk-forward";

/*
 * POST /api/internal/lead-generator
 *
 * Server-to-server webhook van de leadgenerator (apart Vercel-project).
 * Alleen POST is geëxporteerd; Next beantwoordt andere methodes met 405.
 *
 * Volgorde: drempel op mislukte authenticatie → Bearer-geheim → JSON en
 * maximaal 20 kB → contractvalidatie → drempel per e-mailadres →
 * aflevering via Zoho. Alleen een door Zoho bevestigde interne leadmail
 * levert een 2xx op. Logs bevatten uitsluitend merk en een generieke
 * foutcode: nooit naam, e-mail, antwoorden, sessie-ID of het geheim.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_BODY_BYTES = 20_000;

const NO_STORE = { "Cache-Control": "no-store" };

function respond(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

function logCode(code: string) {
  console.error(`[lead-generator] ${BRAND_RULES.brand} ${code}`);
}

const MESSAGES: Record<string, string> = {
  unauthorized: "Niet geautoriseerd.",
  too_many_requests: "Er zijn kort achter elkaar te veel aanvragen verstuurd. Probeer het later opnieuw.",
  unsupported_media_type: "Alleen JSON wordt geaccepteerd.",
  payload_too_large: "De aanvraag is te groot.",
  invalid_json: "De aanvraag kon niet worden gelezen.",
  invalid_payload: "De aanvraag is onvolledig.",
  invalid_brand: "De aanvraag hoort niet bij dit merk.",
  invalid_name: "Controleer uw naam.",
  invalid_email: "Controleer uw e-mailadres.",
  invalid_consent: "Zonder privacytoestemming kunnen wij de uitslag niet versturen.",
  invalid_profile: "De uitslag is onvolledig.",
  invalid_intent: "De uitslag is onvolledig.",
  invalid_session: "De sessie is ongeldig. Vernieuw de pagina en probeer het opnieuw.",
  delivery_unavailable: "De verzending is tijdelijk niet beschikbaar. Er is niets ontvangen.",
  delivery_timeout: "De verzending duurde te lang. Er is niets bevestigd; probeer het opnieuw.",
  delivery_failed: "De verzending is niet gelukt. Er is niets ontvangen; probeer het opnieuw.",
};

function fail(status: number, code: string) {
  return respond(status, { accepted: false, error: code, message: MESSAGES[code] ?? "Er ging iets mis." });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ipKey = hashKey(ip);

  if (authFailureLimiter.isLimited(ipKey)) {
    logCode("auth_rate_limited");
    return fail(429, "too_many_requests");
  }
  if (!isAuthorized(request.headers.get("authorization"), process.env.LEAD_WEBHOOK_SECRET)) {
    authFailureLimiter.hit(ipKey);
    logCode("unauthorized");
    return fail(401, "unauthorized");
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/json\b/i.test(contentType)) return fail(415, "unsupported_media_type");

  const body = await readBodyWithLimit(request, MAX_BODY_BYTES);
  if (body === null) {
    logCode("payload_too_large");
    return fail(413, "payload_too_large");
  }

  let raw: unknown;
  try {
    raw = JSON.parse(body);
  } catch {
    return fail(400, "invalid_json");
  }

  const parsed = parseLeadPayload(raw);
  if (!parsed.ok) {
    logCode(parsed.code);
    return fail(400, parsed.code);
  }
  const lead = parsed.lead;

  const emailKey = hashKey(`${lead.brand}|${lead.email}`);
  if (emailLimiter.isLimited(emailKey)) {
    logCode("email_rate_limited");
    return fail(429, "too_many_requests");
  }
  emailLimiter.hit(emailKey);

  try {
    const result = await deliverLead(lead);
    // Fail-soft: de Lead Desk blokkeert nooit de lead; Zoho blijft het vangnet.
    await forwardToLeadDesk(lead);
    if (result.confirmation === "failed") logCode("confirmation_failed");
    return respond(200, {
      accepted: true,
      confirmation: result.confirmation,
      duplicate: result.duplicate,
    });
  } catch (error) {
    if (error instanceof LeadMailerNotConfiguredError) {
      logCode("mailer_not_configured");
      return fail(503, "delivery_unavailable");
    }
    if (error instanceof LeadDeliveryTimeoutError) {
      logCode("delivery_timeout");
      return fail(504, "delivery_timeout");
    }
    logCode("delivery_failed");
    return fail(502, "delivery_failed");
  }
}
