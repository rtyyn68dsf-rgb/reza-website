/*
 * Aanbod en tarieven personal training (28-11-2026, David en Roberto).
 *
 * Eén bron voor alle prijzen op de site. Bedragen staan in eurocenten en zijn
 * inclusief btw (consumentenprijzen). Alle totalen worden hier berekend, nooit
 * in de kopij getypt.
 *
 * - Basistarief: €80 per les, 1-op-1.
 * - 1-op-2: dezelfde les met z'n tweeën, de prijs gedeeld door twee per persoon.
 * - Blokken van 4, 8 of 12 weken, vooruit betaald, met oplopende korting op
 *   de losse lesprijs: €20, €50 en €100 bij 1 keer per week. Bij 2 keer per
 *   week verdubbelen lessen én korting (zelfde prijs per les).
 *   4 weken 1x per week = 4 x €80 - €20 = €300.
 * - Rittenkaarten: 10 lessen €750, 20 lessen €1450.
 * Een test bewaakt dat langer vastleggen per les nooit duurder is.
 */

export type Formule = "1-op-1" | "1-op-2";
export const FORMULES: readonly Formule[] = ["1-op-1", "1-op-2"];

export type Frequentie = 1 | 2;
export const FREQUENTIES: readonly Frequentie[] = [1, 2];

/** Basistarief: één les 1-op-1, inclusief btw. */
export const PRIJS_PER_LES_CENT = 8000;

export type VormId = "vier" | "acht" | "twaalf" | "tien" | "twintig";

type Blok = {
  id: "vier" | "acht" | "twaalf";
  soort: "blok";
  weken: 4 | 8 | 12;
  /** Korting op losse lessen bij 1 keer per week, 1-op-1, in centen. */
  kortingCent: number;
};

type Rittenkaart = {
  id: "tien" | "twintig";
  soort: "rittenkaart";
  lessen: number;
  /** Prijs van de hele kaart, 1-op-1, in centen. */
  prijsCent: number;
};

export type Vorm = Blok | Rittenkaart;

export const VORMEN: readonly Vorm[] = [
  { id: "vier", soort: "blok", weken: 4, kortingCent: 2000 },
  { id: "acht", soort: "blok", weken: 8, kortingCent: 5000 },
  { id: "twaalf", soort: "blok", weken: 12, kortingCent: 10000 },
  { id: "tien", soort: "rittenkaart", lessen: 10, prijsCent: 75000 },
  { id: "twintig", soort: "rittenkaart", lessen: 20, prijsCent: 145000 },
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

/** Prijs per les per persoon bij het basistarief. */
export function basisPrijsPerPersoon(formule: Formule): number {
  return PRIJS_PER_LES_CENT / personen(formule);
}

/** Aantal lessen in een blok of op een kaart. */
export function lessen(v: Vorm, frequentie: Frequentie): number {
  return v.soort === "blok" ? v.weken * frequentie : v.lessen;
}

/** Bedrag per persoon voor het hele blok of de hele kaart. */
export function bedrag(v: Vorm, formule: Formule, frequentie: Frequentie): number {
  const totaal = v.soort === "blok" ? lessen(v, frequentie) * PRIJS_PER_LES_CENT - v.kortingCent * frequentie : v.prijsCent;
  return totaal / personen(formule);
}

/** Wat u bespaart ten opzichte van losse lessen, per persoon. */
export function voordeel(v: Vorm, formule: Formule, frequentie: Frequentie): number {
  return lessen(v, frequentie) * basisPrijsPerPersoon(formule) - bedrag(v, formule, frequentie);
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

/** Besparing in hele procenten ten opzichte van losse lessen, naar beneden afgerond (nooit overdreven). */
export function besparingProcent(v: Vorm, frequentie: Frequentie): number {
  const los = lessen(v, frequentie) * PRIJS_PER_LES_CENT;
  return Math.floor((voordeel(v, "1-op-1", frequentie) / los) * 100);
}

/*
 * Gratis proeftraject (28-11-2026, David en Roberto): twee weken het volledige
 * pakket (trainingen, nulmeting, voedingsplan, WhatsApp), gratis en zonder
 * verplichtingen. Per week nemen David en Roberto maximaal PLEKKEN_PER_WEEK
 * nieuwe mensen aan. Die grens moet in de praktijk echt gelden: een
 * schaarsteclaim die niet klopt is misleidend (Wet oneerlijke
 * handelspraktijken, art. 6:193g BW). De site toont alleen het maximum en de
 * lopende week, nooit een verzonnen "nog X plekken".
 */
export const PROEFTRAJECT = { weken: 2, plekkenPerWeek: 20 } as const;

/** Datum (Europe/Amsterdam) van de zondag die de lopende week afsluit. */
export function zondagVanDezeWeek(now: Date): Date {
  const delen = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
    .formatToParts(now)
    .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  const dagIndex = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(delen.weekday);
  const vandaag = Date.UTC(Number(delen.year), Number(delen.month) - 1, Number(delen.day), 12);
  return new Date(vandaag + (6 - dagIndex) * 24 * 60 * 60 * 1000);
}

/** "zondag 6 december" / "Sunday 6 December". */
export function formatDag(datum: Date, locale: "nl" | "en"): string {
  return new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(datum);
}
