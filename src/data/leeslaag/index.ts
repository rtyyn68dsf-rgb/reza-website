/**
 * Leeslaag per onderzoek (11 september 2026, opdracht Roberto: "een leek
 * moet in een handomdraai zien wat een onderzoek betekent").
 *
 * Waarom aparte bestanden: de leeslaag wordt per pijler door een eigen
 * agent gevuld. Eén bestand per pijler betekent dat twee agenten nooit in
 * hetzelfde bestand schrijven — dezelfde discipline als
 * docs/route-eigenaarschap.md in de REZA Legal-repo.
 *
 * Regels voor wie deze bestanden vult (ook vastgelegd in
 * docs/opdracht-evidence-leeslaag.md):
 * 1. Alleen invullen wat in het abstract van de primaire bron staat.
 *    Geen interpretatie, geen advies, geen getallen uit het hoofd.
 * 2. Een veld dat niet uit het abstract volgt, blijft weg. Leeg is goed;
 *    verzonnen is een breuk met de kern van deze bibliotheek.
 * 3. Geen gezondheidsclaims ("voorkomt blessures", "beschermt gewrichten")
 *    en geen beloftes over REZA-begeleiding.
 * 4. Nederlands in `nl`, Engels in `en`; u-vorm, gewone mensentaal,
 *    geen jargon zonder uitleg.
 */
import type { LocalizedText, Study } from "@/data/studies";
import { leeslaagTraining } from "./training";
import { leeslaagVoeding } from "./voeding";
import { leeslaagMentaal } from "./mentaal";
import { leeslaagPrestatie } from "./prestatie";
import { leeslaagHerstel } from "./herstel";

/** De vijf velden die een studiepagina leesbaar maken voor een leek. */
export type Leeslaag = {
  plainTitle?: LocalizedText;
  verdict?: LocalizedText;
  forWhom?: LocalizedText;
  scale?: LocalizedText;
  caveat?: LocalizedText;
};

export type LeeslaagMap = Record<string, Leeslaag>;

const alleLeeslagen: LeeslaagMap = {
  ...leeslaagTraining,
  ...leeslaagVoeding,
  ...leeslaagMentaal,
  ...leeslaagPrestatie,
  ...leeslaagHerstel,
};

/** Voegt de leeslaag toe aan een studie; laat de studie ongemoeid als er nog geen leeslaag is. */
export function metLeeslaag(study: Study): Study {
  const laag = alleLeeslagen[study.slug];
  return laag ? { ...study, ...laag } : study;
}

/** Aantal studies waarvoor de leeslaag al is ingevuld (voor voortgangsrapportage). */
export function leeslaagVoortgang(): number {
  return Object.keys(alleLeeslagen).length;
}
