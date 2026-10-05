// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildLeadCreatedEvent, dispatchLeadCreatedEvent } from "./lead-event";

vi.mock("server-only", () => ({}));

const submission = {
  brand: "health" as const,
  name: "Proef Persoon",
  email: "proef@example.com",
  phone: "+31 6 12345678",
  sessionId: "form_0123456789abcdef0123456789abcdef01234567",
  submittedAt: "2026-10-05T12:00:00.000Z",
  sourceKind: "health_contact" as const,
  intentPriority: "standard" as const,
  routeHint: "coaching",
  lawfulBasis: "precontractueel" as const,
  consentVersion: "2.4",
  marketingOptIn: false,
};

afterEach(() => {
  delete process.env.N8N_LEAD_EVENT_URL;
  delete process.env.N8N_LEAD_EVENT_SECRET;
  vi.restoreAllMocks();
});

describe("lead.created.v1", () => {
  it("is stabiel, correleerbaar en bevat geen persoonsgegevens", () => {
    const event = buildLeadCreatedEvent(submission, "11111111-1111-4111-8111-111111111111", "created");
    expect(event.type).toBe("lead.created.v1");
    expect(event.correlationId).toBe(submission.sessionId);
    expect(buildLeadCreatedEvent(submission, event.data.leadId, "created").id).toBe(event.id);
    const serialized = JSON.stringify(event);
    expect(serialized).not.toContain(submission.name);
    expect(serialized).not.toContain(submission.email);
    expect(serialized).not.toContain(submission.phone);
    expect(event.data.consent.privacyAccepted).toBe(true);
  });

  it("slaat over zonder volledige serverconfiguratie", async () => {
    const event = buildLeadCreatedEvent(submission, "11111111-1111-4111-8111-111111111111", "created");
    const request = vi.fn();
    expect(await dispatchLeadCreatedEvent(event, request as unknown as typeof fetch)).toBe("skipped_not_configured");
    expect(request).not.toHaveBeenCalled();
  });

  it("stuurt de geheime sleutel en idempotentiesleutel alleen in headers", async () => {
    process.env.N8N_LEAD_EVENT_URL = "https://automation.example.com/webhook/reza-lead-events-v1";
    process.env.N8N_LEAD_EVENT_SECRET = "s".repeat(64);
    const event = buildLeadCreatedEvent(submission, "11111111-1111-4111-8111-111111111111", "created");
    const request = vi.fn().mockResolvedValue(new Response(null, { status: 202 }));
    expect(await dispatchLeadCreatedEvent(event, request as unknown as typeof fetch)).toBe("dispatched");
    const [url, init] = request.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(process.env.N8N_LEAD_EVENT_URL);
    expect((init.headers as Record<string, string>)["X-REZA-Webhook-Key"]).toBe("s".repeat(64));
    expect((init.headers as Record<string, string>)["Idempotency-Key"]).toBe(event.id);
    expect(String(init.body)).not.toContain("s".repeat(64));
  });
});
