// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const mail = vi.hoisted(() => {
  class LeadMailerNotConfiguredError extends Error {}
  class LeadDeliveryRejectedError extends Error {}
  return {
    LeadMailerNotConfiguredError,
    LeadDeliveryRejectedError,
    sendInternalLeadMail: vi.fn(),
    sendLeadConfirmationMail: vi.fn(),
    calls: [] as string[],
  };
});

vi.mock("@/lib/lead-generator/mailer", () => ({
  LeadMailerNotConfiguredError: mail.LeadMailerNotConfiguredError,
  LeadDeliveryRejectedError: mail.LeadDeliveryRejectedError,
  sendInternalLeadMail: mail.sendInternalLeadMail,
  sendLeadConfirmationMail: mail.sendLeadConfirmationMail,
}));

import * as routeModule from "./route";
import { POST } from "./route";
import { LeadDeliveryTimeoutError, resetLeadDeliveryForTests } from "@/lib/lead-generator/delivery";
import { resetLimitersForTests } from "@/lib/lead-generator/limiters";

const SECRET = "test-secret-met-voldoende-lengte-0123456789abcdef";
const MARKERS = {
  name: "Markeer Naamtest",
  email: "markeer.persoon@example.test",
  sessionId: "sessie-marker-7f3a",
};

function payload(overrides: Record<string, unknown> = {}) {
  return {
    brand: "health",
    name: MARKERS.name,
    email: MARKERS.email,
    profile: {
      id: "recovery",
      title: "Herstel is uw eerste hefboom",
      summary: "Uw training heeft pas volledig effect wanneer herstel meebeweegt.",
      preview: "wordt genegeerd",
      priorities: ["Maak slaap voorspelbaarder.", "Doseer training op belastbaarheid.", "Plan herstel bewust in."],
      action: "Kies deze week één vast slaapmoment.",
      route: "Aanbevolen route: 1-op-1 begeleiding",
      bookingLabel: "Plan een persoonlijke kennismaking",
      bookingUrl: "https://rezahealthandperformance.nl/nl/contact?bron=performance-profile&profiel=recovery",
    },
    intent: { priority: "high", timing: "now", routeHint: "one" },
    attribution: { first_utm_source: "rezahealthandperformance", last_utm_content: "hero", evil: "x" },
    sessionId: MARKERS.sessionId,
    source: "https://profiel.rezahealthandperformance.nl/?utm_source=rezahealthandperformance",
    consent: { privacyAccepted: true, marketingOptIn: false, version: "2026-09-24-v1", timestamp: "2026-09-24T10:00:00.000Z" },
    submittedAt: "2026-09-24T10:00:01.000Z",
    answers: { sleep: "poor", meals: "irregular" },
    scores: { recovery: 22, nutrition: 40 },
    ...overrides,
  };
}

