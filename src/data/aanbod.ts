/*
 * Aanbod en tarieven personal training (28-11-2026, voorstel David en Roberto).
 *
 * Eén bron voor alle prijzen op de site. Bedragen staan in eurocenten en zijn
 * inclusief btw (consumentenprijzen). Elke vorm heeft één prijs per les; alle
 * totalen worden daaruit berekend, nooit in de kopij getypt.
 *
 * - 1-op-1: de prijs per les.
 * - 1-op-2: dezelfde les met z'n tweeën, de prijs gedeeld door twee per persoon.
 * - Langer vastleggen is per les voordeliger: losse les > 4-wekelijks >
 *   rittenkaarten > halfjaar. Een test bewaakt die volgorde.
 *
 * Vastgesteld door David en Roberto: €80 per les, €300 per 4 weken (1x per
 * week), 10 lessen €750, 20 lessen €1450, halfjaar = zes maanden vast met
 * betaling per vier weken.
 * Voorstel, nog te bevestigen: de prijs per les van het halfjaar (€70).
 */

export type Formule = "1-op-1" | "1-op-2";
export const FORMULES: readonly Formule[] = ["1-op-1", "1-op-2"];

export type Frequentie = 1 | 2;
export const FREQUENTIES: readonly Frequentie[] = [1, 2];

/** Basistarief: één les van 60 minuten, 1-op-1, inclusief btw. */
export const PRIJS_PER_LES_CENT = 8000;

export type VormId = "vierwekelijks" | "halfjaar" | "tien" | "twintig";

type Abonnement = {
  id: "vierwekelijks" | "halfjaar";
  soort: "abonnement";
  /** Prijs per les, 1-op-1, in centen. */
  perLesCent: number;
  /** Betaald per periode van vier weken. */
  periodeWeken: 4;
  /** Minimale looptijd in maanden; null = per vier weken opzegbaar. */
  looptijdMaanden: number | null;
};

type Rittenkaart = {
  id: "tien" | "twintig";
  soort: "rittenkaart";
  perLesCent: number;
  lessen: number;
};

export type Vorm = Abonnement | Rittenkaart;

export const VORMEN: readonly Vorm[] = [
  { id: "vierwekelijks", soort: "abonnement", perLesCent: 7500, periodeWeken: 4, looptijdMaanden: null },
  { id: "halfjaar", soort: "abonnement", perLesCent: 7000, periodeWeken: 4, looptijdMaanden: 6 },
  { id: "tien", soort: "rittenkaart", perLesCent: 7500, lessen: 10 },
  { id: "twintig", soort: "rittenkaart", perLesCent: 7250, lessen: 20 },
];

export function vorm(id: VormId): Vorm {
  const found = VORMEN.find((v) => v.id === id);
  if (!found) throw new Error(`Onbekende vorm: ${id}`);
  return found;
}

/** Aantal personen dat de prijs deelt. */
function personen(formule: Formule): number {
  return formule === "1-op-2" ? 2 : 1;
}

/** Prijs per les per persoon. */
export function prijsPerLesPerPersoon(perLesCent: number, formule: Formule): number {
  return perLesCent / personen(formule);
}

/** Aantal lessen dat onder één betaling valt (per vier weken, of de hele kaart). */
export function lessenPerBetaling(v: Vorm, frequentie: Frequentie): number {
  return v.soort === "abonnement" ? v.periodeWeken * frequentie : v.lessen;
}

/** Bedrag per betaling per persoon: per vier weken (abonnement) of de hele kaart. */
export function bedragPerBetaling(v: Vorm, formule: Formule, frequentie: Frequentie): number {
  return lessenPerBetaling(v, frequentie) * prijsPerLesPerPersoon(v.perLesCent, formule);
}

/** Wat u bespaart ten opzichte van losse lessen, per betaling en per persoon. */
export function voordeelPerBetaling(v: Vorm, formule: Formule, frequentie: Frequentie): number {
  const los = lessenPerBetaling(v, frequentie) * prijsPerLesPerPersoon(PRIJS_PER_LES_CENT, formule);
  return los - bedragPerBetaling(v, formule, frequentie);
}

/** "€ 72,50" (nl) of "€72.50" (en); hele euro's zonder decimalen. */
export function formatEuro(cent: number, locale: "nl" | "en"): string {
  const heel = cent % 100 === 0;
  return new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: heel ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cent / 100);
}
