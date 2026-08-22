import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";

/**
 * Gedeelde canonical/hreflang-opbouw voor `generateMetadata` op elke
 * pagina. Voorheen stond alleen `alternates.languages` in de layout
 * (voor de hreflang-tags); een expliciete `alternates.canonical` per URL
 * ontbrak sitebreed — zonder die tag kan een zoekmachine zelf (soms
 * verkeerd) een canonical kiezen tussen NL/EN-varianten. Next.js merget
 * `alternates` niet diep tussen layout en pagina, dus deze helper geeft
 * per pagina zowel `canonical` als `languages` mee zodat geen van beide
 * per ongeluk wegvalt (Productieklaar-audit, 12 augustus 2026).
 */
const BASE_URL = "https://rezahealthandperformance.nl";

export function buildAlternates(locale: Locale, path: string) {
  return {
    canonical: `${BASE_URL}/${locale}${path}`,
    languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${path}`])),
  };
}

/**
 * JSON-LD voor een studie-detailpagina (Fase 3.5 / Fase 5, technische
 * inventarisatie 20-08-2026: "gemiste kans bij 320 wetenschappelijke
 * pagina's"). `Organization` in `author`/`publisher` i.p.v. de
 * oorspronkelijke onderzoekers — REZA publiceert een samenvatting van
 * bestaand onderzoek, is niet de auteur van de publicatie zelf; de
 * publicatie zelf staat als `citation`.
 */
export function buildScholarlyArticleJsonLd(params: {
  locale: Locale;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  citationUrl: string;
  citationName: string;
}) {
  const url = `${BASE_URL}/${params.locale}/onderzoeken/${params.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: params.headline,
    description: params.description,
    url,
    inLanguage: params.locale,
    datePublished: `${params.datePublished}-01-01`,
    isPartOf: {
      "@type": "CollectionPage",
      name: "REZA Evidence Library",
      url: `${BASE_URL}/${params.locale}/onderzoeken`,
    },
    publisher: {
      "@type": "Organization",
      name: "REZA Health & Performance",
      url: BASE_URL,
    },
    citation: {
      "@type": "CreativeWork",
      name: params.citationName,
      url: params.citationUrl,
    },
  };
}

/** JSON-LD BreadcrumbList — begeleidt Fase 3.4 (broodkruimels op de detailpagina). */
export function buildBreadcrumbJsonLd(
  locale: Locale,
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}/${locale}${item.path}`,
    })),
  };
}

/**
 * Backward-compatible wrapper for breadcrumb generation.
 * Accepts the original `{ name: string; url?: string }[]` signature.
 * Extracts locale from the first URL or defaults to "nl".
 */
export function buildBreadcrumb(items: { name: string; url?: string }[]): ReturnType<typeof buildBreadcrumbJsonLd> {
  const defaultLocale: Locale = "nl";
  const converted = items.map((item) => ({
    name: item.name,
    path: item.url ? new URL(item.url, BASE_URL).pathname.replace(/\/$/, "") || "/" : "/",
  }));
  return buildBreadcrumbJsonLd(defaultLocale, converted);
}

/** Site-brede Organization JSON-LD (Fase 5: "JSON-LD sitebreed" nog ontbrekend). */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "REZA Health & Performance",
    url: BASE_URL,
  };
}
