import { describe, expect, it } from "vitest";
import {
  PERFORMANCE_PROFILE,
  PERFORMANCE_PROFILE_INSTAGRAM_BIO_URL,
  performanceProfileUrl,
} from "./performance-profile";

describe("performance-profile", () => {
  it("bouwt de afgesproken websitelink per plaatsing", () => {
    expect(performanceProfileUrl("for_whom_card")).toBe(
      "https://profiel.rezahealthandperformance.nl/?utm_source=rezahealthandperformance&utm_medium=website&utm_campaign=performance_profile&utm_content=for_whom_card",
    );
  });

  it("levert de definitieve Instagram-biolink", () => {
    expect(PERFORMANCE_PROFILE_INSTAGRAM_BIO_URL).toBe(
      "https://profiel.rezahealthandperformance.nl/?utm_source=instagram&utm_medium=organic&utm_campaign=performance_profile&utm_content=bio",
    );
  });

  it("gebruikt de definitieve naam, knoptekst en u-vorm", () => {
    expect(PERFORMANCE_PROFILE.cta).toBe("Maak mijn Performance Profile");
    expect(PERFORMANCE_PROFILE.support).toBe("Ontdek in 4 minuten welke factor uw vooruitgang nu begrenst.");
  });
});
