import { afterEach, describe, expect, it } from "vitest";
import { loadAnalytics, meaningfulActionEvent } from "../AnalyticsConsent";
import { partnerUrl, yinYangHealthUrl } from "@/data/partners";

describe("loadAnalytics", () => {
  afterEach(() => {
    delete window.dataLayer;
    delete window.gtag;
    document.head.querySelectorAll("script[data-reza-ga]").forEach((s) => s.remove());
  });

  it("zet gtag-commando's als arguments-object in de dataLayer (geen array)", () => {
    loadAnalytics("G-TEST123");
    const [js, config] = window.dataLayer as unknown[];
    expect(Object.prototype.toString.call(js)).toBe("[object Arguments]");
    expect(Object.prototype.toString.call(config)).toBe("[object Arguments]");
    expect(Array.isArray(config)).toBe(false);
    expect((config as IArguments)[0]).toBe("config");
    expect((config as IArguments)[1]).toBe("G-TEST123");
  });

  it("laadt het script één keer", () => {
    loadAnalytics("G-TEST123");
    loadAnalytics("G-TEST123");
    expect(document.head.querySelectorAll('script[data-reza-ga="G-TEST123"]')).toHaveLength(1);
    expect(window.dataLayer).toHaveLength(2);
  });
});

describe("meaningfulActionEvent", () => {
  it("classificeert zowel het tijdelijke als het definitieve profieldomein", () => {
    expect(meaningfulActionEvent("https://reza-health-leadgenerator.vercel.app/?utm_content=hero")).toBe("performance_profile_start");
    expect(meaningfulActionEvent("https://profiel.rezahealthandperformance.nl/?utm_content=footer")).toBe("performance_profile_start");
  });

  it("gebruikt de campagnemarkering als de host verandert", () => {
    expect(meaningfulActionEvent("https://example.test/?utm_campaign=performance_profile")).toBe("performance_profile_start");
  });

  it("herkent doorverwijzingen naar de groepslessen", () => {
    expect(meaningfulActionEvent(partnerUrl("openAirBaarn", "test"))).toBe("group_class_referral");
    expect(meaningfulActionEvent(partnerUrl("openAirAmersfoort", "test"))).toBe("group_class_referral");
  });

  it("herkent doorverwijzingen naar de personal training van Yin Yang Health", () => {
    const url = yinYangHealthUrl("personal_training");
    expect(url).toBe("https://yinyanghealth.nl/gratis-proeftraject?utm_source=rezahealthandperformance&utm_medium=referral&utm_campaign=personal-training&utm_content=personal_training");
    expect(meaningfulActionEvent(url)).toBe("personal_training_referral");
  });

  it("behoudt contactattributie en negeert overige links", () => {
    expect(meaningfulActionEvent("/nl/contact")).toBe("contact_start");
    expect(meaningfulActionEvent("/nl/onderzoek")).toBeNull();
  });
});
