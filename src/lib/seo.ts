import type { Locale } from "@/i18n/config";
import { defaultLocale, locales } from "@/i18n/config";
import { company } from "@/data/company";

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
export const BASE_URL = "https://rezahealthandperformance.nl";

/** Vaste knooppunten in de JSON-LD: één organisatie, één website, één oprichter, overal met hetzelfde `@id`. */
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const FOUNDER_ID = `${BASE_URL}/#roberto-djalo`;
export const FOUNDER_NAME = "Roberto Djaló";

/**
 * hreflang per taal plus `x-default` (13-12-2026): wie geen van beide talen
 * als voorkeur heeft, krijgt de Nederlandse pagina, de standaardtaal.
 */
export function buildHreflang(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${path}`])),
    "x-default": `${BASE_URL}/${defaultLocale}${path}`,
  };
}

export function buildAlternates(locale: Locale, path: string) {
  return {
    canonical: `${BASE_URL}/${locale}${path}`,
    languages: buildHreflang(path),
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
  /** Het onderwerp zoals het in de bibliotheek staat (de oorspronkelijke titel). */
  topic: string;
  /** De titel in gewone taal, als die er is; anders wordt `topic` de kop. */
  plainTitle?: string;
  description: string;
  dateModified?: string;
  citationUrl: string;
  citationName: string;
  /** Naam van de bibliotheek in de taal van de pagina (woordenboek: `onderzoeken.eyebrow`). */
  libraryName: string;
}) {
  const url = `${BASE_URL}/${params.locale}/onderzoeken/${params.slug}`;
  const headline = params.plainTitle?.trim() || params.topic;
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline,
    // Alleen als de kop in gewone taal afwijkt van het onderwerp; anders stond dezelfde zin er twee keer.
    alternativeHeadline: headline === params.topic ? undefined : params.topic,
    description: params.description,
    url,
    mainEntityOfPage: url,
    inLanguage: params.locale,
    dateModified: params.dateModified,
    isPartOf: {
      "@type": "CollectionPage",
      name: params.libraryName,
      url: `${BASE_URL}/${params.locale}/onderzoeken`,
    },
    publisher: { "@id": ORGANIZATION_ID },
    citation: {
      "@type": "CreativeWork",
      name: params.citationName,
      url: params.citationUrl,
    },
  };
}

/**
 * JSON-LD BreadcrumbList. Elk item krijgt zijn echte pad; het laatste item is
 * de pagina zelf en moet dus gelijk zijn aan haar canonical. (Tot 13-12-2026
 * bestond er een wrapper `buildBreadcrumb` die een item zonder adres naar de
 * homepage liet wijzen: op elke pagina was het laatste kruimel dus de home.)
 */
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
 * Site-brede Organization JSON-LD. Uitgebreid op 13-12-2026: een vast `@id`
 * waar de andere blokken naar verwijzen, het logo, het e-mailadres uit het
 * woordenboek, en adres en KvK-nummer uit `src/data/company.ts`. Bewust geen
 * telefoonnummer, openingstijden, prijsklasse of sociale profielen: die
 * staan nergens vast.
 */
export function buildOrganizationJsonLd({ email }: { email: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: company.name,
    url: BASE_URL,
    logo: `${BASE_URL}/brand/reza-logo-hero.png`,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postcode,
      addressLocality: company.city,
      addressCountry: "NL",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "KvK",
      value: company.kvk,
    },
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER_NAME,
    },
  };
}

/** WebSite-JSON-LD voor de homepage (13-12-2026; vervangt de kruimel met één item die nergens heen wees). */
export function buildWebSiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: company.name,
    alternateName: "REZA",
    url: `${BASE_URL}/${locale}`,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** De oprichter als Person, met hetzelfde `@id` als in de Organization- en Article-blokken. */
export function buildFounderJsonLd(locale: Locale, jobTitle?: string) {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER_NAME,
    url: `${BASE_URL}/${locale}/over-reza`,
    ...(jobTitle ? { jobTitle } : {}),
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

/** AboutPage voor Over REZA: de pagina gaat over de oprichter. */
export function buildAboutPageJsonLd(params: { locale: Locale; name: string; description: string; jobTitle?: string }) {
  const url = `${BASE_URL}/${params.locale}/over-reza`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url,
    name: params.name,
    description: params.description,
    inLanguage: params.locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: buildFounderJsonLd(params.locale, params.jobTitle),
  };
}

/** ContactPage: de pagina gaat over de organisatie zelf. */
export function buildContactPageJsonLd(params: { locale: Locale; name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${BASE_URL}/${params.locale}/contact`,
    name: params.name,
    description: params.description,
    inLanguage: params.locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
  };
}

