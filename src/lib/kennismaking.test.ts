import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendKennismakingInternalMail, sendKennismakingConfirmation, forwardSubmissionToLeadDesk } = vi.hoisted(() => ({
  sendKennismakingInternalMail: vi.fn(async () => undefined),
  sendKennismakingConfirmation: vi.fn(async () => true),
  forwardSubmissionToLeadDesk: vi.fn(async () => "forwarded"),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-forwarded-for": "192.0.2.1" })),
}));
vi.mock("@/lib/kennismaking-mailer", () => ({ sendKennismakingInternalMail, sendKennismakingConfirmation }));
vi.mock("@/lib/lead-generator/lead-desk-forward", () => ({
  formSubmissionSessionId: vi.fn(() => "form_123"),
  forwardSubmissionToLeadDesk,
}));

import { requestKennismaking } from "@/lib/kennismaking-action";
import { resetKennismakingLimitersForTests } from "@/lib/kennismaking-limiters";
import { emptyKennismakingValues, initialKennismakingState, validateKennismaking } from "@/lib/kennismaking";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const valid = { name: "Sam de Vries", email: "sam@example.test", contactVoorkeur: "email", message: "Ik wil sterker worden." };

beforeEach(() => {
  vi.clearAllMocks();
  resetKennismakingLimitersForTests();
});

describe("kennismaking: validatie", () => {
  it("vraagt alleen naam en e-mailadres, en een telefoonnummer zodra iemand gebeld of geappt wil worden", () => {
    expect(validateKennismaking(emptyKennismakingValues)).toEqual({ name: "required", email: "required" });
    const basis = { ...emptyKennismakingValues, name: "Sam", email: "sam@example.test" };
    expect(validateKennismaking(basis)).toEqual({});
    expect(validateKennismaking({ ...basis, contactVoorkeur: "whatsapp" })).toEqual({ phone: "phoneRequired" });
    expect(validateKennismaking({ ...basis, contactVoorkeur: "telefoon", phone: "06 12345678" })).toEqual({});
    expect(validateKennismaking({ ...basis, phone: "bel me" })).toEqual({ phone: "invalidPhone" });
  });

  it("heeft voor elke foutcode een tekst in beide talen", () => {
    for (const dictionary of [nl, en]) {
      for (const code of ["required", "invalidEmail", "invalidPhone", "phoneRequired", "tooLong", "rateLimited", "sendFailed"] as const) {
        expect(dictionary.personalTraining.form.errors[code]).toBeTruthy();
      }
    }
  });
});

describe("kennismaking: server action", () => {
  it("levert af, zet alleen contactgegevens door naar de Lead Desk en bevestigt", async () => {
    const result = await requestKennismaking("nl", initialKennismakingState, form({ ...valid, phone: "0612345678", formule: "1-op-2" }));
    expect(result).toEqual({ status: "success", confirmed: true });
    expect(sendKennismakingInternalMail).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Sam de Vries", formule: "1-op-2", message: "Ik wil sterker worden.", locale: "nl" }),
    );
    expect(forwardSubmissionToLeadDesk).toHaveBeenCalledWith(
      expect.objectContaining({ brand: "health", routeHint: "kennismaking_personal_training", lawfulBasis: "precontractueel", phone: "0612345678", marketingOptIn: false }),
    );
    // Het vrije bericht gaat nooit naar de Lead Desk (privacyverklaring, "Het contactformulier").
    expect(JSON.stringify(forwardSubmissionToLeadDesk.mock.calls)).not.toContain("sterker worden");
    expect(sendKennismakingConfirmation).toHaveBeenCalledTimes(1);
  });

  it("verstuurt niets bij fouten en geeft de ingevulde waarden terug", async () => {
    const result = await requestKennismaking("nl", initialKennismakingState, form({ ...valid, contactVoorkeur: "telefoon" }));
    expect(result).toMatchObject({ status: "error", errors: { phone: "phoneRequired" }, values: { email: "sam@example.test", contactVoorkeur: "telefoon" } });
    expect(sendKennismakingInternalMail).not.toHaveBeenCalled();
  });

  it("negeert een gevulde honeypot zonder iets te versturen", async () => {
    expect(await requestKennismaking("nl", initialKennismakingState, form({ ...valid, website: "spam" }))).toEqual({ status: "idle" });
    expect(sendKennismakingInternalMail).not.toHaveBeenCalled();
  });

  it("is eerlijk als de aanvraag niet kon worden afgeleverd (fail-closed)", async () => {
    sendKennismakingInternalMail.mockRejectedValueOnce(new Error("niet geconfigureerd"));
    const result = await requestKennismaking("en", initialKennismakingState, form(valid));
    expect(result).toMatchObject({ status: "error", formError: "sendFailed" });
    expect(forwardSubmissionToLeadDesk).not.toHaveBeenCalled();
    expect(sendKennismakingConfirmation).not.toHaveBeenCalled();
  });

  it("remt herhaalde aanvragen met hetzelfde adres", async () => {
    for (let i = 0; i < 3; i++) await requestKennismaking("nl", initialKennismakingState, form(valid));
    const result = await requestKennismaking("nl", initialKennismakingState, form(valid));
    expect(result).toMatchObject({ status: "error", formError: "rateLimited" });
    expect(sendKennismakingInternalMail).toHaveBeenCalledTimes(3);
  });
});
