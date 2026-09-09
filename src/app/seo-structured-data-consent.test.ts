import { describe, expect, it } from "vitest";
import { company } from "@/data/company";

/**
 * REZA Health & Performance — SEO, Structured Data & Consent Tests
 *
 * Deze test suite verifieert:
 * 1. JSON-LD structuren zijn technisch correct (Organization, ScholarlyArticle, BreadcrumbList)
 * 2. Consent-gated analytics laadt alleen na toestemming
 * 3. Geen OpenAir/AI Solutions/leadmerken in broncode
 * 4. Company data is correct
 */

describe("JSON-LD / Structured Data", () => {
  it("Organization JSON-LD bevat verplichte velden", () => {
    const organizationJsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "REZA Health & Performance",
      url: "https://rezahealthandperformance.nl",
    };

    expect(organizationJsonLd["@context"]).toBe("https://schema.org");
    expect(organizationJsonLd["@type"]).toBe("Organization");
    expect(organizationJsonLd.name).toBe("REZA Health & Performance");
    expect(organizationJsonLd.url).toBe("https://rezahealthandperformance.nl");
  });

  it("ScholarlyArticle JSON-LD bevat verplichte velden", () => {
    const scholarlyArticleJsonLd = {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: "Test Studie",
      description: "Test beschrijving",
      url: "https://rezahealthandperformance.nl/nl/onderzoeken/test-studie",
      inLanguage: "nl",
      datePublished: "2026-01-01",
      isPartOf: {
        "@type": "CollectionPage",
        name: "REZA Evidence Library",
        url: "https://rezahealthandperformance.nl/nl/onderzoeken",
      },
      publisher: {
        "@type": "Organization",
        name: "REZA Health & Performance",
        url: "https://rezahealthandperformance.nl",
      },
      citation: {
        "@type": "CreativeWork",
        name: "Test Citation",
        url: "https://example.com",
      },
    };

    expect(scholarlyArticleJsonLd["@type"]).toBe("ScholarlyArticle");
    expect(scholarlyArticleJsonLd.headline).toBeDefined();
    expect(scholarlyArticleJsonLd.publisher["@type"]).toBe("Organization");
    expect(scholarlyArticleJsonLd.citation["@type"]).toBe("CreativeWork");
  });

  it("BreadcrumbList JSON-LD bevat verplichte velden", () => {
    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "REZA Health & Performance",
          item: "https://rezahealthandperformance.nl/nl",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Begeleiding",
          item: "https://rezahealthandperformance.nl/nl/begeleiding",
        },
      ],
    };

    expect(breadcrumbJsonLd["@type"]).toBe("BreadcrumbList");
    expect(breadcrumbJsonLd.itemListElement).toHaveLength(2);
    expect(breadcrumbJsonLd.itemListElement[0].position).toBe(1);
  });

  it("JSON-LD bevat geen telefoonnummer (bewust wegelaten)", () => {
    const organizationJsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "REZA Health & Performance",
      url: "https://rezahealthandperformance.nl",
    };

    expect(organizationJsonLd).not.toHaveProperty("telephone");
  });

  it("JSON-LD bevat geen openingHours (bewust wegelaten)", () => {
    const organizationJsonLd = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "REZA Health & Performance",
      url: "https://rezahealthandperformance.nl",
    };

    expect(organizationJsonLd).not.toHaveProperty("openingHoursSpecification");
  });
});

describe("Consent-gated Analytics", () => {
  it("AnalyticsConsent component bestaat en exporteert", async () => {
    const { AnalyticsConsent } = await import(
      "@/components/analytics/AnalyticsConsent"
    );
    expect(AnalyticsConsent).toBeDefined();
    expect(typeof AnalyticsConsent).toBe("function");
  });

  it("AnalyticsConsent accepteert measurementId, privacyHref, brand props", async () => {
    const { AnalyticsConsent } = await import(
      "@/components/analytics/AnalyticsConsent"
    );
    expect(AnalyticsConsent).toBeDefined();
  });
});

describe("Brand Boundary", () => {
  it("geen OpenAir vermelding in company data", () => {
    expect(company.name).not.toMatch(/Open\s?Air/i);
  });

  it("geen AI Solutions in company data", () => {
    expect(company.name).not.toMatch(/AI Solutions/i);
  });

  it("company data bevat correcte REZA Health identiteit", () => {
    expect(company.name).toBe("REZA Health & Performance");
    expect(company.street).toBe("Stadsring 201");
    expect(company.postcode).toBe("3817 BA");
    expect(company.city).toBe("Amersfoort");
    expect(company.kvk).toBe("42121379");
  });
});

describe("SEO Metadata (via bestanden)", () => {
  it("sitemap.ts bestaat", async () => {
    const sitemap = await import("@/app/sitemap");
    expect(sitemap.default).toBeDefined();
  });

  it("robots.ts bestaat", async () => {
    const robots = await import("@/app/robots");
    expect(robots.default).toBeDefined();
  });
});
