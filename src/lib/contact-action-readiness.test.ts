import { beforeEach, describe, expect, it, vi } from "vitest";

const { deliverContactSubmission, confirmContactSubmission, forwardSubmissionToLeadDesk, isRateLimited } = vi.hoisted(() => ({
  deliverContactSubmission: vi.fn(),
  confirmContactSubmission: vi.fn(async () => true),
  forwardSubmissionToLeadDesk: vi.fn(async () => "forwarded"),
  isRateLimited: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-forwarded-for": "192.0.2.1" })),
}));
vi.mock("@/lib/contact-inbox", () => ({
  ContactDeliveryTimeoutError: class ContactDeliveryTimeoutError extends Error {},
  deliverContactSubmission,
  confirmContactSubmission,
}));
vi.mock("@/lib/rate-limit", () => ({ isRateLimited }));
vi.mock("@/lib/lead-generator/lead-desk-forward", () => ({
  formSubmissionSessionId: vi.fn(() => "form_123"),
  forwardSubmissionToLeadDesk,
}));

import { submitContactForm } from "@/app/[locale]/contact/actions";
import { initialContactFormState } from "@/lib/contact-form-state";

function validForm(overrides: Record<string, string> = {}) {
  const values = {
    name: "Privacy Marker Name",
    email: "privacy-marker@example.test",
    phone: "+31 6 12345678",
    interest: "pt1op1",
    message: "Privacy marker message content.",
    consent: "on",
    ...overrides,
  };
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

beforeEach(() => {
  deliverContactSubmission.mockReset();
  forwardSubmissionToLeadDesk.mockClear();
  isRateLimited.mockReset();
  isRateLimited.mockReturnValue(false);
});

describe("contact action readiness", () => {
  it("silently ignores the honeypot without claiming success or delivering", async () => {
    const result = await submitContactForm("nl", initialContactFormState, validForm({ website: "bot" }));

    expect(result.status).toBe("idle");
    expect(deliverContactSubmission).not.toHaveBeenCalled();
  });

  it("requires consent before delivery", async () => {
    const form = validForm();
    form.delete("consent");

    const result = await submitContactForm("nl", initialContactFormState, form);

    expect(result.errors.consent).toBe("required");
    expect(deliverContactSubmission).not.toHaveBeenCalled();
  });

  it("stops rate-limited requests before delivery", async () => {
    isRateLimited.mockReturnValue(true);

    const result = await submitContactForm("nl", initialContactFormState, validForm());

    expect(result.status).toBe("error");
    expect(result.formError).toBeTruthy();
    expect(deliverContactSubmission).not.toHaveBeenCalled();
  });

  it("claims success only after durable delivery confirmation", async () => {
    let confirm!: () => void;
    deliverContactSubmission.mockImplementation(() => new Promise<void>((resolve) => { confirm = resolve; }));
    let settled = false;

    const pending = submitContactForm("nl", initialContactFormState, validForm()).then((result) => {
      settled = true;
      return result;
    });
    await Promise.resolve();
    expect(settled).toBe(false);

    confirm();
    await expect(pending).resolves.toEqual({ status: "success", errors: {}, confirmed: true });
    expect(confirmContactSubmission).toHaveBeenCalledWith(
      expect.objectContaining({ email: "privacy-marker@example.test" }),
      "nl",
    );
    expect(forwardSubmissionToLeadDesk).toHaveBeenCalledWith(expect.objectContaining({
      brand: "health",
      email: "privacy-marker@example.test",
      phone: "+31 6 12345678",
      sourceKind: "health_contact",
      lawfulBasis: "precontractueel",
    }));
  });

  it("marks a free trial request in the message to REZA, via the same delivery route", async () => {
    deliverContactSubmission.mockResolvedValue(undefined);
    const result = await submitContactForm("nl", initialContactFormState, validForm({ request: "proefles" }));
    expect(result.status).toBe("success");
    expect(deliverContactSubmission).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Aanvraag gratis proefles\n\nPrivacy marker message content." }),
    );
    expect(forwardSubmissionToLeadDesk).toHaveBeenCalledWith(expect.objectContaining({ sourceKind: "health_contact" }));
  });

  it("reports honestly when only the visitor confirmation fails", async () => {
    deliverContactSubmission.mockResolvedValue(undefined);
    confirmContactSubmission.mockResolvedValueOnce(false);
    const result = await submitContactForm("nl", initialContactFormState, validForm());
    expect(result).toEqual({ status: "success", errors: {}, confirmed: false });
  });

  it("logs no contact content when delivery fails", async () => {
    deliverContactSubmission.mockRejectedValue(new Error("provider failed"));
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const result = await submitContactForm("nl", initialContactFormState, validForm());

    expect(result.status).toBe("error");
    const output = JSON.stringify(log.mock.calls);
    expect(output).not.toContain("Privacy Marker Name");
    expect(output).not.toContain("privacy-marker@example.test");
    expect(output).not.toContain("+31 6 12345678");
    expect(output).not.toContain("Privacy marker message content");
    log.mockRestore();
  });
});
