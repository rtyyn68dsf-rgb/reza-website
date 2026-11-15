# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** 15 november 2026 (handmatige ronde in een Claude-sessie, een dag vóór de geplande ronde van 16 november; opdracht Roberto)
**Scanvenster:** 9 t/m 15 november 2026
**Reviewer:** Claude (Opus 5.5) · **eindredactie:** Roberto Djaló
**Status:** akkoord Roberto Djaló (eindredactie), 15 november 2026: opname PMID 43016835 (rating C) en de homepagemelding "Nieuw onderzoek". De kandidaat PMID 43021890 is niet opgenomen en blijft open.
**Scanbereik:** PubMed via `scripts/actualiteit/scan.py`, alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers. Ontdubbeld tegen `main`, open actualiteit-branches en eerdere rapporten.
**Bronnen:** van alle 40 PMID's is het PubMed-record lokaal opgehaald (`haal-bronnen.py`: 40 gelezen, 0 mislukt); van 18 ook de volledige tekst via Europe PMC.
**Resultaat:** 40 records, alle 40 beoordeeld: **1 opgenomen, 1 kandidaat, 38 niet opgenomen** (6 na lezing van het abstract, 32 op titel en onderwerp). Geen CONFLICT.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## Opgenomen

### PMID 43016835 — Lin 2026, de "physical activity paradox": beweging in de vrije tijd, onderweg en op het werk, en sterfte

**REZA-rating: C** · **Uitkomststatus: NEW EVIDENCE** · slug `fysieke-activiteit-paradox-werk-vrije-tijd-umbrella-2026`

1. **Primaire bron:** Lin H, Zhao H. The physical activity paradox and all-cause mortality: an umbrella review of systematic reviews and meta-analyses. *Frontiers in Public Health* 2026;14:1934173. DOI 10.3389/fpubh.2026.1934173. PROSPERO CRD42026142431. Open access (CC BY); volledige tekst gelezen via Europe PMC.
2. **Datum:** e-publicatie 28 oktober 2026; in PubMed opgenomen 12 november 2026.
3. **Actuele status:** gepubliceerd, niet teruggetrokken.
4. **Kernclaims (letterlijk uit het abstract):** 12 systematische reviews, meer dan 300 cohortstudies, meer dan 32 miljoen deelnemers. Vrijetijdsbeweging HR/RR 0,50 tot 0,81 (Ioannidis klasse II, GRADE matig); actief vervoer RR 0,77 tot 0,92 (klasse III, GRADE matig); beweging op het werk na correctie voor vrijetijdsbeweging HR 1,12 (95% BI 1,05 tot 1,19; klasse IV, GRADE laag), uit één bewijscluster met 89% overlap van primaire studies.
5. **Beperkingen en nuance (volledige tekst):** alleen observationeel; de reviews gebruiken niet-vergelijkbare maten en afkappunten. Het werksignaal komt vooral uit één IPD-analyse (Coenen et al., 22 cohorten) en gold daar voor mannen, niet voor vrouwen; zelfgerapporteerd werk; ROBINS-I "matig tot ernstig" risico op vertekening door sociaal-economische status en meetfouten. Grote Chinese cohorten vonden een beschermend verband bij werk (post hoc, buiten de analyse). De auteurs melden gebruik van generatieve AI bij literatuurordening en taal.
6. **Datum laatste verificatie:** 15-11-2026 (abstract en volledige tekst, lokaal).
7. **Reviewer:** Claude. Eindredactie: Roberto Djaló.

**Waarom opgenomen:** de bibliotheek heeft al het dosis-responsrecord over *niet-werkgerelateerde* beweging (Garcia 2023, `fysieke-activiteit-hart-vaatziekten-kanker-mortaliteit-dosis-respons`) en de WHO-richtlijnen, maar niets over beweging *op het werk*. Dit is de eerste synthese die de drie domeinen naast elkaar zet, en het onderscheid is direct bruikbaar bij de intake van klanten met lichamelijk zwaar werk. Rating C omdat het om observationeel bewijs gaat en het nieuwe deel (werk) een lage zekerheid heeft. De praktijkregel in het record is bewust terughoudend: werk telt niet als training, maar wordt ook niet als risico gepresenteerd.

## Kandidaat (besluit Roberto)

