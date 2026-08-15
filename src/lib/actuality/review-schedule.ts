/**
 * Review- en verouderingslaag — architectuurdocument §8-9.
 */

/**
 * Telt kalendermaanden op bij een ISO-datum. Gebruikt `Date.setMonth`,
 * met een bekende JS-eigenaardigheid bij maanden met minder dagen (bv.
 * 31 januari + 1 maand -> 3 maart, niet "28/29 februari"). Voor de
 * NIEUW-berekening (6 maanden) is dat een randgeval bij een handvol
 * publicatiedata per jaar (29-31e van een maand) — expliciet genoemd
 * i.p.v. stilzwijgend een onjuiste datum te laten ontstaan; een fix
 * (clampen op de laatste dag van de doelmaand) is een bewuste
 * vervolgstap, geen onderdeel van dit ontwerp.
 */
function addCalendarMonths(isoDate: string, months: number): string {
  const d = new Date(isoDate);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * NIEUW-label vervalt 6 kalendermaanden na de oorspronkelijke
 * brondatum — nooit na de invoer- of publicatiedatum op de site
 * (kernprincipe uit de opdracht). Wordt éénmalig aangeroepen bij de
 * PUBLISH_QUEUED -> PUBLISHED-transitie, nooit herberekend bij een
 * latere correctie (state-machine.ts roept dit dus bewust niet zelf
 * aan — de aanroeper beslist wanneer, zie §5.1-tabel).
 */
export function calculateNewUntil(sourcePublicationDate: string): string {
  return addCalendarMonths(sourcePublicationDate, 6);
}

export function isNew(sourcePublicationDate: string, now: string = new Date().toISOString().slice(0, 10)): boolean {
  return now < calculateNewUntil(sourcePublicationDate);
}

/** Cadans-namen uit architectuurdocument §9 — geen losse magic numbers op de aanroepplekken. */
export type ReviewCadence = "bouwfase-14-daags" | "dagelijks-vanaf-1-november-2026";

const CADENCE_DAYS: Record<ReviewCadence, number> = {
  "bouwfase-14-daags": 14,
  "dagelijks-vanaf-1-november-2026": 1,
};

export function calculateNextReviewAt(fromDate: string, cadence: ReviewCadence): string {
  return addDays(fromDate, CADENCE_DAYS[cadence]);
}

/**
 * Bepaalt of een gepubliceerd record een hercontrole nodig heeft.
 * Puur een predicaat — het uitvoeren van de MONITORING -> RECHECK_REQUIRED-
 * transitie zelf gebeurt via state-machine.ts, met een `system`-actor.
 */
export function isRecheckRequired(nextReviewAt: string | null, now: string = new Date().toISOString().slice(0, 10)): boolean {
  if (!nextReviewAt) return false;
  return nextReviewAt <= now;
}
