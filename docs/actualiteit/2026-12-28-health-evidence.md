# Actualiteitenronde: REZA Health, evidence library

**Rondedatum:** maandag 28 december 2026. Handmatige ronde in een Claude-sessie (terugvaloptie uit `docs/actualiteitstoets.md`).
**Scanvenster:** 21 tot en met 28 december 2026, op de datum waarop PubMed het record opnam.
**Reviewer (inhoudelijke controle):** Claude. **Eindredactie:** Roberto Djaló, nog niet gedaan (review in de PR).
**Uitkomst:** 18 nieuwe PubMed-records. **Geen nieuw bibliotheekrecord en geen CONFLICT.** 1 kandidaat, die als bron dient voor het
blogconcept van januari. 1 bestaand record gecontroleerd en aangevuld met zijn PMID. 16 records afgewezen.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Scan en lezing

- `scan.py` en `haal-bronnen.py` zijn niet gedraaid: de werkomgeving mocht eutils.ncbi.nlm.nih.gov niet bereiken. Dezelfde vijf
  zoekvragen zijn via een PubMed-koppeling uitgevoerd. Die ondersteunt geen afbreektekens; zoektermen met `*` zijn uitgeschreven. Kleine
  verschillen met de vaste scan zijn dus mogelijk. SHA-256-waarden van de bronbestanden ontbreken.
- Treffers per pijler: training 5, voeding 3, herstel 8, mentaal 1, prestatie 6. Zonder dubbele: 18.
- Geen van de 18 PMID's stond al in de repository. Van PMID 43225244 stond de publicatie er al wel, op DOI.
- Van alle 18 is het abstract gelezen. Alleen PMID 43235263 is in volledige tekst gelezen (PMC13897849), zonder supplementen.

## 2. Kandidaat (nog geen record)

### PMID 43235263: korte sprints tegenover matig intensieve duurtraining

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43235263/ (Li Y, Xu H, Wang J, Bi Z, *BMC Sports Science, Medicine and
   Rehabilitation* 18(1), 2026, doi 10.1186/s13102-026-02176-9; PROSPERO CRD420251231005).
2. **Datum:** online 29 oktober 2026. 3. **Status:** gepubliceerd; systematische review met meta-analyse van RCT's (GRADE).
4. **Kernclaims:** 44 RCT's, 1.034 gezonde volwassenen. Relatieve VO2max g 0,23 in het voordeel van sprints (95% BI 0,07 tot 0,38).
   Absolute VO2max g 0,19 (−0,04 tot 0,42) en duurprestatie g −0,37 (−0,77 tot 0,02): geen significant verschil.
5. **Beperkingen:** deelnemers van 18 tot 48 jaar, 84,5% vooraf weinig actief. Duur 2 tot 16 weken. Voorspellingsinterval −0,27 tot 0,73.
   Aanwijzing voor publicatiebias (Egger p = 0,04). Zekerheid voor relatieve VO2max matig. Bij 86,4% van de studies enige zorg over bias.
6. **Verificatie:** 28-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** beperkt. De bibliotheek heeft al de Cochrane-review over intervaltraining (PMID 41810896) en Poon 2021
   (PMID 33825615), die beter past bij de doelgroep van 40 tot 70 jaar. **Voorstel:** alleen als bron bij het blog gebruiken.

## 3. Gecontroleerd, geen materiële wijziging (CHECKED, NO MATERIAL CHANGE)

- **PMID 43225244** (Yao 2026, doi 10.3389/fnut.2026.1936501): record `creatine-krachttraining-sit-to-stand-middelbaar-oud-2026`. Bij
  opname had de publicatie nog geen PMID. De cijfers in het abstract zijn gelijk aan die in het record (8 RCT's, 5 in de meta-analyse,
  g 0,501; 95% BI 0,093 tot 0,909). Alleen het PMID en de PubMed-link zijn ingevuld. `lastUpdated` blijft 2026-12-17, omdat het record anders ten onrechte
  het label "Nieuw" zou kunnen krijgen; de datum van deze controle staat hier en in de code.

## 4. Afgewezen, na lezing van het abstract

- **Andere doelgroep of klinisch:** PMID 43235462 (kanker, vetvrije massa), PMID 43226769 (digitale begeleiding bij hart- en
  vaatziekte), PMID 43238040 (multipel myeloom), PMID 43227856 (heupfractuur), PMID 43227232 (diabetes type 2, zekerheid zeer laag),
  PMID 43224181 (richtlijnen leverziekte), PMID 43237759 (longkanker), PMID 43224257 (pilates in de zwangerschap), PMID 43238649
  (fibromyalgie), PMID 43235321 (jongeren), PMID 43218439 (knieletsel in het betaald voetbal).
- **Past niet of te zwak:** PMID 43222334 (training met afgeknelde bloedtoevoer, revalidatie, 10 studies), PMID 43238650 (functionele
  intervaltraining bij vrouwen, 13 studies, vooral momentopnamen), PMID 43233231 (leefstijl in geloofsgemeenschappen), PMID 43218447
  (definities van sarcopenie, prognose), PMID 43229327 (scoping review over de sprongtest).

## 5. Nog te controleren

`sprint-interval-training-interferentie-concurrent` (PMID 41734815): bij deze publicatie hoort een **correctie, PMID 41927039**
(doi 10.1055/a-2838-3251). De inhoud was niet te lezen. Of het record moet wijzigen, is dus onbekend. Het blogconcept gebruikt deze
studie daarom niet. Actie: correctie opvragen en vergelijken.

## 6. Automatisering

De zes laatste geplande rondes in GitHub Actions (16 november tot en met 21 december) zijn mislukt: de scan loopt, de beoordeling
wordt niet afgerond. De run van 21 december meldt $0,00 API-kosten. Dat past bij een tekort aan API-tegoed, maar de oorzaak is niet
bevestigd. Ook het blog van 1 december is zo mislukt. Zonder wijziging mislukt naar verwachting ook de blogrun van 1 januari. Op het
moment van deze ronde was er nog geen run van 28 december te zien.

## Versie

Ongewijzigd: 189 records, `LIBRARY_LAST_UPDATED` 2026-12-21, `EVIDENCE_PUBLICATION_VERSION` 2026.12.21.