| PMID | Onderwerp | Waarom kandidaat en niet opgenomen |
| --- | --- | --- |
| PMID 43021890 | Liu 2026, thuistraining bij vrouwen na de overgang en oudere vrouwen (19 RCT's, 1.128 deelnemers; Frontiers in Public Health, DOI 10.3389/fpubh.2026.1925532) | Abstract gelezen. Thuistraining verlaagde de BMI (MD −0,57 kg/m²; zekerheid matig) en verbeterde de kwaliteit van leven (SMD 0,51; zekerheid zeer laag, I² 76%). Op TUG, opstaan uit een stoel, knijpkracht, zesminutenwandeltest, vetpercentage en triglyceriden **geen significant effect**. Precies de doelgroep, maar het abstract vergelijkt thuistraining niet met begeleide training, dus het zegt niet dat begeleiding beter is. Als Roberto een record wil: rating C, met de boodschap "thuistraining alleen verbetert de fysieke functie niet aantoonbaar". Niet gebruiken als argument voor begeleiding zonder een studie die dat rechtstreeks vergelijkt. |

## Abstract gelezen, niet opgenomen

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| PMID 43010998 | Li 2026, tijdgebonden eten (TRE) met verschillende trainingsvormen (NMA, 15 trials, 8 in de analyse) | TRE plus training gaf 1,85 kg meer vetverlies dan dezelfde training zonder TRE. **Geen CONFLICT** met het bestaande record over intermitterend vasten en krachttraining (Ashtary-Larky 2021): dat vergeleek bij gelijke calorie-inname, deze review niet, dus het extra vetverlies kan uit een lagere energie-inname komen. Weinig trials, krachttrainingsstudies vooral bij jonge getrainde mensen. Voegt niets toe aan de ISSN-position stand over diëten in de bibliotheek. |
| PMID 43005223 | Li 2026, herstelmethoden en spierpijn (Bayesiaanse NMA, 35 studies) | Cryotherapie (hele lichaam) en lichttherapie gaven minder spierpijn na 24 en 48 uur; brede geloofwaardigheidsintervallen en een dun netwerk. Geen interventie die REZA aanbiedt; past niet bij de doelgroep. |
| PMID 43016582 | Yu 2026, het "repeated bout effect" in de tijd (35 studies) | Fysiologisch interessant (bescherming na een eerdere belasting het grootst op 72 uur), maar gericht op sporttraining; geen praktijkverandering ten opzichte van de bestaande records over opbouw. |
| PMID 43012808 | Mercan 2026, cafeïne en spierschade (15 RCT's, 222 deelnemers) | Geen meta-analyse, tegenstrijdige uitkomsten, kleine studies. De bibliotheek heeft al twee cafeïnerecords. |
| PMID 43012760 | Yuan 2026, gesloten- en openvaardigheidssporten bij depressieve klachten (21 RCT's) | Training verminderde depressieve klachten (SMD −0,38), geen verschil tussen de twee soorten; publicatiebias, GRADE laag. Patiëntengroep; voegt niets toe aan de mentale pijler. |
| PMID 43015130 | Barbosa 2026, ademspiertraining en bloeddruk bij mensen met een normale bloeddruk (6 studies, 134 deelnemers) | Vooral jonge mannen van 20 tot 27 jaar; geen meta-analyse; te klein. |

## Op titel en onderwerp afgewezen (geen inhoudelijk oordeel)

- Klinische patiëntengroepen, revalidatie of behandeling: PMID 43002254, 43003416, 43004257, 43004735, 43005064, 43007455, 43009792, 43011069, 43016410, 43016583, 43016653, 43016847, 43018843, 43021187, 43021367, 43021816, 43021987, 43022284, 43026756, 43031632, 43032217, 43032781, 43034882.
- Kinderen, jongeren of (top)sporters: PMID 43000402, 43016440, 43016480, 43019042, 43030176, 43032446.
- Buiten de pijlers of geen effectsynthese: PMID 43012473 (keuring vliegend personeel), 43030217 (voedingsinname van Nederlandse ouderen, beschrijvend), 43030326 (olijfproducten en training, kleine en uiteenlopende studies).

## Geen wijziging nodig

- Beweging buiten het werk en sterfte (Garcia 2023): CHECKED — NO MATERIAL CHANGE. Het nieuwe record vult het aan; de vrijetijdsuitkomsten in PMID 43016835 (HR/RR 0,50 tot 0,81) liggen in dezelfde richting.
- Intermitterend vasten en krachttraining (Ashtary-Larky 2021): CHECKED — NO MATERIAL CHANGE (zie PMID 43010998).

## Versie

173 records (172 + het record over beweging op het werk). `LIBRARY_LAST_UPDATED` 2026-11-15, `EVIDENCE_PUBLICATION_VERSION` 2026.11.15. Bij een merge na 15 november beide op de mergedatum zetten en de `lastUpdated` van het nieuwe record gelijk trekken, anders krijgt het geen NIEUW-label. Akkoord van Roberto Djaló op 15 november 2026 ("Review akkoord"); merge op dezelfde dag, dus de data blijven 2026-11-15.
