# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** 26 oktober 2026 (GitHub Actions)
**Scanvenster:** 19 t/m 25 oktober 2026
**Reviewer:** Claude (Opus 5.5) · **eindredactie:** Roberto Djaló
**Status:** concept. **Niet publiceren vóór vakinhoudelijke review** door Roberto Djaló (of een door hem aangewezen deskundige). Deze wijziging wordt als concept-PR aangeboden en niet automatisch gemerged.
**Scanbereik:** PubMed via `scripts/actualiteit/scan.py`, alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers (training, voeding, herstel, mentaal, prestatie). Ontdubbeld tegen `main`, open actualiteit-branches en eerdere rapporten.
**Bronnen:** alle 32 PubMed-records lokaal opgehaald door `scripts/actualiteit/haal-bronnen.py` (32 gelezen, 0 mislukt); bij 27 ook de volledige tekst via Europe PMC. Gelezen met Read uit `.scan-actualiteit/bronnen/`, niet via een webtool.
**Resultaat scan:** 32 records (training 14, voeding 4, herstel 6, mentaal 8, prestatie 9; overlap tussen pijlers), alle 32 nog niet in de bibliotheek of in een eerder rapport. Alle 32 zijn beoordeeld: 1 opgenomen, 1 kandidaat, 30 niet opgenomen (10 na lezing van het abstract, 20 op titel en publicatietype). Geen CONFLICT.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## 1. Placebo-effect van cafeïne op sportprestatie — NEW EVIDENCE, TOEGEVOEGD

