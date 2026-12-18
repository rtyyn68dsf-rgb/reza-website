import { cleanup, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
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
    expect(PERFORMANCE_PROFILE.support).toBe("Ontdek in zes minuten waar uw route naar een sterker lichaam begint.");
  });

  afterEach(() => cleanup());

  it("slotblok onder een onderzoek: eigen kop, koppelzin en link per onderzoek (18-12-2026)", () => {
    render(
      createElement(PerformanceProfileCard, {
        placement: "onderzoek_creatine-test",
        title: "Wat betekent dit voor u?",
        lead: "Dit onderzoek zegt iets over groepen mensen.",
      }),
    );
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Wat betekent dit voor u?");
    expect(screen.getByText("Dit onderzoek zegt iets over groepen mensen.")).toBeTruthy();
    const link = screen.getByRole("link", { name: PERFORMANCE_PROFILE.cta }) as HTMLAnchorElement;
    expect(new URL(link.href).searchParams.get("utm_content")).toBe("onderzoek_creatine-test");
  });

  it("beschrijft het profiel van 18-12-2026: zes minuten, Yin Yang-methode, gezondheid blijft op het apparaat", () => {
    const { container } = render(createElement(PerformanceProfileCard, { placement: "test" }));
    const text = container.textContent ?? "";
    expect(text).toContain("ongeveer 6 minuten");
    expect(text).toContain("methode van Yin Yang Health");
    expect(text).toContain("verlaten uw apparaat niet");
    expect(text).not.toMatch(/4 minuten/);
  });
});
