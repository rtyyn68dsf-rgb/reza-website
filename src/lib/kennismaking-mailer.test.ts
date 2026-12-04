import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { buildKennismakingConfirmation, buildKennismakingInternalText } from "@/lib/kennismaking-mailer";

const aanvraag = {
  name: "Sam",
  email: "sam@example.test",
  phone: "",
  contactVoorkeur: "whatsapp" as const,
  formule: "" as const,
  message: "Geheim bericht met eigen inhoud",
  locale: "nl" as const,
  submittedAt: "2026-11-28T10:00:00Z",
};

describe("kennismaking: e-mails", () => {
  it("noemt in de bevestiging de termijn en de gekozen weg, maar nooit het bericht", () => {
    const mail = buildKennismakingConfirmation(aanvraag);
    expect(mail.text).toContain("Beste Sam,");
    expect(mail.text).toContain("binnen één werkdag via WhatsApp");
    expect(mail.text).not.toContain("Geheim bericht");
    const engels = buildKennismakingConfirmation({ ...aanvraag, locale: "en", contactVoorkeur: "email" });
    expect(engels.text).toContain("by email within one working day");
  });

  it("zet in de interne melding alle velden, ook het bericht", () => {
    const text = buildKennismakingInternalText(aanvraag);
    expect(text).toContain("Wil benaderd worden: via WhatsApp");
    expect(text).toContain("Telefoon: (niet ingevuld)");
    expect(text).toContain("Geheim bericht met eigen inhoud");
  });
});
