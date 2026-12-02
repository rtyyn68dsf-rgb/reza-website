# Actualiteitenronde: REZA Health, evidence library

**Rondedatum:** woensdag 2 december 2026. Handmatige ronde in een Claude-sessie (terugvaloptie uit `docs/actualiteitstoets.md`).
Opdracht Roberto (2-12): de geplande ronde van maandag 30 november liep rood (run 30-11 16:23 UTC, failure), omdat het
API-tegoed niet was aangevuld. Het tegoed is inmiddels aangevuld; de geplande ronde van 7 december kan weer automatisch draaien.
**Scanvenster:** 30 november tot en met 2 december 2026 (`scripts/actualiteit/scan.py --bank health --van 2026-11-30 --tot 2026-12-02`).
PubMed filtert op dag; het venster overlapt daarom met het einde van de ronde van 30-11 (06:22 UTC). Ontdubbeld tegen `main`,
de open `bot/actualiteit-*`-branches en de rapporten, plus de voorbereiding van 27/28-11 op deze branch.
**Basis:** deze ronde staat op de branch van PR #117 (ronde 30-11, nog niet gemerged). Wordt deze PR gemerged, dan kan #117 dicht.
**Reviewer (inhoudelijke controle):** Claude (Opus 5.5) · **eindredactie:** Roberto Djaló (akkoord open).
**Uitkomst:** 14 nieuwe records, alle 14 op abstract gelezen. **1 opgenomen** (PMID 43119536, NEW EVIDENCE), 1 kandidaat
met lage prioriteit (43108098), de rest afgewezen na lezing. `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` naar
2026-12-02; de bibliotheek telt 174 records. De beslispunten uit #117 staan in §4 en wachten nog op Roberto.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Scan en lezing

- PubMed: 14 records (training 5, voeding 3, herstel 5, mentaal 2, prestatie 2; een record kan in meer pijlers vallen), 14 nieuw.
- `scripts/actualiteit/haal-bronnen.py`: 14 gelezen, 0 mislukt. Alle 14 abstracts gelezen (het Health-minimum).

| PMID | Bytes (XML) | SHA-256 | Uitkomst |
| --- | --- | --- | --- |
| 43119536 | 10569 | `bc758b06ddae429b28358572e939d5bd98d7e6267c81a6bd87cd9c2b0f97636a` | opgenomen, abstract gelezen |
| 43108098 | 38834 | `0edf72903f4881bdcc6da6736c17ddc2979188880bb0dc2f54a3799cac126286` | kandidaat, abstract gelezen |

## 2. Opgenomen

### PMID 43119536: hogere eiwitinname en vetvrije massa tijdens afvallen. NEW EVIDENCE

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43119536/ (Belfield AE e.a., *The American Journal of Clinical Nutrition*
   2026, doi 10.1016/j.ajcnut.2026.101542; PROSPERO CRD42025619494).
2. **Datum:** PubMed-record 1 december 2026.
3. **Actuele status:** gepubliceerd; systematische review met meta-analyse en meta-regressie van RCT's.
4. **Kernclaims (letterlijk uit het abstract):** 33 studies, n = 2.135; vetvrije massa MD 0,26 kg (95% BI 0,04 tot 0,48;
   I² = 61%); vetmassa MD −0,69 kg (−0,95 tot −0,42; I² = 25%); geen effect van training tegenover geen training op vetvrije
   massa (P = 0,12); verkennend: training versterkt het behoud bij hogere eiwitinname (0,49 kg; 0,14 tot 0,83), significant
   onder 60 jaar (0,60 kg; 0,12 tot 1,09), niet vanaf 60 jaar (0,34 kg; −0,19 tot 0,87); eiwitverschil moderator in het
   univariabele (P = 0,05), niet in het multivariabele model (P = 0,21). Het effect is kleiner dan in eerdere meta-analyses.
5. **Beperkingen en nuance:** klein effect, matige heterogeniteit, verkennende subgroepanalyses. Het abstract noemt de
   gemiddelde eiwitinname "0.79 ± 0.11 compared with 1.25 ± 0.27 g/kg/d" bij "higher compared with normal"; de volgorde is
   kennelijk omgedraaid. Het record vermeldt dat. Belangenverstrengeling: één auteur ontving geld van zuivel- en eiwitbedrijven
   (vermeld in het record). Volledige tekst niet gelezen (niet vrij beschikbaar via Europe PMC); het record steunt alleen op
   het abstract.
