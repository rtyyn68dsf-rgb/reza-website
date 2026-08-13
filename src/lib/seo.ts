import type { Metadata } from "next";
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
 * Per-pagina OpenGraph-blok. Zelfde reden als `buildAlternates`: Next.js
 * merget `openGraph` niet diep tussen `[locale]/layout.tsx` (de site-brede
 * fallback: type/locale/siteName) en een pagina's eigen `generateMetadata`
 * — een pagina die zelf een `openGraph`-object teruggeeft vervangt dat van
 * de layout volledig, dus `siteName`/`locale`/`type` moeten hier opnieuw
 * mee, anders vallen ze stilzwijgend weg op elke pagina die dit gebruikt.
 * De afbeelding zelf komt niet hiervandaan: `[locale]/opengraph-image.tsx`
 * (Next.js file convention) voegt `og:image`/`twitter:image` automatisch
 * toe aan elke pagina in dat segment.
 */
export function buildOpenGraph(
  locale: Locale,
  path: string,
  { title, description, siteName }: { title: string; description: string; siteName: string },
): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    siteName,
    url: `${BASE_URL}/${locale}${path}`,
    type: "website",
    locale: locale === "nl" ? "nl_NL" : "en_US",
  };
}

/**
 * Gemakspakket rond `buildAlternates` + `buildOpenGraph` voor het
 * overgrote deel van de pagina's, die title/description toch al delen
 * tussen `<Metadata>` en OpenGraph. Pagina's met een afwijkende OG-titel/
 * -omschrijving (nu: geen) roepen `buildAlternates`/`buildOpenGraph` los
 * aan in plaats van deze helper.
 */
export function buildPageMetadata(
  locale: Locale,
  path: string,
  { title, description, siteName }: { title: string; description: string; siteName: string },
): Metadata {
  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: buildOpenGraph(locale, path, { title, description, siteName }),
  };
}
