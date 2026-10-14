/**
 * Indeling van de onderzoeksbibliotheek zonder de studies zelf.
 *
 * Losgetrokken uit studies.ts (14-10-2026): een client component dat
 * `pillarOrder` of `ratingOrder` uit studies.ts importeerde, trok daarmee de
 * volledige tweetalige dataset (±174KB JavaScript) mee naar de browser. Client
 * components importeren deze indeling voortaan hier vandaan; studies.ts
 * exporteert dezelfde namen voor bestaande imports.
 */
export type Pillar = "training" | "voeding" | "mentaal" | "prestatie" | "herstel";
export type Rating = "A" | "B" | "C" | "D";

export const pillarOrder: Pillar[] = ["training", "voeding", "mentaal", "prestatie", "herstel"];

/** Volgorde van bewijskracht-rating voor sortering (A = hoogste kwaliteit). */
export const ratingOrder: Rating[] = ["A", "B", "C", "D"];
