import "server-only";
import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { nl } from "./dictionaries/nl";

const dictionaries = { nl, en };

/** Server-only — de content is statisch per taal, geen client-bundel-gewicht nodig. */
export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
