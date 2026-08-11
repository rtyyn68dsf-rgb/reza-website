/**
 * NL/EN worden gelijktijdig gelanceerd (Roberto's besluit, 11 augustus
 * 2026 — hij opereert ook in Amsterdam met expats). NL blijft de
 * standaardtaal voor bezoekers zonder duidelijke taalvoorkeur.
 */
export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
