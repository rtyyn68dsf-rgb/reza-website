# Opdracht: leeslaag voor de evidence library (164 onderzoeken)

**Aanleiding (11 september 2026).** Op de onderzoekspagina stond de
conclusie twee keer en noemden de "Bevindingen" vaak geen enkel
resultaat. De afspraak is al vanaf het begin dat een leek in een paar
seconden ziet wat een onderzoek betekent. De pagina is nu gelaagd; wat
ontbreekt is de inhoud per studie.

## Wat er per studie ingevuld wordt

Vijf velden, in `src/data/leeslaag/<pijler>.ts`, met de `slug` van de
studie als sleutel:

| Veld | Wat erin staat | Maximale lengte |
| --- | --- | --- |
| `plainTitle` | Nederlandse werktitel in gewone taal. De officiële titel blijft in `topic` en komt eronder te staan. | 70 tekens |
| `verdict` | De uitkomst in één of twee zinnen, met de getallen uit het abstract waar die er zijn. | 220 tekens |
| `forWhom` | Op wie de bevinding van toepassing is: leeftijd, trainingsstatus, geslacht. | 140 tekens |
| `scale` | Aantal studies en deelnemers, in gewone taal. | 120 tekens |
| `caveat` | Wat de bevinding relativeert, in gewone taal. | 200 tekens |

Elk veld is `{ nl: "...", en: "..." }`. Nederlands is leidend, u-vorm.

## Harde regels

1. **Alleen uit het abstract van de primaire bron.** De DOI/PMID staat bij
   elke studie. Niets uit het geheugen, niets uit een andere studie.
2. **Geen veld invullen dat er niet staat.** Leeg laten is goed. Een
   verzonnen deelnemersaantal maakt de hele bibliotheek waardeloos.
3. **Geen gezondheidsclaims.** Niet "voorkomt blessures", niet "beschermt
   uw gewrichten", niet "zorgt voor sneller herstel". Beschrijf wat er
   gemeten is.
4. **Geen beloftes over REZA.** De vertaling naar de begeleiding staat al
   in `practice` en blijft daar.
5. **Geen jargon zonder uitleg.** "Meta-regressie" wordt "vergelijkende
   analyse van eerdere onderzoeken". "Hypertrofie" mag, met "spiergroei"
   erachter.
6. **Geen gedachtestreepjes, geen drieslagen, geen "niet X maar Y".**
   Zie de schrijfregels in DESIGN.md.

## Voorbeeld

```ts
export const leeslaagTraining: LeeslaagMap = {
  "voorbeeld-slug": {
    plainTitle: {
      nl: "Hoeveel sets per week leveren de meeste spiergroei op",
      en: "How many weekly sets produce the most muscle growth",
    },
    verdict: {
      nl: "Meer wekelijkse sets gaven meer spiergroei, met steeds kleinere winst per extra set. Boven ongeveer [X] sets per spiergroep was de extra opbrengst klein.",
      en: "...",
    },
    forWhom: { nl: "Gezonde volwassenen die al trainden; [X] procent vrouwen.", en: "..." },
    scale: { nl: "[X] onderzoeken met in totaal [X] deelnemers.", en: "..." },
    caveat: { nl: "De studies duurden meestal [X] weken; over langere periodes is minder bekend.", en: "..." },
  },
};
```

De `[X]` staat hier omdat dit voorbeeld geen echte studie is. In de
echte invulling staan de cijfers uit het abstract, of het veld blijft leeg.

## Werkverdeling (om botsingen te voorkomen)

Eén agent per bestand. Twee agenten werken nooit in hetzelfde bestand.

| Bestand | Aantal studies | Eigenaar |
| --- | --- | --- |
| `src/data/leeslaag/training.ts` | zie `studies.filter(s => s.pillar === "training")` | — |
| `src/data/leeslaag/voeding.ts` | idem "voeding" | — |
| `src/data/leeslaag/mentaal.ts` | idem "mentaal" | — |
| `src/data/leeslaag/prestatie.ts` | idem "prestatie" | — |
| `src/data/leeslaag/herstel.ts` | idem "herstel" | — |

Per batch: één commit, `npx tsc --noEmit` en `npx vitest run` groen, en in
de commitboodschap hoeveel studies zijn ingevuld en welke zijn
overgeslagen omdat het abstract onvoldoende gegevens gaf.

## Automatische bronlaag (sinds 25 september 2026)

Nieuwe studies krijgen hun leeslaag automatisch via
`.github/workflows/bronlaag.yml` en `scripts/bronlaag/health.ts`:

1. Na elke wijziging aan de studiedata op `main` (en elke dinsdag als
   vangnet) haalt het script het abstract op bij PubMed, of via de DOI bij
   Europe PMC.
2. Claude vult de vijf velden volgens precies deze opdracht. Dit bestand
   is letterlijk de instructie.
3. Elk veld wordt automatisch gecontroleerd (`src/lib/bronlaag/validate.ts`):
   lengte, gedachtestreepjes, claimtaal, en elk getal moet in het abstract
   staan. Een veld dat faalt, wordt weggelaten.
4. Het resultaat komt in `src/data/leeslaag/gegenereerd.json` en als
   concept-PR `bot/bronlaag-leeslaag`. Pas na review en merge staat het live.

Handmatige leeslagen in `src/data/leeslaag/<pijler>.ts` gaan altijd voor
op gegenereerde. Wijzig `gegenereerd.json` niet met de hand, behalve om een
entry te verwijderen die niet door de review komt.
