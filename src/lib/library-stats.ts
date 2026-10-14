import type { Locale } from "@/i18n/config";
import { formatLongDate } from "@/lib/format-date";
import { LIBRARY_LAST_UPDATED, isNieuwInLaatsteRonde, pillarOrder, ratingOrder, studies, type Pillar, type Rating } from "@/data/studies";

/**
 * Actuele stand van de onderzoeksbibliotheek, rechtstreeks uit de data. Eén
 * bron voor de homepage, de bibliotheekpagina en het Performance Folio, zodat
 * er nergens een aantal of datum kan staan dat niet met de bibliotheek
 * overeenkomt (zo stond er "167" in een meta-omschrijving bij 169 studies).
 */
export type LibraryStats = {
  total: number;
  newCount: number;
  lastUpdated: string;
  byRating: Array<{ grade: Rating; count: number }>;
  byPillar: Array<{ pillar: Pillar; count: number }>;
};

export function getLibraryStats(locale: Locale): LibraryStats {
  return {
    total: studies.length,
    newCount: studies.filter(isNieuwInLaatsteRonde).length,
    lastUpdated: formatLongDate(LIBRARY_LAST_UPDATED, locale),
    byRating: ratingOrder.map((grade) => ({ grade, count: studies.filter((s) => s.rating === grade).length })),
    byPillar: pillarOrder.map((pillar) => ({ pillar, count: studies.filter((s) => s.pillar === pillar).length })),
  };
}

/** Vervangt `{naam}`-tokens in een woordenboektekst. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
