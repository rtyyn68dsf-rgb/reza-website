import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "@/lib/seo";

/** Redesign 14-10-2026: pagina's gebruiken hun eigen `meta.title`; het merk komt er nooit twee keer in. */
describe("buildPageMetadata", () => {
  const siteName = "REZA Health & Performance";

  it("zet een titel mét merk absoluut en geeft de deelkaart de titel zonder merk", () => {
    const meta = buildPageMetadata({ locale: "nl", path: "/contact", title: `Plan uw gratis proefles | ${siteName}`, description: "d", siteName });
    expect(meta.title).toEqual({ absolute: `Plan uw gratis proefles | ${siteName}` });
    expect(meta.openGraph.title).toBe("Plan uw gratis proefles");
    expect(meta.openGraph.siteName).toBe(siteName);
  });

  it("laat een titel zonder merk over aan het layout-template, met canonical en hreflang", () => {
    const meta = buildPageMetadata({ locale: "en", path: "/blog", title: "Articles on training", description: "d", siteName });
    expect(meta.title).toBe("Articles on training");
    expect(meta.openGraph.title).toBe("Articles on training");
    expect(meta.alternates.canonical).toBe("https://rezahealthandperformance.nl/en/blog");
  });
});