function request(body: unknown, init: { auth?: string | null; contentType?: string; ip?: string } = {}) {
  const headers: Record<string, string> = {
    "content-type": init.contentType ?? "application/json",
    "x-forwarded-for": init.ip ?? "203.0.113.10",
  };
  const auth = init.auth === undefined ? `Bearer ${SECRET}` : init.auth;
  if (auth !== null) headers.authorization = auth;
  return new Request("https://rezahealthandperformance.nl/api/internal/lead-generator", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

let logs: string[] = [];

beforeEach(() => {
  process.env.LEAD_WEBHOOK_SECRET = SECRET;
  resetLeadDeliveryForTests();
  resetLimitersForTests();
  mail.calls.length = 0;
  mail.sendInternalLeadMail.mockReset().mockImplementation(async () => {
    mail.calls.push("internal");
    return { messageId: "<m1@zoho>", accepted: ["info@rezahealthandperformance.nl"] };
  });
  mail.sendLeadConfirmationMail.mockReset().mockImplementation(async () => {
    mail.calls.push("confirmation");
    return { messageId: "<m2@zoho>", accepted: [MARKERS.email] };
  });
  logs = [];
  for (const level of ["log", "info", "warn", "error", "debug"] as const) {
    vi.spyOn(console, level).mockImplementation((...args: unknown[]) => {
      logs.push(args.map(String).join(" "));
    });
  }
});

afterEach(() => {
  // Geen enkele log mag persoonsgegevens, de sessie-ID of het geheim bevatten.
  const all = logs.join("\n");
  for (const marker of [MARKERS.name, MARKERS.email, MARKERS.sessionId, SECRET, "Markeer"]) {
    expect(all).not.toContain(marker);
  }
  vi.restoreAllMocks();
  delete process.env.LEAD_WEBHOOK_SECRET;
});

describe("POST /api/internal/lead-generator (Health)", () => {
  it("exporteert alleen POST (andere methodes krijgen 405 van Next)", () => {
    expect(Object.keys(routeModule).filter((k) => /^[A-Z]+$/.test(k))).toEqual(["POST"]);
  });

  it("accepteert een geldige lead: eerst interne mail, daarna de bevestiging", async () => {
    const res = await POST(request(payload()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ accepted: true, confirmation: "sent", duplicate: false });
    expect(mail.calls).toEqual(["internal", "confirmation"]);
    const lead = mail.sendInternalLeadMail.mock.calls[0][0];
    expect(lead.email).toBe(MARKERS.email);
    expect(lead.attribution).toEqual({ first_utm_source: "rezahealthandperformance", last_utm_content: "hero" });
    // Health: ruwe antwoorden en dimensiescores vallen altijd weg.
    expect(lead).not.toHaveProperty("answers");
    expect(lead).not.toHaveProperty("scores");
    expect(lead.profile).not.toHaveProperty("preview");
  });

  it.each([
    ["ontbrekende header", null],
    ["verkeerd geheim", "Bearer verkeerd-geheim-dat-ook-lang-genoeg-is-0123456789"],
    ["geen Bearer-schema", SECRET],
  ])("weigert %s met een generieke 401", async (_label, auth) => {
    const res = await POST(request(payload(), { auth }));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe("unauthorized");
    expect(mail.sendInternalLeadMail).not.toHaveBeenCalled();
  });

  it("weigert alles als het geheim op de server ontbreekt", async () => {
    delete process.env.LEAD_WEBHOOK_SECRET;
    const res = await POST(request(payload()));
    expect(res.status).toBe(401);
  });

  it("remt herhaalde mislukte authenticatie af", async () => {
    for (let i = 0; i < 10; i++) await POST(request(payload(), { auth: "Bearer fout" }));
    const res = await POST(request(payload()));
    expect(res.status).toBe(429);
  });

  it("weigert niet-JSON", async () => {
    const res = await POST(request("naam=x", { contentType: "application/x-www-form-urlencoded" }));
    expect(res.status).toBe(415);
  });

  it("weigert een body groter dan 20 kB", async () => {
    const res = await POST(request(payload({ source: "x".repeat(25_000) })));
    expect(res.status).toBe(413);
    expect(mail.sendInternalLeadMail).not.toHaveBeenCalled();
  });

  it.each([
    ["verkeerd merk", { brand: "legal" }, "invalid_brand"],
    ["lege naam", { name: "   " }, "invalid_name"],
    ["te lange naam", { name: "a".repeat(101) }, "invalid_name"],
    ["ongeldig e-mailadres", { email: "geen-adres" }, "invalid_email"],
    ["te lang e-mailadres", { email: `${"a".repeat(250)}@x.nl` }, "invalid_email"],
    ["geen privacytoestemming", { consent: { privacyAccepted: false, marketingOptIn: false, version: "v1", timestamp: "2026-09-24T10:00:00Z" } }, "invalid_consent"],
    ["onvolledig profiel", { profile: { id: "x", title: "t" } }, "invalid_profile"],
    ["onbekende prioriteit", { intent: { priority: "urgent", timing: "now", routeHint: "one" } }, "invalid_intent"],
    ["ongeldige sessie", { sessionId: "a b<script>" }, "invalid_session"],
  ])("weigert %s met 400", async (_label, overrides, code) => {
    const res = await POST(request(payload(overrides)));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe(code);
    expect(mail.sendInternalLeadMail).not.toHaveBeenCalled();
  });

  it("vervangt een boekingslink naar een vreemd domein door de 1-op-1-brugpagina", async () => {
    const p = payload();
    (p.profile as Record<string, unknown>).bookingUrl = "https://evil.example/phish";
    await POST(request(p));
    expect(mail.sendInternalLeadMail.mock.calls[0][0].profile.bookingUrl).toBe("https://rezahealthandperformance.nl/nl/personal-training");
  });

  it("geeft 504 bij een provider-timeout en stuurt dan geen bevestiging", async () => {
    mail.sendInternalLeadMail.mockRejectedValueOnce(new LeadDeliveryTimeoutError());
    const res = await POST(request(payload()));
    expect(res.status).toBe(504);
    expect(mail.sendLeadConfirmationMail).not.toHaveBeenCalled();
  });

  it("geeft 502 als de provider de ontvanger weigert", async () => {
    mail.sendInternalLeadMail.mockRejectedValueOnce(new mail.LeadDeliveryRejectedError());
    const res = await POST(request(payload()));
    expect(res.status).toBe(502);
    expect(mail.sendLeadConfirmationMail).not.toHaveBeenCalled();
  });

  it("geeft 503 als Zoho niet is geconfigureerd", async () => {
    mail.sendInternalLeadMail.mockRejectedValueOnce(new mail.LeadMailerNotConfiguredError());
    const res = await POST(request(payload()));
    expect(res.status).toBe(503);
  });

  it("levert een dubbele submit één interne leadmail op", async () => {
    const first = await POST(request(payload()));
    const second = await POST(request(payload()));
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect((await second.json()).duplicate).toBe(true);
    expect(mail.sendInternalLeadMail).toHaveBeenCalledTimes(1);
    expect(mail.sendLeadConfirmationMail).toHaveBeenCalledTimes(1);
  });

  it("mislukte bevestiging: partiële status, retry herneemt alleen de bevestiging", async () => {
    mail.sendLeadConfirmationMail.mockRejectedValueOnce(new Error("smtp"));
    const first = await POST(request(payload()));
    expect(first.status).toBe(200);
    expect(await first.json()).toMatchObject({ accepted: true, confirmation: "failed" });

    const retry = await POST(request(payload()));
    expect(await retry.json()).toMatchObject({ accepted: true, confirmation: "sent", duplicate: true });
    expect(mail.sendInternalLeadMail).toHaveBeenCalledTimes(1);
    expect(mail.sendLeadConfirmationMail).toHaveBeenCalledTimes(2);
  });

  it("na een mislukte interne aflevering mag een nieuwe poging direct", async () => {
    mail.sendInternalLeadMail.mockRejectedValueOnce(new Error("down"));
    expect((await POST(request(payload()))).status).toBe(502);
    expect((await POST(request(payload()))).status).toBe(200);
    expect(mail.sendInternalLeadMail).toHaveBeenCalledTimes(2);
  });

  it("begrenst het aantal leads per e-mailadres", async () => {
    for (let i = 0; i < 5; i++) {
      await POST(request(payload({ sessionId: `sessie-${i}` })));
    }
    const res = await POST(request(payload({ sessionId: "sessie-extra" })));
    expect(res.status).toBe(429);
  });
});
