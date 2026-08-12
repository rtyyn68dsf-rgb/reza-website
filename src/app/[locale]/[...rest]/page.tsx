import { notFound } from "next/navigation";

/**
 * Catch-all voor elk pad onder een geldige locale dat geen bestaande
 * pagina raakt (bv. `/nl/onbestaand`, een typefout of een verlopen link).
 *
 * Zonder dit bestand valt zo'n pad terug op Next.js' eigen generieke,
 * onbrandede 404-pagina in plaats van `[locale]/not-found.tsx` — Next.js
 * gebruikt een `not-found.tsx` alleen wanneer een routesegment binnen die
 * boom `notFound()` aanroept, niet automatisch voor elk onbekend pad
 * eronder. Dit bestand dwingt dat af: elk pad matcht deze catch-all, die
 * meteen `notFound()` aanroept binnen de `[locale]`-boom, zodat de
 * REZA-huisstijl 404-pagina (met header/footer) verschijnt in plaats van
 * de kale Next.js-standaardpagina (bug gevonden tijdens de Quality Gate,
 * 12 augustus 2026 — /nl/onbestaand toonde de generieke 404).
 */
export default function CatchAll(): never {
  notFound();
}