/** CollectionPage voor de bibliotheek en het dossier. `hasPart` alleen waar de onderdelen vaststaan. */
export function buildCollectionPageJsonLd(params: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  dateModified?: string;
  hasPart?: { type: string; name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${BASE_URL}/${params.locale}${params.path}`,
    name: params.name,
    description: params.description,
    inLanguage: params.locale,
    dateModified: params.dateModified,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    hasPart: params.hasPart?.map((part) => ({
      "@type": part.type,
      name: part.name,
      url: `${BASE_URL}/${params.locale}${part.path}`,
    })),
  };
}

export function buildBlogArticleJsonLd(params: {
  locale: Locale;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorRole: string;
  image?: string;
  /** Slugs van de studies uit de bibliotheek waar het artikel op steunt (`post.evidenceSlugs`). */
  evidenceSlugs?: readonly string[];
}) {
  const url = `${BASE_URL}/${params.locale}/blog/${params.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    url,
    mainEntityOfPage: url,
    inLanguage: params.locale,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER_NAME,
      jobTitle: params.authorRole,
      url: `${BASE_URL}/${params.locale}/over-reza`,
    },
    publisher: { "@id": ORGANIZATION_ID },
    image: params.image ? new URL(params.image, BASE_URL).toString() : undefined,
    citation: params.evidenceSlugs?.length
      ? params.evidenceSlugs.map((evidenceSlug) => `${BASE_URL}/${params.locale}/onderzoeken/${evidenceSlug}`)
      : undefined,
  };
}

/**
 * Deelkaart (Open Graph + Twitter/X) per pagina.
 *
 * Stond er niet: de layout zette alleen `openGraph.type/locale/siteName`,
 * zonder `images`, `title`, `description` of `url`, en er was helemaal
 * geen twitter-blok. Een gedeelde link — in WhatsApp, LinkedIn, iMessage
 * — toonde daardoor een kale tekstregel zonder beeld. Voor een merk dat
 * op vertrouwen en uitstraling verkoopt is dat het eerste wat iemand
 * ziet, nog vóór de site zelf.
 *
 * De afbeeldingen staan per taal in /public/og en zijn opgebouwd uit het
 * merklogo en de merklettertypes (1200x630, de maat die alle platforms
 * verwachten).
 */
export function buildSocialCard({
  locale,
  path,
  title,
  description,
  siteName,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
}) {
  const url = `${BASE_URL}/${locale}${path}`;
  const image = {
    url: `${BASE_URL}/og/reza-og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: siteName,
  };

  return {
    openGraph: {
      type: "website" as const,
      locale: locale === "nl" ? "nl_NL" : "en_US",
      siteName,
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image.url],
    },
  };
}

/** Kort een tekst in op de laatste woordgrens vóór `max` tekens. */
export function truncateForMeta(value: string, max = 155): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:]$/, "")}\u2026`;
}

/** De korte merkvorm aan het eind van een titel; telt net als de volledige naam als "merk staat er al". */
const SHORT_BRAND_SUFFIX = " | REZA";

/** Titel zonder merk-achtervoegsel, voor og:title en twitter:title. */
export function stripBrandSuffix(title: string, siteName: string): string {
  for (const suffix of [` | ${siteName}`, SHORT_BRAND_SUFFIX]) {
    if (title.endsWith(suffix)) return title.slice(0, -suffix.length);
  }
  return title;
}

/**
 * Volledige paginametadata in één aanroep (redesign 14-10-2026). De
 * woordenboeken hebben per pagina een eigen `meta.title`/`meta.description`,
 * maar die werden tot nu toe niet gebruikt: pagina's toonden het menulabel als
 * titel. Bevat de titel het merk al, dan wordt hij `absolute` gezet zodat het
 * layout-template het merk niet nog eens toevoegt. Dat geldt ook voor de korte
 * vorm " | REZA" (13-12-2026): die leverde "… | REZA | REZA Health &
 * Performance" op. De deelkaart (og/twitter) krijgt de titel altijd zonder
 * " | merk": het merk staat al in `og:site_name`.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  siteName,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
}) {
  const socialTitle = stripBrandSuffix(title, siteName);
  return {
    title: title.includes(siteName) || title.endsWith(SHORT_BRAND_SUFFIX) ? { absolute: title } : title,
    description,
    alternates: buildAlternates(locale, path),
    ...buildSocialCard({ locale, path, title: socialTitle, description, siteName }),
  };
}
