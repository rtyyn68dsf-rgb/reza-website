import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { partners, partnerUrl } from "./partners";

describe("doorverwijzingen (koerswijziging 11-11-2026)", () => {
  it("bevat de door Roberto aangeleverde adressen", () => {
    expect(partners.openAirBaarn.url).toBe("https://openairbaarn.nl");
    expect(partners.openAirAmersfoort.url).toBe("https://openairamersfoort.nl");
    expect(partners.rezaFit.url).toBe("https://rezafit.nl");
  });

  it("voegt alleen bron, medium, campagne en plaatsing toe, nooit persoonsgegevens", () => {
    const url = new URL(partnerUrl("openAirBaarn", "groepslessen"));
    expect(url.origin).toBe("https://openairbaarn.nl");
    expect([...url.searchParams.keys()].sort()).toEqual(["utm_campaign", "utm_content", "utm_medium", "utm_source"]);
    expect(url.searchParams.get("utm_campaign")).toBe("groepslessen");
    expect(new URL(partnerUrl("rezaFit", "contact")).searchParams.get("utm_campaign")).toBe("persoonlijke_begeleiding");
  });

  it("verwijst de vervallen dienstpagina's permanent door", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const target = (path: string) => redirects.find((r) => r.source === `/:locale(nl|en)/${path}`);
    expect(target("begeleiding")).toMatchObject({ destination: "/:locale/groepslessen", permanent: true });
    expect(target("werkwijze")).toMatchObject({ destination: "/:locale/groepslessen", permanent: true });
    expect(target("maaltijdbriefing")).toMatchObject({ destination: "/:locale", permanent: true });
    expect(target("strength-log")).toMatchObject({ destination: "/:locale/strength-tracker", permanent: true });
  });
});
