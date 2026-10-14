import localFont from "next/font/local";

/**
 * Merklettertypes, zelf gehost (geen request naar Google bij build of runtime).
 *
 * Redesign 14 oktober 2026 (zie DESIGN.md en REDESIGN_AUDIT.md §5):
 *
 * - Newsreader vervangt Playfair Display voor koppen. Playfair gaf het
 *   silhouet van mode en hotels en had mediaevale cijfers ("169" sprong op
 *   en neer); Newsreader is ontworpen voor lezen op scherm, heeft rechte
 *   cijfers. Alleen de rechte stijl en alleen de gewicht-as worden geladen
 *   (58KB): het bestand mét optische-maat-as is 130KB en woog op mobiel
 *   zichtbaar op de laadtijd (Lighthouse, 14-10-2026). Cursieve koppen
 *   bestaan in dit systeem niet.
 * - Plus Jakarta Sans blijft voor tekst en bediening (keuze van Roberto,
 *   11 augustus 2026), maar wordt niet meer in gewicht 300 gebruikt.
 *
 * Bron: @fontsource-variable 5.3.0, latin-subset. Beide fonts staan onder
 * de SIL Open Font License 1.1; de licentieteksten staan naast de
 * bestanden en moeten daar blijven staan.
 */
export const plusJakarta = localFont({
  src: "./plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "200 800",
  style: "normal",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "system-ui", "sans-serif"],
});

export const newsreader = localFont({
  src: "./newsreader-latin-wght-normal.woff2",
  variable: "--font-newsreader",
  display: "swap",
  weight: "200 800",
  style: "normal",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
