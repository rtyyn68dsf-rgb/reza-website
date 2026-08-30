import localFont from "next/font/local";

/**
 * Merklettertypes, self-hosted.
 *
 * Waren `next/font/google`. Dat werkt, maar haalt de fontbestanden bij
 * élke productiebuild op bij fonts.googleapis.com. Gevolgen die we op
 * 21-08-2026 tegenkwamen en hiermee wegnemen:
 *
 * 1. De build breekt zodra die host onbereikbaar is (netwerkstoring,
 *    firewall, CI-runner zonder uitgaand internet). Een deploy die faalt
 *    op een fontdownload is een onnodig single point of failure.
 * 2. De bestanden konden per build minimaal verschillen, wat de
 *    reproduceerbaarheid van een build ondermijnt.
 * 3. Er ging bij iedere build een request naar Google. Runtime deed dat
 *    al niet meer (next/font bundelt de bestanden), maar buildtijd wel.
 *
 * De bestanden komen uit @fontsource-variable (versie 5.3.0), de latin-
 * subset van de variabele weight-as. Beide fonts staan onder de SIL Open
 * Font License 1.1; de licentieteksten staan naast de bestanden en
 * moeten daar blijven staan.
 *
 * Bij het vervangen van een fontbestand: neem de latin `wght-normal`
 * variant, houd `display: "swap"` aan (voorkomt onzichtbare tekst tijdens
 * het laden) en werk de versie in deze toelichting bij.
 */

/*
 * Was Inter Tight — directe klantfeedback (11 aug 2026): "het lettertype
 * is nu zo blokkerig". Plus Jakarta Sans heeft rondere, humanistische
 * lettervormen (zachtere terminals) die beter aansluiten bij "rust +
 * vertrouwen + kracht + menselijke warmte" — zonder in te leveren op
 * leesbaarheid/professionaliteit voor UI-tekst. Blijft ongewijzigd onder
 * de 14-08-2026-pivot naar Concept 1: The Private Atelier (zie
 * DESIGN.md), die alleen het kop-lettertype vervangt.
 */
export const plusJakarta = localFont({
  src: "./plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "200 800",
  style: "normal",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "system-ui", "sans-serif"],
});

/*
 * Playfair Display vervangt Fraunces als display-serif voor koppen
 * (14-08-2026-pivot, richtlijn 2B1) — alleen "normal", geen cursieve
 * subset, want cursieve koppen zijn expliciet verboden.
 * Let op: de REZA-app deelt dit token nog niet met de website, zie
 * DESIGN.md-notitie over de pivot.
 */
export const playfairDisplay = localFont({
  src: "./playfair-display-latin-wght-normal.woff2",
  variable: "--font-playfair",
  display: "swap",
  weight: "400 900",
  style: "normal",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
