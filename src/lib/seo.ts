import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import type { Study } from "@/data/studies";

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

/* ------------------------------------------------------------------ *
 * Structured Data (JSON-LD) helpers
 *
 * Implementatie volgens het TASK-HEALTH-004 architectuur:
 * - Organization schema (site-breed via layout.tsx)
 * - ScholarlyArticle schema (per studie-detailpagina)
 * - BreadcrumbList schema (per pagina)
 *
 * Geen externe dependency — native Next.js App Router via
 * generateMetadata → `other: { 'application/ld+json': ... }`.
 * ------------------------------------------------------------------ */

/**
 * Site-brede Organization schema. Injecteer in `layout.tsx` via
 * generateMetadata `other`-veld.
 *
 * Placeholder-afhankelijkheid: adres, telefoon en volledige contactgegevens
 * blijven placeholders in content-pack/07 E1 totdoor de gebruiker
 * geverstrekt. Alleen beschikbare, nieiverzonnen velden worden geëmitteerd.
 * Geen fictieve gegevens.
 */
export function buildOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}#organization`,
    name: "REZA Health & Performance",
    url: BASE_URL,
    logo: `${BASE_URL}/brand/reza-logo-64.png`,
    // TODO: addressDetails → wachten op content-pack/07 E1 (vestigingsplaats, adres)
    // address: {
    //   "@type": "PostalAddress",
    //   addressLocality: "Baarn",       // placeholder in content-pack
    //   addressCountry: "NL",
    // },
    // TODO: contactDetails → wachten op content-pack/07 E1 (e-mail, telefoon)
    // contactPoint: [{
    //   "@type": "ContactPoint",
    //   email: "info@openairbaarn.nl",  // placeholder in content-pack
    //   contactType: "customer service",
    // }],
  };
}

/**
 * Helptype: één breadcrumb-item.
 */
export type BreadcrumbItem = {
  name: string;
  url?: string;
};

/**
 * BreadcrumbList schema. `items` moet begaan beginnen met "Home".
 * Elk item (behalve de laatste) krijgt een URL; de laatste heeft geen
 * `item`-property (schema.org-richtlijn: laatste item is de huidige pagina,
 * url optioneel).
 */
export function buildBreadcrumb(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

/**
 * ScholarlyArticle schema voor een individuele studie.
 * Wordt aangeroepen in `onderzoeken/[slug]/page.tsx` generateMetadata.
 *
 * Veld-toewijzing volgt schema.org ScholarlyArticle spec:
 * @see https://schema.org/ScholarlyArticle
 */
export function buildScholarlyArticle(
  study: Study,
  locale: Locale,
  localeDictionary: { home: { eyebrow: string } } | undefined,
) {
  // Authors → Person[]: split op comma, trim whitespace, filter leeg
  const authorsList = study.authors
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const authorPersons = authorsList.map((name) => ({
    "@type": "Person",
    name,
  }));

  // Identifier: DOI (altijd) + optionele PMID
  const identifiers = [
    {
      "@type": "PropertyValue",
      propertyID: "DOI",
      value: study.doi,
    },
    ...(study.pmid
      ? [
          {
            "@type": "PropertyValue",
            propertyID: "PMID",
            value: study.pmid,
          },
        ]
      : []),
  ];

  // Locale-mapping naar BCP 47
  const bcp47Map: Record<Locale, string> = {
    nl: "nl-NL",
    en: "en-US",
  };

  const canonicalUrl = `${BASE_URL}/${locale}/onderzoeken/${study.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: study.topic[locale],
    description: study.summary[locale],
    author: authorPersons,
    datePublished: `${study.year}-01-01`,
    isPartOf: {
      "@type": "Periodical",
      name: study.journal,
    },
    identifier: identifiers,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    inLanguage: bcp47Map[locale],
    articleSection: study.pillar,
    // TODO: rating A/B/C/D → geen gestandaardiseerd schema.org veld;
    // parkeren als aparte optimalisatie (TASK-HEALTH-004 punt 4)
  };
}
