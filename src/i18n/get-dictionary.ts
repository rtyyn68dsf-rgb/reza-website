import "server-only";
import { notFound } from "next/navigation";
import { isLocale } from "./config";
import { en } from "./dictionaries/en";
import { nl } from "./dictionaries/nl";

const dictionaries = { nl, en };

/**
 * Server-only — de content is statisch per taal, geen client-bundel-gewicht nodig.
 *
 * Valideert de locale hier centraal, niet bij elke aanroeper apart: het
 * `[locale]`-routesegment is in productie een willekeurige URL-string (bv.
 * `/foo`), niet gegarandeerd "nl"/"en" zoals het `Locale`-type suggereert.
 * Vóór deze validatie crashte elke pagina die rechtstreeks `dictionary.home...`
 * las met een 500 in plaats van de bedoelde 404 (bug gevonden tijdens de
 * Quality Gate, 12 augustus 2026 — routes buiten /nl of /en, bv. /foo).
 */
export function getDictionary(locale: string) {
  if (!isLocale(locale)) notFound();
  return dictionaries[locale];
}
