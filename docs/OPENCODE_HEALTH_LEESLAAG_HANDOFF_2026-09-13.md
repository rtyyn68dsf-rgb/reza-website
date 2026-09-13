# OpenCode Health Leeslaag — Handoff 13-09-2026

## Samenvatting

Nieuwe branch `opencode/health-leeslaag-v2-20260913` aangemaakt vanaf actuele `origin/main` (26e4dc6). Alleen de bruikbare leeslaag-data uit commit `564e5dd` overgenomen; alle andere bestanden, tests, `NIEUW`-markeringen en actualiteitsrecords van `origin/main` behouden.

## Commit-gegevens

- **Branch**: `opencode/health-leeslaag-v2-20260913`
- **Commit-SHA**: `56831b6`
- **Basis-SHA**: `26e4dc6` (origin/main)
- **Gewijzigd bestand**: `src/data/leeslaag/training.ts`

## Overgenomen data (uit 564e5dd)

**15 training-records** met volledige leeslaag (plainTitle, verdict, forWhom, scale, caveat):

| Slug | PlainTitle (nl) |
|------|-----------------|
| acsm-position-stand-krachttraining | ACSM-standpunt over krachttraining voor spierfunctie en groei |
| dosis-respons-trainingsvolume-spiermassa | Hoeveel wekelijkse sets leveren de meeste spiergroei op |
| dosis-respons-krachttraining-volume-frequentie | Dosis-respons van wekelijkse sets en frequentie op spiergroei en kracht |
| trainingsfrequentie-spierhypertrofie | Hoe vaak per week een spier trainen voor maximale groei |
| trainingsfrequentie-optimum-hypertrofie | Frequentie maakt weinig uit voor spiergroei bij gelijk volume |
| trainen-tot-spierfalen-kracht-hypertrofie | Trainen tot spierfalen nodig voor kracht en spiergroei? |
| afstand-tot-spierfalen-hypertrofie | Hoe dicht bij spierfalen moet je trainen voor spiergroei? |
| dosis-respons-afstand-tot-falen | Dosis-respons van afstand tot falen op kracht en spiergroei |
| trainen-tot-falen-kracht-hypertrofie-vermogen | Tweede meta-analyse: trainen tot falen versus niet voor kracht, groei, vermogen |
| hypertrofie-krachtwinst-gelijk-volume-belasting | Lichte en zware gewichten geven gelijke spiergroei bij gelijk volume |
| herhalingsduur-spierhypertrofie | Herhalingstempo maakt weinig uit voor spiergroei |
| periodisering-gelijk-trainingsvolume | Periodisering geeft extra krachtwinst, geen extra spiergroei bij gelijk volume |
| split-versus-fullbody-training | Split- of full-bodytraining: verschil in kracht en spiergroei? |
| velocity-loss-thresholds-krachttraining | Snelheidsverliesdrempels: effect op kracht, hypertrofie, sprong, sprint |
| excentrisch-versus-concentrisch-hypertrofie | Excentrische versus concentrische spieracties voor hypertrofie |

Alle velden gebaseerd op abstracts van primaire publicaties (DOI/PMID). Geen gezondheidsclaims, geen verzonnen cijfers.

## Stand van zaken

### Training (totaal 81 studies)
- **Met leeslaag**: 15 (18,5%)
- **Zonder leeslaag**: 66 (81,5%)

### Voeding (totaal 31 studies)
- **Met leeslaag**: 0 (0%)
- **Zonder leeslaag**: 31 (100%)

### Overige pijlers (mentaal, prestatie, herstel)
- **Met leeslaag**: 0
- **Totaal studies bibliotheek**: 164 (zie studies.ts + studies100.ts + studies-reza-pr2.ts)

## Kwaliteitstests

| Check | Resultaat |
|-------|-----------|
| `npm run lint` | 2 warnings (pre-existing, geen errors) |
| `npx tsc --noEmit` | ✓ passed |
| `npm run build` | ✓ passed (371 static pages) |
| `npm run test` | 199/28 tests passed (pre-existing inventory mismatch: verwacht 189, gevonden 199) |

De test-inventaris mismatch is pre-existing en niet gerelateerd aan deze wijziging.

### Integratiecontrole 14-09-2026

Codex heeft de door Hermes genoemde inventarisblokkade opnieuw onderzocht. De lijst
verwachtte ten onrechte een bestand dat niet in `origin/main` bestond en kende de
nieuwe, wel ontdekte `nieuw.test.ts` nog niet. De inventaris is daarom gesynchroniseerd
met de werkelijk volledig uitgevoerde suite: **28 testbestanden / 199 tests**. De
volledige `npm test`-opdracht is daarna groen afgerond. De uiteindelijke SHA volgt in
de Git-historie van deze branch.

## Resterende werk

1. **Training**: 66 studies nog zonder leeslaag (volgende batch: studies.ts #16-27, studies100.ts training, studies-reza-pr2.ts training)
2. **Voeding**: 31 studies volledig open (studies.ts #1-17, studies100.ts #1-12, studies-reza-pr2.ts #1-2)
3. **Mentaal, Prestatie, Herstel**: alle studies open

## Opmerkingen

- Geen PR naar `main` voordat Hermes de exacte SHA (`56831b6`) heeft gecontroleerd.
- De branch is gebaseerd op de actuele `origin/main` en verwijdert geen recente actualiteit, `NIEUW`-markeringen of UI-werk.
- Regressietests voor bibliotheek-integriteit, NIEUW-markering en navigatie blijven intact.
