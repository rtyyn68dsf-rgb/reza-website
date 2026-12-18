import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { OPEN_AIR_INFO_PATH, openAirLessen, partnerPageUrl, partners, partnerUrl } from "./partners";

describe("doorverwijzingen (koerswijziging 11-11-2026)", () => {
  it("bevat de door Roberto aangeleverde adressen", () => {
    expect(partners.openAirBaarn.url).toBe("https://openairbaarn.nl");
    expect(partners.openAirAmersfoort.url).toBe("https://openairamersfoort.nl");
    expect(Object.keys(partners)).toEqual(["openAirBaarn", "openAirAmersfoort"]);
  });

  it("voegt alleen bron, medium, campagne en plaatsing toe, nooit persoonsgegevens", () => {
    const url = new URL(partnerUrl("openAirBaarn", "groepslessen"));
    expect(url.origin).toBe("https://openairbaarn.nl");
    expect([...url.searchParams.keys()].sort()).toEqual(["utm_campaign", "utm_content", "utm_medium", "utm_source"]);
    expect(url.searchParams.get("utm_campaign")).toBe("groepslessen");
  });

  it("bevat de vijf lespagina's en de infopagina van Open Air Baarn (18-12-2026)", () => {
    expect(openAirLessen.map((les) => les.path)).toEqual([
      "/outdoor-trainingen-in-baarn/functional-strength-in-baarn/",
      "/outdoor-trainingen-in-baarn/krachttraining-in-baarn/",
      "/outdoor-trainingen-in-baarn/h-i-i-t-in-baarn/",
      "/outdoor-trainingen-in-baarn/urban-challenges-in-baarn/",
      "/outdoor-trainingen-in-baarn/bootcamp-women-only-in-baarn/",
    ]);
    expect(OPEN_AIR_INFO_PATH).toBe("/over-open-air/");
  });

  it("linkt naar een lespagina met dezelfde UTM als de proefles", () => {
    const url = new URL(partnerPageUrl("openAirBaarn", openAirLessen[2].path, "groepslessen_les_hiit"));
    expect(url.origin + url.pathname).toBe("https://openairbaarn.nl/outdoor-trainingen-in-baarn/h-i-i-t-in-baarn/");
    expect([...url.searchParams.keys()].sort()).toEqual(["utm_campaign", "utm_content", "utm_medium", "utm_source"]);
    expect(url.searchParams.get("utm_campaign")).toBe("groepslessen");
    expect(url.searchParams.get("utm_content")).toBe("groepslessen_les_hiit");
  });

  it("verwijst de vervallen dienstpagina's permanent door", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const target = (path: string) => redirects.find((r) => r.source === `/:locale(nl|en)/${path}`);
    expect(target("begeleiding")).toMatchObject({ destination: "/:locale/personal-training", permanent: false });
    expect(target("werkwijze")).toMatchObject({ destination: "/:locale/groepslessen", permanent: true });
    expect(target("maaltijdbriefing")).toMatchObject({ destination: "/:locale", permanent: true });
    expect(target("strength-log")).toMatchObject({ destination: "/:locale", permanent: true });
    expect(target("strength-tracker")).toMatchObject({ destination: "/:locale", permanent: true });
  });
});
