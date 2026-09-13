import { describe, it, expect } from "vitest";
import { getCtaContract, CTA_EVENTS } from "./cta-contract";

describe("cta-contract", () => {
  it("NL primary action points to the contact/kennismaking route", () => {
    const contract = getCtaContract("nl");
    expect(contract.primary.href).toBe("/nl/contact");
    expect(contract.primary.label).toBe("Plan een kennismaking");
  });

  it("NL secondary action points to werkwijze", () => {
    const contract = getCtaContract("nl");
    expect(contract.secondary.href).toBe("/nl/werkwijze");
  });

  it("EN primary and secondary actions use the /en prefix", () => {
    const contract = getCtaContract("en");
    expect(contract.primary.href).toBe("/en/contact");
    expect(contract.secondary.href).toBe("/en/werkwijze");
  });

  it("both locales have a followUp, followUpShort and privacy link", () => {
    for (const locale of ["nl", "en"] as const) {
      const contract = getCtaContract(locale);
      expect(contract.followUp).toBeTruthy();
      expect(contract.followUpShort).toBeTruthy();
      expect(contract.privacyHref).toBe(`/${locale}/privacy`);
    }
  });

  it("CTA_EVENTS contains the three canonical event names, shared with Legal", () => {
    expect(CTA_EVENTS.primaryClick).toBe("cta_primary_click");
    expect(CTA_EVENTS.secondaryClick).toBe("cta_secondary_click");
    expect(CTA_EVENTS.intakeSubmit).toBe("intake_submit");
  });

  it("no primary or secondary href is a mailto: or https:// channel", () => {
    for (const locale of ["nl", "en"] as const) {
      const contract = getCtaContract(locale);
      expect(contract.primary.href.startsWith("mailto:")).toBe(false);
      expect(contract.primary.href.startsWith("https://")).toBe(false);
      expect(contract.secondary.href.startsWith("mailto:")).toBe(false);
      expect(contract.secondary.href.startsWith("https://")).toBe(false);
    }
  });
});
