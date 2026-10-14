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
 * Compatibele wrapper voor de oude `{ name, url }[]`-signatuur.
 *
 * Fix 21-08-2026: de locale stond hier vast op "nl" én de al volledige
 * paden werden opnieuw van een localeprefix voorzien. Op een Engelse
 * pagina leverde dat breadcrumb-URL's als
 * `https://…/nl/en/onderzoeken` op — bestaande adressen die naar de
 * verkeerde taal wezen. De locale wordt nu uit het eerste pad gehaald en
 * dat pad wordt van zijn prefix ontdaan voordat het opnieuw wordt
 * samengesteld.
 */
export function buildBreadcrumb(items: { name: string; url?: string }[]): ReturnType<typeof buildBreadcrumbJsonLd> {
  let locale: Locale = "nl";
  const converted = items.map((item) => {
    if (!item.url) return { name: item.name, path: "" };
    const pathname = new URL(item.url, BASE_URL).pathname.replace(/\/$/, "");
    const [, maybeLocale, ...rest] = pathname.split("/");
    if ((locales as readonly string[]).includes(maybeLocale)) {
      locale = maybeLocale as Locale;
      return { name: item.name, path: rest.length ? `/${rest.join("/")}` : "" };
    }
    return { name: item.name, path: pathname };
  });
  return buildBreadcrumbJsonLd(locale, converted);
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

export function buildBlogArticleJsonLd(params: {
  locale: Locale;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  authorRole: string;
  image?: string;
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
      name: params.authorName,
      jobTitle: params.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: "REZA Health & Performance",
      url: BASE_URL,
    },
    image: params.image ? new URL(params.image, BASE_URL).toString() : undefined,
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

/**
 * Volledige paginametadata in één aanroep (redesign 14-10-2026). De
 * woordenboeken hebben per pagina een eigen `meta.title`/`meta.description`,
 * maar die werden tot nu toe niet gebruikt: pagina's toonden het menulabel als
 * titel. Bevat de titel het merk al, dan wordt hij `absolute` gezet zodat het
 * layout-template het merk niet nog eens toevoegt. De deelkaart (og/twitter)
 * krijgt de titel altijd zonder " | merk": het merk staat al in `og:site_name`.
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
  const brandSuffix = ` | ${siteName}`;
  const socialTitle = title.endsWith(brandSuffix) ? title.slice(0, -brandSuffix.length) : title;
  return {
    title: title.includes(siteName) ? { absolute: title } : title,
    description,
    alternates: buildAlternates(locale, path),
    ...buildSocialCard({ locale, path, title: socialTitle, description, siteName }),
  };
}
