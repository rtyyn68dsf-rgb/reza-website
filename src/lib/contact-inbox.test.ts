import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  ContactDeliveryTimeoutError,
  deliverContactSubmission,
  resetContactInboxForTests,
} from "@/lib/contact-inbox";
import { buildConfirmationText, type ContactSubmission, type DeliveryReceipt } from "@/lib/mailer";

const submission: ContactSubmission = {
  name: "Test Persoon",
  email: "test@example.com",
  phone: "+31 6 12345678",
  interest: "Personal Training 1-op-1",
  message: "Ik wil graag kennismaken met REZA.",
};

const receipt: DeliveryReceipt = {
  messageId: "provider-message-123",
  accepted: ["contact@reza.example"],
};

describe("contact inbox", () => {
  beforeEach(() => resetContactInboxForTests());

  it("returns success evidence only after the provider confirms acceptance", async () => {
    const send = vi.fn().mockResolvedValue(receipt);

    await expect(deliverContactSubmission(submission, { send })).resolves.toEqual(receipt);
    expect(send).toHaveBeenCalledOnce();
  });

  it("propagates a provider failure and permits a retry", async () => {
    const send = vi
      .fn<(value: ContactSubmission) => Promise<DeliveryReceipt>>()
      .mockRejectedValueOnce(new Error("SMTP unavailable"))
      .mockResolvedValueOnce(receipt);

    await expect(deliverContactSubmission(submission, { send })).rejects.toThrow("SMTP unavailable");
    await expect(deliverContactSubmission(submission, { send })).resolves.toEqual(receipt);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("fails closed when the provider does not respond before the timeout", async () => {
    const send = vi.fn(() => new Promise<DeliveryReceipt>(() => undefined));

    await expect(deliverContactSubmission(submission, { send, timeoutMs: 5 })).rejects.toBeInstanceOf(
      ContactDeliveryTimeoutError,
    );
  });

  it("deduplicates simultaneous and repeated submissions", async () => {
    let confirm!: (value: DeliveryReceipt) => void;
    const send = vi.fn(
      () =>
        new Promise<DeliveryReceipt>((resolve) => {
          confirm = resolve;
        }),
    );

    const first = deliverContactSubmission(submission, { send });
    const duplicate = deliverContactSubmission(submission, { send });
    expect(send).toHaveBeenCalledOnce();

    confirm(receipt);
    await expect(first).resolves.toEqual(receipt);
    await expect(duplicate).resolves.toEqual(receipt);
    await expect(deliverContactSubmission(submission, { send })).resolves.toEqual(receipt);
    expect(send).toHaveBeenCalledOnce();
  });
});

describe("confirmContactSubmission", () => {
  it("geeft false terug en gooit niet als de bevestiging faalt", async () => {
    const { confirmContactSubmission } = await import("@/lib/contact-inbox");
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const ok = await confirmContactSubmission(
      { name: "A", email: "a@example.test", message: "Bericht van tien tekens" },
      "nl",
      { send: async () => { throw new Error("smtp"); } },
    );
    expect(ok).toBe(false);
    expect(JSON.stringify(log.mock.calls)).not.toContain("a@example.test");
    log.mockRestore();
  });
});

describe("ontvangstbevestiging", () => {
  it("belooft de reactienorm van één werkdag (besluit Roberto 21-10-2026)", () => {
    expect(buildConfirmationText(submission, "nl")).toContain("binnen één werkdag persoonlijk contact");
    expect(buildConfirmationText(submission, "en")).toContain("within one working day");
    expect(buildConfirmationText(submission, "nl")).not.toContain("zo snel mogelijk");
  });
});
