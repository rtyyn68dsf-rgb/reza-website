import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BASE_URL,
  FOUNDER_ID,
  ORGANIZATION_ID,
  buildAlternates,
  buildBlogArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { resolveOgImage } from "@/lib/og-image";
import { publishedBlogPosts } from "@/data/blog";
import { company } from "@/data/company";
import { locales } from "@/i18n/config";

/** Redesign 14-10-2026: pagina's gebruiken hun eigen `meta.title`; het merk komt er nooit twee keer in. */
describe("buildPageMetadata", () => {
  const siteName = "REZA Health & Performance";

  it("zet een titel mét merk absoluut en geeft de deelkaart de titel zonder merk", () => {
    const meta = buildPageMetadata({ locale: "nl", path: "/contact", title: `Contact | ${siteName}`, description: "d", siteName });
    expect(meta.title).toEqual({ absolute: `Contact | ${siteName}` });
    expect(meta.openGraph.title).toBe("Contact");
    expect(meta.openGraph.siteName).toBe(siteName);
  });

  it("laat een titel zonder merk over aan het layout-template, met canonical en hreflang", () => {
    const meta = buildPageMetadata({ locale: "en", path: "/blog", title: "Articles on training", description: "d", siteName });
    expect(meta.title).toBe("Articles on training");
    expect(meta.openGraph.title).toBe("Articles on training");
    expect(meta.alternates.canonical).toBe("https://rezahealthandperformance.nl/en/blog");
  });

  it("behandelt de korte merkvorm \" | REZA\" als merk: absoluut, en de deelkaart zonder achtervoegsel (13-12-2026)", () => {
    const title = "Groepslessen buiten in Baarn en Amersfoort | REZA";
    const meta = buildPageMetadata({ locale: "nl", path: "/groepslessen", title, description: "d", siteName });
    // Zonder `absolute` maakte het layout-sjabloon er "… | REZA | REZA Health & Performance" van.
    expect(meta.title).toEqual({ absolute: title });
    expect(meta.openGraph.title).toBe("Groepslessen buiten in Baarn en Amersfoort");
    expect(meta.twitter.title).toBe("Groepslessen buiten in Baarn en Amersfoort");
  });

  it("geeft hreflang een x-default die naar de Nederlandse pagina wijst", () => {
    for (const locale of locales) {
      const { languages } = buildAlternates(locale, "/blog");
      expect(languages["x-default"]).toBe(`${BASE_URL}/nl/blog`);
      expect(Object.keys(languages).sort()).toEqual([...locales, "x-default"].sort());
    }
  });
});

/**
 * Vindbaarheid 13-12-2026. De oude wrapper `buildBreadcrumb` liet het laatste
 * kruimel naar de homepage wijzen; elke pagina geeft nu haar echte pad mee.
 */
describe("kruimelpad in JSON-LD", () => {
  const pages = ["over-reza", "personal-training", "groepslessen", "strength-tracker", "onderzoeken", "blog", "contact", "privacy", "cookies", "disclaimer"];

  it("eindigt op elke pagina bij de canonical van die pagina", () => {
    for (const page of pages) {
      const source = readFileSync(join(process.cwd(), "src", "app", "[locale]", page, "page.tsx"), "utf8");
      const call = source.match(/buildBreadcrumbJsonLd\(locale, \[([\s\S]*?)\]\)/);
      expect(call, page).not.toBeNull();
      const paths = Array.from(call![1].matchAll(/path: "([^"]*)"/g)).map((match) => match[1]);
      expect(paths[0], page).toBe("");
      for (const locale of locales) {
        const crumbs = buildBreadcrumbJsonLd(locale, paths.map((path, i) => ({ name: `stap ${i + 1}`, path })));
        expect(crumbs.itemListElement.at(-1)?.item, `${locale}/${page}`).toBe(buildAlternates(locale, `/${page}`).canonical);
      }
    }
  });
});

describe("deelbeeld van een blog", () => {
  it("bestaat voor elk gepubliceerd artikel in public/, zo nodig na terugval op het algemene beeld", () => {
    for (const post of publishedBlogPosts) {
      for (const locale of locales) {
        const image = resolveOgImage(post.ogImage, locale);
        expect(existsSync(join(process.cwd(), "public", image)), `${post.slug} (${locale}): ${image}`).toBe(true);
        // Het algemene beeld volgt de taal van de pagina.
        if (image.startsWith("/og/reza-og-")) expect(image).toBe(`/og/reza-og-${locale}.png`);
      }
    }
  });
});

describe("organisatie in JSON-LD", () => {
  it("is één knooppunt met vaste gegevens, waar website en artikel naar verwijzen", () => {
    const organization = buildOrganizationJsonLd({ email: "info@rezahealthandperformance.nl" });
    expect(organization["@type"]).toBe("Organization");
    expect(organization["@id"]).toBe(ORGANIZATION_ID);
    expect(organization.address).toMatchObject({ streetAddress: company.street, postalCode: company.postcode, addressLocality: company.city, addressCountry: "NL" });
    expect(organization.identifier.value).toBe(company.kvk);
    expect(organization.founder["@id"]).toBe(FOUNDER_ID);
    expect(existsSync(join(process.cwd(), "public", new URL(organization.logo).pathname))).toBe(true);
    // Staat nergens vast, dus hoort er niet in.
    for (const key of ["telephone", "openingHours", "priceRange", "sameAs"]) expect(organization).not.toHaveProperty(key);

    expect(buildWebSiteJsonLd("en")).toMatchObject({ "@type": "WebSite", url: `${BASE_URL}/en`, inLanguage: "en", publisher: { "@id": ORGANIZATION_ID } });

    const article = buildBlogArticleJsonLd({
      locale: "nl",
      slug: "voorbeeld",
      headline: "h",
      description: "d",
      datePublished: "2026-09-09",
      dateModified: "2026-09-09",
      authorRole: "Oprichter",
      evidenceSlugs: ["een-studie"],
    });
    expect(article.author).toMatchObject({ "@id": FOUNDER_ID, name: "Roberto Djaló", url: `${BASE_URL}/nl/over-reza` });
    expect(article.publisher).toEqual({ "@id": ORGANIZATION_ID });
    expect(article.citation).toEqual([`${BASE_URL}/nl/onderzoeken/een-studie`]);
  });
});