- **Primaire bron:** Hurst P, Hanssen J, Marticorena F, Schiphof-Godart L, Souza HLR, Marocolo M, Saunders B. *Journal of the International Society of Sports Nutrition* 2026;23(1):2747142. DOI [10.1080/15502783.2026.2747142](https://doi.org/10.1080/15502783.2026.2747142) · [PMID 42897966](https://pubmed.ncbi.nlm.nih.gov/42897966/) · PMC13686187. Bibliografische velden uit het lokale PubMed-record (efetch-XML).
- **Publicatiedatum:** 20 oktober 2026 (online); in PubMed opgenomen op 20 oktober 2026.
- **Actuele status:** gepubliceerd, open access (CC BY); PubMed-publicatietypen Journal Article, Systematic Review, Meta-Analysis, Review. Protocol vooraf geregistreerd bij OSF (doi 10.17605/OSF.IO/W8KY6), met twee gemelde afwijkingen (onder meer: vergelijking met de uitgangsmeting in plaats van met een controlegroep). Geen correcties of commentaren in het PubMed-record.
- **Kernclaims (abstract en volledige tekst gelezen):** 17 studies bij gezonde volwassenen kregen een placebo dat als cafeïne werd aangekondigd. Vergeleken met de uitgangsmeting presteerden ze beter: d = 0,49 (95% BI 0,28 tot 0,69), lage heterogeniteit (I² 21%), predictie-interval 0,01 tot 0,96. Het effect was groter als de onderzoekers niet wisten dat het een placebo was (b = 0,52) en in studies met minder vrouwen (b = −0,93). In de subanalyses vooral effect op ervaren inspanning (RPE), aantal herhalingen, totaal gewicht en tijd tot uitputting; geen significant effect op vermogen en snelheid. De auteurs zien hun schatting in dezelfde orde als die van echte cafeïne in de umbrella review van Grgic 2020 (d 0,16 tot 0,63), en concluderen dat een deel van het cafeïne-effect uit verwachting kan komen.
- **Beperkingen en nuance:** geen enkele studie had een laag risico op vertekening (9 hoog, 8 onduidelijk); toewijzing vaak niet verborgen, onderzoekers in bijna de helft niet geblindeerd. GRADE laag (subanalyses laag tot zeer laag). **Alle studies vergeleken met een uitgangsmeting**, niet met een groep zonder behandeling (volledige tekst, eindnoot 2): een gewennings- of volgorde-effect is dus niet uit te sluiten; dat is mijn lezing, de auteurs noemen het niet als zodanig. 257 deelnemers, mediane leeftijd 23 jaar (19,7 tot 43,0), 82% man, 12 van de 17 studies met getrainde deelnemers. Placebo is niet rechtstreeks met echte cafeïne vergeleken. Alleen Engelstalige, peer-reviewde studies. De bijlagen (supplement) zijn niet gelezen.
- **Waarom opgenomen:** de bibliotheek heeft één cafeïne-record (`cafeine-en-sportprestatie-umbrella-review`, Grgic 2020, rating A), zonder iets over verwachting. Dit is de eerste meta-analyse met een misleidende opzet (placebo aangekondigd als cafeïne). Het spreekt het bestaande record niet tegen: het zegt niet dat cafeïne niet werkt, wel dat verwachting een deel van het waargenomen effect kan verklaren. Dat is een relevante nuance voor de vele 40- tot 70-jarigen die koffie gebruiken vóór de training.
- **Praktische betekenis:** REZA presenteert cafeïne niet als noodzakelijk onderdeel van een training; de basis blijven training, slaap en voeding. Geen gezondheidsclaim, geen advies om cafeïne te gebruiken of te laten.
- **Record:** `placebo-effect-cafeine-sportprestatie-2026`, pijler prestatie (zoals het bestaande cafeïne-record; de scan plaatste het onder voeding), REZA-beoordeling **C** ("beperkt, wisselend of moeilijk vertaalbaar bewijs; bruikbaar als richting, niet als regel"): consistente resultaten met lage heterogeniteit, maar hoog risico op vertekening in alle studies, GRADE laag, vergelijking met uitgangsmeting en een jonge, overwegend mannelijke populatie. Getallen in `summary`, `verdict`, `scale` en `caveat` komen uit het abstract; leeftijd en percentage mannen uit de volledige tekst staan alleen in dit rapport, in het record staat "overwegend jonge, getrainde mannen".
- **Datum laatste verificatie:** 26-10-2026 (volledige tekst) · **Reviewer:** Claude (Opus 5.5) · **Expertreview nodig:** ja.

**Geen CONFLICT** met `cafeine-en-sportprestatie-umbrella-review`; dat record blijft ongewijzigd. De eindredactie kan overwegen in de `limitation` van dat record naar dit record te verwijzen; dat is in deze PR niet gedaan.

---

## Kandidaten

Niet opgenomen, maar mogelijk waardevol na een besluit van de eindredactie.

| PMID | Onderwerp | Waarom kandidaat en niet opgenomen |
| --- | --- | --- |
| PMID 42902420 | Xi 2026, mediterraan voedingspatroon en risico op sarcopenie (dosis-respons-meta-analyse van 7 observationele studies, 9.709 deelnemers; BMC Nutrition) | Hoge trouw aan het mediterrane dieet ging samen met minder sarcopenie (OR 0,81; 95% BI 0,71 tot 0,92), lineair dosis-responsverband (OR 0,873 per eenheid), I² 70,2%. De bibliotheek heeft nog geen record over een voedingspatroon en spiermassa. Niet opgenomen: alleen observationeel (3 cohort-, 4 dwarsdoorsnedestudies), dus geen oorzakelijk verband; grote heterogeniteit; de sterkste effecten in kleine studies (OR 0,34 bij n < 1000); zoekdatum juli 2025; geen GRADE in het abstract; de auteurs vragen zelf om prospectieve studies en RCT's. Alleen het abstract is gelezen (volledige tekst is lokaal beschikbaar). Als Roberto een record wil: rating C of D, met nadruk op "samenhang, geen bewijs van effect". |

---

## Gelezen, niet opgenomen

**Abstract gelezen:**

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| PMID 42909756 | Liang 2026, koudwaterdompeling na inspanning, umbrella review met overlapcorrectie (14 reviews; Sports Medicine – Open) | Bevestigt de formulering die op 20 oktober na akkoord van Roberto in de koudwaterrecords is gezet: alleen spierpijn op korte termijn het meest consistent (SMD −1,04 tot −0,37), maar die reviews overlappen sterk (CCA 15,03%); prestatie en biochemische uitkomsten wisselend; temperaturen en duur "should not be interpreted as an optimized prescription". AMSTAR 2 laag in 2 en kritiek laag in 12 reviews. Zesde bron over koudwaterdompeling zonder nieuwe kernclaim; zie "Geen wijziging nodig". |
| PMID 42903128 | Varovic 2026, belasting en groei van spiervezels (8 studies, 195 deelnemers; meta-regressie) | Alle vergelijkingen tussen belastingen met een betrouwbaarheidsinterval over nul; de auteurs noemen de resultaten voorlopig. Bevestigt de bestaande records over lage en hoge belasting (vergelijkbare spiergroei); niets nieuws voor de praktijk. |
| PMID 42903080 | Zhang 2026, snelheidsverlies per set en sprong- en sprintprestatie (12 RCT's, getrainde populaties) | Lager snelheidsverlies gaf een klein voordeel (g = 0,29). Getrainde sporters en uitkomsten (sprong, sprint) buiten de kern van de doelgroep; `velocity-loss-thresholds-krachttraining` dekt het onderwerp. |
| PMID 42908849 | Zhang 2026, krachttraining en ontstekingsmarkers bij volwassenen met hiv (15 trials) | Patiëntengroep; alle ontstekingsmarkers onbeslist, zekerheid zeer laag. Past bij de conclusie van `training-ontstekingsmarkers-ouderen-umbrella-2026`. |
| PMID 42921532 | Song 2026, trainingsdosis en executieve functies bij lichte cognitieve stoornis (NMA, 38 studies, 60+) | Patiëntengroep (MCI, 60 jaar en ouder); zekerheid laag tot matig; `bewegen-en-cognitief-functioneren-boven-50` dekt de algemene vraag. |
| PMID 42907881 | Hattori 2026, ACTN3-genvariant en spiermassa (34 cohorten, 9.496 deelnemers) | Zeer klein verband (SMD −0,08), alleen in één genetisch model; niet te vertalen naar training of begeleiding. |
| PMID 42920442 | Zhang 2026, training volgens ACSM-aanbevelingen bij ouderen met sarcopenie (meta-analyse van RCT's) | Patiëntengroep (sarcopenie); bevestigt `krachttrainingsvoorschrift-sarcopenie-ouderen` en `progressieve-krachttraining-ouderen-fysiek-functioneren`. |
| PMID 42908643 | Liu 2026, trainingsvorm en -dosis en bloedvetten bij diabetes type 2 (NMA, 70 RCT's) | Patiëntengroep; uitkomst (triglyceriden, LDL) valt buiten de vijf pijlers. Bestaande diabetes-records dekken training bij type 2. |
| PMID 42923038 | Cheng 2026, oefentherapie in water en bloeddruk bij ouderen met hypertensie (4 RCT's, 123 deelnemers) | Zeer kleine basis (vier trials); patiëntengroep. Bestaande bloeddrukrecords (netwerk-meta-analyses) zijn veel breder. |
| PMID 42898349 | Fan 2026, dans en cognitieve en psychische gezondheid (22 studies, 4 tot 94 jaar) | Narratieve synthese zonder meta-analyse, alle leeftijden door elkaar, resultaten volgens de auteurs niet consistent. |

**Op titel en publicatietype afgewezen:**

- Klinische patiëntengroepen of behandeling: PMID 42893986 (eHealth bij MASLD), PMID 42894294 (Baduanjin bij klinische aandoeningen, umbrella), PMID 42895360 (post-COVID-19), PMID 42896716 (COPD), PMID 42896962 (slikstoornis na beroerte), PMID 42898471 (sarcopenie bij interstitiële longziekte), PMID 42898614 (revalidatie bij ECMO), PMID 42904129 (motorische verbeelding bij pijn na beroerte), PMID 42907815 (training en kwaliteit van leven bij kanker), PMID 42911355 (beeldvorming bij blaaskanker), PMID 42919125 (sarcopenie en urine-incontinentie), PMID 42921023 (schizofrenie), PMID 42923030 (intraveneus ijzer bij hartfalen), PMID 42923358 (training bij interstitiële longziekte).
- Geen synthese van effecten (bibliometrisch, scoping of meetinstrument): PMID 42897650 (watertherapie bij hart- en vaatziekten, bibliometrisch), PMID 42909333 (sarcopene obesitas, scoping review), PMID 42920374 (handdynamometer enkelkracht, COSMIN), PMID 42922869 (traditionele Chinese geneeskunde bij depressie, bibliometrisch).
- Buiten de doelgroep of de scope: PMID 42897589 (AI-voorspelling van moedersterfte), PMID 42920613 (traditionele Chinese oefenvormen bij studenten).

---

## Geen wijziging nodig

- Koudwaterdompeling (`koudwaterdompeling-versus-passief-herstel-prestatie`, `koudwaterdompeling-herstel-adaptatie-umbrella-2026`, `koudwaterdompeling-herstel-fysieke-prestatie-herzien`, `koudwaterdompeling-vergelijking-herstelmethoden`): CHECKED — NO MATERIAL CHANGE (PMID 42909756). Liang 2026 ondersteunt de op 20 oktober aangepaste tekst ("een vaste temperatuur of duur is niet aangetoond"). Kanttekening: Liang vindt de prestatie-uitkomsten wisselend en afhankelijk van meetmoment en vergelijking; de bestaande records noemen per meetmoment een beter spiervermogen. Dat is geen tegenspraak (Liang ontkent die tijdsgebonden bevindingen niet), maar wel een reden om ze niet ruimer te formuleren dan nu. Alleen het abstract van Liang is gelezen; een volledige tekst was niet lokaal beschikbaar.
- Cafeïne (`cafeine-en-sportprestatie-umbrella-review`): CHECKED — NO MATERIAL CHANGE; aangevuld met het nieuwe record (PMID 42897966).
- Lage versus hoge belasting (`lage-versus-hoge-belasting-musculaire-adaptaties-2016`, `lage-versus-hoge-belasting-kracht-hypertrofie-2017`, `belasting-effecten-hypertrofie-krachttoename-netwerk-meta-analyse`): CHECKED — NO MATERIAL CHANGE (PMID 42903128).
- Snelheidsverlies (`velocity-loss-thresholds-krachttraining`): CHECKED — NO MATERIAL CHANGE (PMID 42903080).
- Ontstekingsmarkers (`training-ontstekingsmarkers-ouderen-umbrella-2026`): CHECKED — NO MATERIAL CHANGE (PMID 42908849).

## Voor de eindredactie

- `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` in `src/data/studies.ts` staan nog op 2026-10-20 en 2026.10.20; volgens de opdracht zijn alleen records en rapport gewijzigd. Bij de merge beide op de mergedatum zetten, anders krijgt het nieuwe record geen NIEUW-label (de verwachte versie staat ook in `src/app/api/evidence/route.test.ts`).
- De vaste bibliotheektelling in vijf testbestanden is van 171 naar 172 gezet (en de telling buiten PR #2 van 159 naar 160), omdat de opname die tests anders laat falen.
- Beslispunten: (1) rating C voor het nieuwe record, of D als de eindredactie de vergelijking met de uitgangsmeting zwaarder laat wegen; (2) de kandidaat over het mediterrane voedingspatroon (PMID 42902420): wel of geen record.
- Er is geen reviewer, reviewdatum of akkoord namens Roberto ingevuld.

## Versie

172 records (was 171). `npx tsc --noEmit` schoon; tests 305/305. `npx eslint` kon in deze omgeving niet worden gedraaid (geen toestemming voor het commando); graag in de PR-controle meenemen.
