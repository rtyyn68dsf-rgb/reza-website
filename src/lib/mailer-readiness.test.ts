import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const { createTransport, sendMail } = vi.hoisted(() => ({
  createTransport: vi.fn(),
  sendMail: vi.fn(),
}));

vi.mock("nodemailer", () => ({
  default: { createTransport },
}));

import {
  isMailerConfigured,
  MailerNotConfiguredError,
  sendContactEmail,
} from "@/lib/mailer";

const ENV_NAMES = [
  "ZOHO_SMTP_HOST",
  "ZOHO_SMTP_PORT",
  "ZOHO_SMTP_USER",
  "ZOHO_SMTP_PASS",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
] as const;

function configureMailer() {
  vi.stubEnv("ZOHO_SMTP_HOST", "smtp.example.test");
  vi.stubEnv("ZOHO_SMTP_PORT", "465");
  vi.stubEnv("ZOHO_SMTP_USER", "sender@example.test");
  vi.stubEnv("ZOHO_SMTP_PASS", "test-only-password");
  vi.stubEnv("CONTACT_TO_EMAIL", "inbox@example.test");
  vi.stubEnv("CONTACT_FROM_EMAIL", "sender@example.test");
}

beforeEach(() => {
  for (const name of ENV_NAMES) vi.stubEnv(name, "");
  createTransport.mockReset();
  sendMail.mockReset();
  createTransport.mockReturnValue({ sendMail });
});

afterEach(() => vi.unstubAllEnvs());

describe("contact mailer readiness", () => {
  it("fails closed when configuration is incomplete", async () => {
    expect(isMailerConfigured()).toBe(false);
    await expect(sendContactEmail({
      name: "Test",
      email: "test@example.test",
      message: "Een geldige testaanvraag.",
    })).rejects.toBeInstanceOf(MailerNotConfiguredError);
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("uses bounded SMTP timeouts and strips header injection", async () => {
    configureMailer();
    sendMail.mockResolvedValue({ messageId: "receipt-1", accepted: ["inbox@example.test"] });

    await expect(sendContactEmail({
      name: "Naam\r\nBcc: attacker@example.test",
      email: "client@example.test",
      phone: "+31 6 1234\r\nX-Test: injected",
      interest: "Training\r\nBcc: attacker@example.test",
      message: "Berichtinhoud blijft uitsluitend in de e-mailbody.",
    })).resolves.toEqual({ messageId: "receipt-1", accepted: ["inbox@example.test"] });

    expect(createTransport).toHaveBeenCalledWith(expect.objectContaining({
      secure: true,
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
    }));
    const mail = sendMail.mock.calls[0]?.[0];
    expect(mail.replyTo).not.toMatch(/[\r\n]/);
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect(mail.text).toContain("Berichtinhoud blijft uitsluitend in de e-mailbody.");
  });

  it("does not claim delivery without provider acceptance", async () => {
    configureMailer();
    sendMail.mockResolvedValue({ messageId: "receipt-2", accepted: [] });

    await expect(sendContactEmail({
      name: "Test",
      email: "test@example.test",
      message: "Een geldige testaanvraag.",
    })).rejects.toThrow("did not confirm delivery acceptance");
  });

  it("propagates SMTP failures", async () => {
    configureMailer();
    sendMail.mockRejectedValue(new Error("SMTP unavailable"));

    await expect(sendContactEmail({
      name: "Test",
      email: "test@example.test",
      message: "Een geldige testaanvraag.",
    })).rejects.toThrow("SMTP unavailable");
  });
});
