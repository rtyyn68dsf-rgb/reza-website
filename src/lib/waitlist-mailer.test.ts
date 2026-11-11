import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { buildWaitlistConfirmation } from "@/lib/waitlist-mailer";

describe("wachtlijst: bevestigingsmail", () => {
  it("noemt de lijst, de termijn en hoe u zich afmeldt", () => {
    const mail = buildWaitlistConfirmation({ topic: "app", locale: "nl", email: "a@b.nl", firstName: "Sam", submittedAt: "2026-11-11T10:00:00Z" });
    expect(mail.subject).toBe("Wachtlijst REZA Strength Tracker");
    expect(mail.text).toContain("Beste Sam,");
    expect(mail.text).toContain("zomer van 2027");
    expect(mail.text).toContain("afmelden");
  });

  it("verraadt in de 2028-mail niets dan het jaar, en werkt in het Engels zonder voornaam", () => {
    const mail = buildWaitlistConfirmation({ topic: "2028", locale: "en", email: "a@b.nl", submittedAt: "2026-11-11T10:00:00Z" });
    expect(mail.subject).toBe("2028 waitlist");
    expect(mail.text.startsWith("Hi,")).toBe(true);
    expect(mail.text).toContain("unsubscribe");
    expect(mail.text).not.toMatch(/januari|january|1 jan/i);
  });
});
