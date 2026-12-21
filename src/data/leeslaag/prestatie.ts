/**
 * Leeslaag — pijler "prestatie". Zie index.ts en
 * docs/opdracht-evidence-leeslaag.md voor de regels. Sleutel = de `slug`
 * van de studie in studies.ts / studies100.ts / studies-reza-pr2.ts.
 */
import type { LeeslaagMap } from "./index";

export const leeslaagPrestatie: LeeslaagMap = {
  // Herzien op 21-12-2026 (akkoord Roberto): gaat voor op de gegenereerde leeslaag.
  // De nuance over 2026 komt uit PMID 43194927; Edwards 2023 is in volledige tekst gelezen.
  "training-rustbloeddruk-netwerk-meta-analyse-2023": {
    plainTitle: {
      nl: "Welke vorm van training hangt samen met de laagste bloeddruk in rust?",
      en: "Which type of exercise is linked to the lowest resting blood pressure?",
    },
    verdict: {
      nl: "Alle vijf onderzochte trainingsvormen gingen samen met een lagere bloeddruk in rust. Isometrische training (spieren aanspannen zonder te bewegen) stond bovenaan, maar dat zij echt beter werkt, staat niet vast.",
      en: "All five exercise types studied were linked to lower resting blood pressure. Isometric training (tensing muscles without moving) ranked first, but it is not established that it really works better.",
    },
    scale: {
      nl: "270 gerandomiseerde onderzoeken met samen 15.827 deelnemers.",
      en: "270 randomised controlled trials with 15,827 participants in total.",
    },
    caveat: {
      nl: "Isometrische training is niet rechtstreeks met de andere vormen vergeleken. Een overzicht uit 2026 vond geen aantoonbaar verschil met dynamisch trainen, maar ook geen bewijs dat ze gelijk zijn.",
      en: "Isometric training was not compared directly with the other types. A 2026 overview found no demonstrable difference from dynamic training, but no proof that they are equal either.",
    },
  },
};