6. **Datum laatste verificatie:** 2-12-2026.
7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** vult `caloriebeperking-training-vetvrije-skeletspiermassa` (training) aan met de eiwitkant, en
   stelt de verwachting bij: het extra behoud is enkele honderden grammen. Rating A (meta-analyse van RCT's). Pijler voeding.

## 3. Gelezen, niet opgenomen

- **43108098** (Manieu Seguel 2026, *BMC Sports Sci Med Rehabil*): scoping review, 16 studies, excentrische training versus
  heavy-slow resistance bij achilles- en patellatendinopathie. Beide verbeteren pijn, kracht en VISA; geen conclusie over
  superioriteit. **Kandidaat, lage prioriteit:** scoping review zonder meta-analyse en revalidatiecontext; alleen opnemen als
  REZA tendinopathie-begeleiding wil onderbouwen.
- **43114550** (Wang 2026): sprintintervaltraining bij topsporters, 27 studies; hoge-niveau atleten, buiten de doelgroep.
- **43115272** (Shi 2026): L-arginine plus training op bloeddruk, 8 RCT's, n = 286; klein, deels heterogeen, supplement buiten
  het REZA-advies.
- **43108577** (Park 2027): beweeginterventies bij metabool syndroom, 10 studies, systematische review zonder meta-analyse;
  klinische groep.
- **43111213** (Edwards-Clark 2026): revalidatie na intensive care, narratieve synthese; klinisch.
- Op het abstract afgewezen (klinisch of buiten de pijlers): 43109146 (bariatrische chirurgie), 43112108 (microRNA-21 en
  atherosclerose), 43114148 (digitale interventies long covid), 43114336 (ergonomie tandartsen), 43115198 (badminton),
  43115257 (HRV bij kinderen met overgewicht), 43115402 (bibliometrische analyse hoogteziekte), 43121334 (zelfbeschadiging
  bij adolescenten).

## 4. Open beslispunten (uit PR #117, ronde 30-11), voor Roberto

Ongewijzigd overgenomen uit `docs/actualiteit/2026-11-30-health-evidence.md`:

1. **43037982** (krachttraining en depressieve klachten): herziening van `krachttraining-en-depressieve-klachten` of aanvullend
   record (rating B).
2. **43090668** (training tot spierfalen): CONFLICT met de praktijkzin bij 33497853; kies (a) niets, (b) de zin nuanceren of
   (c) het record herzien.
3. Kandidaten met lage prioriteit: 43092893, 43101084, 43021890, 43069040.
4. Afwijzen: 43092995 en 43092945.

**Besluiten Roberto, 2 december 2026 (doorgevoerd op dezelfde dag):**
1. **43037982:** `krachttraining-en-depressieve-klachten` herzien (geen apart record). Bron nu O'Sullivan e.a. 2026 (*JAMA Network
   Open*) in plaats van Gordon e.a. 2018 (PMID 29800984); summary, limitation, topic en leeslaag herschreven, getallen uit het
   abstract (80 RCT's, 6.123 deelnemers, Δ 0,32, 0,54, 0,21, 0,40, 0,11). Geen trainingsvoorschrift uit de moderatoranalyses;
   in de beperking staat waarom (niet gerandomiseerd, weinig effectgroottes, abstract en tabel spreken elkaar tegen bij
   frequentie). Praktijkzin en rating A ongewijzigd. `lastUpdated` bewust niet gezet, zodat het record geen NIEUW-label krijgt.
2. **43090668 (CONFLICT), optie (b):** praktijkzin bij 33497853 genuanceerd. Voor: "Sets worden zelden tot volledig falen
   uitgevoerd. Dat scheelt herstelkosten en blessurerisico zonder aantoonbaar resultaatverlies." Na: "Sets worden zelden tot
   volledig falen uitgevoerd. Dat scheelt herstelkosten en blessurerisico. Een verlies aan resultaat is daarbij niet aangetoond,
   maar gelijkwaardigheid is ook niet vastgesteld." (Engelse zin overeenkomstig.) Rest van het record ongewijzigd; 43090668
   wordt geen record.
3. **43092995 en 43092945** afgewezen. **43092893, 43101084, 43021890 en 43069040** blijven kandidaat, zonder record.
   Het aantal records blijft 174.

## Versie

174 records (173 + het record over eiwit en vetvrije massa tijdens afvallen). `LIBRARY_LAST_UPDATED` 2026-12-02, `EVIDENCE_PUBLICATION_VERSION` 2026.12.02. Akkoord van Roberto Djaló op 2 december 2026; merge op dezelfde dag.

## 5. Controles

- `npm test` (vitest en testinventaris): 309/309. `tsc --noEmit`: schoon.
- Tellingen 173 → 174 in de tests, met commentaar per bestand; publicatieversie 2026.12.02.
