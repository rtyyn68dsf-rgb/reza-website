import type { Dictionary } from "@/i18n/dictionaries/nl";

/**
 * Het deel van het woordenboek dat de header gebruikt. De header is een Client
 * Component: alles wat hij als prop krijgt, gaat als data mee in de HTML van
 * elke pagina. Met het hele woordenboek was dat ±55 kB extra per pagina.
 * (Los bestand, want een functie uit een "use client"-module kan de server niet aanroepen.)
 */
export type HeaderDictionary = {
  meta: Pick<Dictionary["meta"], "siteName">;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  footer: Pick<Dictionary["footer"], "langSwitchLabel">;
};

export function pickHeaderDictionary(dictionary: Dictionary): HeaderDictionary {
  return {
    meta: { siteName: dictionary.meta.siteName },
    nav: dictionary.nav,
    a11y: dictionary.a11y,
    footer: { langSwitchLabel: dictionary.footer.langSwitchLabel },
  };
}
