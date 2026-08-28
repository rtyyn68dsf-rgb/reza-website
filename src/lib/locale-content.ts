/**
 * Intelligence Foundation Sprint 1, Fase 3 — Storytelling Foundation.
 *
 * Generieke "locale-ready" content-bouwsteen: elk stuk content dat per taal
 * moet bestaan (niet alleen verhalende content — herbruikbaar voor elk
 * toekomstig content-type) wordt getypeerd als `LocaleContent<T>` i.p.v. als
 * losse nl/en-velden, en `hasAllLocales()` controleert er pure op dat geen
 * enkele taal ontbreekt vóórdat iets gepubliceerd wordt.
 *
 * Bouwt bewust op de bestaande `locales`/`Locale` uit `@/i18n/config` i.p.v.
 * "nl"/"en" hier opnieuw hard te coderen — als er ooit een derde taal
 * bijkomt, hoeft dit bestand niet aangepast te worden.
 *
 * Nog NIET (buiten scope van deze ronde): nieuwe designs, pagina-redesign,
 * component-uitbreiding, of daadwerkelijke content in deze structuur. Dit
 * is alleen het type- en validatiefundament.
 */

import { locales, type Locale } from "@/i18n/config";

/** Eén stuk content, verplicht aanwezig voor elke ondersteunde taal. */
export type LocaleContent<T> = Record<Locale, T>;

/** Kortere alias voor het overgrote deel van de content: platte tekst. */
export type LocaleText = LocaleContent<string>;

export type LocaleContentIssue = {
  code: "missingLocale" | "emptyLocale";
  locale: Locale;
};

/**
 * Valideert dat `content` een niet-lege waarde heeft voor elke taal in
 * `locales`. Pure functie, raist nooit — geeft een lijst issues terug
 * (leeg = geldig), zodat de aanroeper zelf beslist hoe een gat behandeld
 * wordt (net als `validateContactForm` in dit project: foutcodes, geen
 * kant-en-klare tekst, zodat vertaling in de UI-laag blijft).
 *
 * `isEmpty` is optioneel injecteerbaar voor content die geen string is
 * (bv. een array van StoryBeat's) — standaard wordt alleen op
 * `undefined`/`null` gecontroleerd; lege strings worden door de
 * standaardimplementatie ook als leeg beschouwd.
 */
export function validateLocaleContent<T>(
  content: Partial<LocaleContent<T>>,
  isEmpty: (value: T) => boolean = (value) => value === "" || value === null || value === undefined,
): LocaleContentIssue[] {
  const issues: LocaleContentIssue[] = [];
  for (const locale of locales) {
    const value = content[locale];
    if (value === undefined) {
      issues.push({ code: "missingLocale", locale });
    } else if (isEmpty(value)) {
      issues.push({ code: "emptyLocale", locale });
    }
  }
  return issues;
}

/** Gemakslezer: is deze content compleet voor alle ondersteunde talen? */
export function hasAllLocales<T>(
  content: Partial<LocaleContent<T>>,
  isEmpty?: (value: T) => boolean,
): content is LocaleContent<T> {
  return validateLocaleContent(content, isEmpty).length === 0;
}
