import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendWaitlistInternalMail, sendWaitlistConfirmation, forwardSubmissionToLeadDesk } = vi.hoisted(() => ({
  sendWaitlistInternalMail: vi.fn(async () => undefined),
  sendWaitlistConfirmation: vi.fn(async () => true),
  forwardSubmissionToLeadDesk: vi.fn(async () => "forwarded"),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-forwarded-for": "192.0.2.1" })),
}));
vi.mock("@/lib/waitlist-mailer", () => ({ sendWaitlistInternalMail, sendWaitlistConfirmation }));
vi.mock("@/lib/lead-generator/lead-desk-forward", () => ({
  formSubmissionSessionId: vi.fn(() => "form_123"),
  forwardSubmissionToLeadDesk,
}));

import { joinWaitlist } from "@/lib/waitlist-action";
import { resetWaitlistLimitersForTests } from "@/lib/waitlist-limiters";
import { initialWaitlistState, validateWaitlist } from "@/lib/waitlist";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const valid = { firstName: "Sam", email: "sam@example.test", consent: "on" };

beforeEach(() => {
  vi.clearAllMocks();
  resetWaitlistLimitersForTests();
});

describe("wachtlijst: validatie", () => {
  it("vraagt een geldig e-mailadres en een aangevinkt toestemmingsvakje", () => {
    expect(validateWaitlist({ firstName: "", email: "", consent: false })).toEqual({ email: "required", consent: "consent" });
    expect(validateWaitlist({ firstName: "", email: "geen-adres", consent: true })).toEqual({ email: "invalidEmail" });
    expect(validateWaitlist({ firstName: "", email: "a@b.nl", consent: true })).toEqual({});
  });

  it("heeft voor elke foutcode een tekst in beide talen", () => {
    for (const dictionary of [nl, en]) {
      for (const code of ["required", "invalidEmail", "tooLong", "consent", "rateLimited", "sendFailed"] as const) {
        expect(dictionary.waitlist.errors[code]).toBeTruthy();
      }
    }
  });
});

describe("wachtlijst: server action", () => {
  it("meldt aan, zet door naar de Lead Desk met toestemming en bevestigt aan de aanmelder", async () => {
    const result = await joinWaitlist("nl", "app", initialWaitlistState, form(valid));
    expect(result).toEqual({ status: "success", confirmed: true });
    expect(sendWaitlistInternalMail).toHaveBeenCalledWith(expect.objectContaining({ topic: "app", email: "sam@example.test", firstName: "Sam", locale: "nl" }));
    expect(forwardSubmissionToLeadDesk).toHaveBeenCalledWith(
      expect.objectContaining({ brand: "health", routeHint: "wachtlijst_strength_tracker", lawfulBasis: "toestemming", marketingOptIn: true }),
    );
    expect(sendWaitlistConfirmation).toHaveBeenCalledTimes(1);
  });

  it("houdt de twee lijsten in de Lead Desk uit elkaar", async () => {
    await joinWaitlist("en", "2028", initialWaitlistState, form(valid));
    expect(forwardSubmissionToLeadDesk).toHaveBeenCalledWith(expect.objectContaining({ routeHint: "wachtlijst_2028" }));
  });

  it("verstuurt niets zonder toestemming en geeft de ingevulde waarden terug", async () => {
    const result = await joinWaitlist("nl", "app", initialWaitlistState, form({ firstName: "Sam", email: "sam@example.test" }));
    expect(result).toMatchObject({ status: "error", errors: { consent: "consent" }, values: { email: "sam@example.test" } });
    expect(sendWaitlistInternalMail).not.toHaveBeenCalled();
  });

  it("negeert een gevulde honeypot en een onbekende lijst zonder iets te versturen", async () => {
    expect(await joinWaitlist("nl", "app", initialWaitlistState, form({ ...valid, website: "spam" }))).toEqual({ status: "idle" });
    expect(await joinWaitlist("nl", "nieuwsbrief", initialWaitlistState, form(valid))).toEqual({ status: "idle" });
    expect(sendWaitlistInternalMail).not.toHaveBeenCalled();
  });

  it("is eerlijk als de aanmelding niet kon worden afgeleverd (fail-closed)", async () => {
    sendWaitlistInternalMail.mockRejectedValueOnce(new Error("niet geconfigureerd"));
    const result = await joinWaitlist("nl", "app", initialWaitlistState, form(valid));
    expect(result).toMatchObject({ status: "error", formError: "sendFailed" });
    expect(forwardSubmissionToLeadDesk).not.toHaveBeenCalled();
    expect(sendWaitlistConfirmation).not.toHaveBeenCalled();
  });

  it("remt herhaalde aanmeldingen met hetzelfde adres", async () => {
    for (let i = 0; i < 3; i++) await joinWaitlist("nl", "app", initialWaitlistState, form(valid));
    const result = await joinWaitlist("nl", "app", initialWaitlistState, form(valid));
    expect(result).toMatchObject({ status: "error", formError: "rateLimited" });
    expect(sendWaitlistInternalMail).toHaveBeenCalledTimes(3);
  });
});
