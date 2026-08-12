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
