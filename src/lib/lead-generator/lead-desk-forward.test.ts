// @vitest-environment node
/**
 * Vitest-test voor de doorzetmodule. Te plaatsen naast de module in
 * REZA-Legal en reza-website (src/lib/lead-generator/).

 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  formSubmissionSessionId,
  forwardSubmissionToLeadDesk,
  forwardToLeadDesk,
} from "./lead-desk-forward";

vi.mock("server-only", () => ({}));

const baseLead = {
  brand: "legal" as const,
  name: "Proef Persoon",
  email: "proef@example.com",
  profile: { id: "p1", title: "Verkenner", summary: "s", priorities: ["a", "b", "c"] as [string, string, string], action: "a", route: "r", bookingLabel: "b", bookingUrl: "https://rezalegal.nl/contact" },
  intent: { priority: "high" as const, timing: "nu", routeHint: "intake" },
  attribution: { last_utm_source: "blog" },
  sessionId: "sess123",
  source: "https://scan.rezalegal.nl/",
  consent: { privacyAccepted: true as const, marketingOptIn: false, version: "2.1", timestamp: "2026-10-01T08:00:00Z" },
  submittedAt: "2026-10-01T08:00:00Z",
  answers: { q1: "a" },
  scores: { risk: 70 },
};

describe("forwardToLeadDesk", () => {
  beforeEach(() => {
    process.env.LEAD_DESK_URL = "https://abcdefghijklmnop.supabase.co";
    process.env.LEAD_DESK_PUBLISHABLE_KEY = "sb_publishable_test";
    process.env.LEAD_DESK_INGEST_TOKEN = "t".repeat(64);
  });
  afterEach(() => {
    delete process.env.LEAD_DESK_URL;
    delete process.env.LEAD_DESK_PUBLISHABLE_KEY;
    delete process.env.LEAD_DESK_INGEST_TOKEN;
    delete process.env.N8N_LEAD_EVENT_URL;
    delete process.env.N8N_LEAD_EVENT_SECRET;
    vi.restoreAllMocks();
  });

  it("slaat over zonder configuratie (fail-soft)", async () => {
    delete process.env.LEAD_DESK_URL;
    const f = vi.fn();
    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("skipped_not_configured");
    expect(f).not.toHaveBeenCalled();
  });

  it("weigert een niet-Supabase-URL", async () => {
    process.env.LEAD_DESK_URL = "https://evil.example.com";
    const f = vi.fn();
    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("skipped_not_configured");
  });

  it("stuurt geen antwoorden of scores door", async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({ created: true }), { status: 200 }));
    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("forwarded");
    const body = JSON.parse((f.mock.calls[0][1] as RequestInit).body as string);
    expect(body.p.answers).toBeUndefined();
    expect(body.p.scores).toBeUndefined();
    expect(body.p.business_unit).toBe("legal");
    expect(body.p.source_kind).toBe("reality_scan");
    expect(body.p_token).toBe("t".repeat(64));
    const [url, init] = f.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://abcdefghijklmnop.supabase.co/rest/v1/rpc/ld_ingest_inbound_token");
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });

  it("stuurt minimale formuliergegevens met een stabiele sessiereferentie door", async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({ created: true }), { status: 200 }));
    const sessionId = formSubmissionSessionId(["contact", "proef@example.com", "Mijn vraag"]);
    expect(sessionId).toMatch(/^form_[a-f0-9]{40}$/);
    expect(formSubmissionSessionId(["contact", "proef@example.com", "Mijn vraag"])).toBe(sessionId);

    expect(await forwardSubmissionToLeadDesk({
      brand: "health",
      name: "Proef Persoon",
      email: "proef@example.com",
      phone: "+31 6 12345678",
      sessionId,
      submittedAt: "2026-10-04T18:00:00Z",
      sourceKind: "health_contact",
      intentPriority: "standard",
      routeHint: "one",
      lawfulBasis: "precontractueel",
      consentVersion: "2.4",
    }, f as unknown as typeof fetch)).toBe("forwarded");

    const body = JSON.parse((f.mock.calls[0][1] as RequestInit).body as string);
    expect(body.p).toMatchObject({
      phone: "+31 6 12345678",
      session_id: sessionId,
      source_kind: "health_contact",
      lawful_basis: "precontractueel",
    });
    expect(body.p.message).toBeUndefined();
  });

  it("slaat over zonder ingest-token", async () => {
    delete process.env.LEAD_DESK_INGEST_TOKEN;
    const f = vi.fn();
    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("skipped_not_configured");
    expect(f).not.toHaveBeenCalled();
  });

  it("stuurt bij Health geen profieltitel door", async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({ created: true }), { status: 200 }));
    await forwardToLeadDesk({ ...baseLead, brand: "health" }, f as unknown as typeof fetch);
    const body = JSON.parse((f.mock.calls[0][1] as RequestInit).body as string);
    expect(body.p.profile_title).toBeUndefined();
  });

  it("meldt duplicaat en faalt zacht bij fouten, zonder PII in logs", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const dup = vi.fn().mockResolvedValue(new Response(JSON.stringify({ created: false, duplicate: true }), { status: 200 }));
    expect(await forwardToLeadDesk(baseLead, dup as unknown as typeof fetch)).toBe("duplicate");
    const err = vi.fn().mockResolvedValue(new Response("x", { status: 500 }));
    expect(await forwardToLeadDesk(baseLead, err as unknown as typeof fetch)).toBe("failed");
    const net = vi.fn().mockRejectedValue(new Error("boom"));
    expect(await forwardToLeadDesk(baseLead, net as unknown as typeof fetch)).toBe("failed");
    const logged = log.mock.calls.flat().join(" ");
    expect(logged).not.toContain("proef@example.com");
    expect(logged).not.toContain("Proef");
  });

  it("stuurt een nieuwe e-mailduplicaat niet met een niet-canonieke correlatie naar n8n", async () => {
    process.env.N8N_LEAD_EVENT_URL = "https://automation.example.com/webhook/reza-lead-events-v1";
    process.env.N8N_LEAD_EVENT_SECRET = "s".repeat(64);
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      id: "123e4567-e89b-42d3-a456-426614174000",
      created: false,
      duplicate: true,
    }), { status: 200 }));

    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("duplicate");
    expect(f).toHaveBeenCalledTimes(1);
  });

  it("kan een idempotente herhaling met dezelfde sessie veilig opnieuw aanbieden aan n8n", async () => {
    process.env.N8N_LEAD_EVENT_URL = "https://automation.example.com/webhook/reza-lead-events-v1";
    process.env.N8N_LEAD_EVENT_SECRET = "s".repeat(64);
    const f = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({
        id: "123e4567-e89b-42d3-a456-426614174000",
        created: false,
        idempotent: true,
      }), { status: 200 }))
      .mockResolvedValueOnce(new Response("{}", { status: 200 }));

    expect(await forwardToLeadDesk(baseLead, f as unknown as typeof fetch)).toBe("duplicate");
    expect(f).toHaveBeenCalledTimes(2);
    const [, eventRequest] = f.mock.calls[1] as [string, RequestInit];
    expect((eventRequest.headers as Record<string, string>)["X-Correlation-ID"]).toBe(baseLead.sessionId);
  });
});
