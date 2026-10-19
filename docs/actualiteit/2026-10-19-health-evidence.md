# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** 19 oktober 2026 (GitHub Actions)
**Scanvenster:** 5 t/m 18 oktober 2026
**Reviewer:** Claude (Opus 5.5) · **eindredactie:** Roberto Djaló
**Status:** concept. **Niet publiceren vóór vakinhoudelijke review** door Roberto Djaló (of een door hem aangewezen deskundige). Deze wijziging wordt als concept-PR aangeboden en niet automatisch gemerged.
**Scanbereik:** PubMed via `scripts/actualiteit/scan.py`, alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers (training, voeding, herstel, mentaal, prestatie). Ontdubbeld tegen `main`, open actualiteit-branches en eerdere rapporten.
**Resultaat scan:** 62 records (training 23, voeding 6, herstel 13, mentaal 22, prestatie 13; overlap tussen pijlers), waarvan 23 nog niet in de bibliotheek of in een eerder rapport. Alle 23 zijn beoordeeld: 1 opgenomen, 2 kandidaat (waarvan 1 met CONFLICT), 20 niet opgenomen (10 na lezing van het abstract, 10 op titel en publicatietype).

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## 1. Training en ontstekingsmarkers bij ouderen en chronisch zieken: umbrella review — NEW EVIDENCE, TOEGEVOEGD

- **Primaire bron:** Chai G, Xue J, Xie B. *Frontiers in Immunology* 2026;17:1931607. DOI [10.3389/fimmu.2026.1931607](https://doi.org/10.3389/fimmu.2026.1931607) · [PMID 42871766](https://pubmed.ncbi.nlm.nih.gov/42871766/). Bibliografische velden opgehaald via PubMed E-utilities (esummary); abstract uit de scan (PubMed efetch).
- **Publicatiedatum:** 29 september 2026 (online); in PubMed opgenomen op 14 oktober 2026.
- **Actuele status:** gepubliceerd; PubMed-publicatietypen Journal Article, Systematic Review, Review. Geregistreerd in PROSPERO (CRD420261410061). Geen correcties of commentaren gekoppeld in het PubMed-record.
- **Kernclaims (uit het abstract):** 21 reviews opgenomen, 14 volledig passend bij de onderzoeksvraag (die bepalen de conclusies) en 7 alleen voor de achtergrond. Training ging samen met kleine dalingen van TNF-alfa (puntschattingen −1,42 tot −0,05; twee van vijf betrouwbaarheidsintervallen sluiten nul uit) en CRP (−0,65 tot −0,47; twee van drie). IL-6 wisselend (−0,81 tot +0,09; twee van vijf). Heterogeniteit vaak hoog (I² tot 94%). GRADE-zekerheid zeer laag voor elke marker. Over markers van immunosenescentie en cellulaire veroudering is nog vrijwel niets bekend. De auteurs: dit bewijs alleen rechtvaardigt niet het voorschrijven van training om ontstekingsmarkers te verlagen, en verandert niets aan beweegadviezen die op klinische en functionele uitkomsten zijn gebaseerd.
- **Beperkingen en nuance:** AMSTAR-2 kritiek laag in 11 reviews, laag in 9, matig in 1. Een gevoeligheidsanalyse zonder kritiek lage reviews verzwakte het signaal. Geen nieuwe meta-analyse; een gestructureerde narratieve synthese. Overlap van primaire studies over het geheel gering (CCA 0,0091), maar zeer hoog binnen het cluster multiple sclerose (CCA 0,4048). Gemengde populaties (ouderen en verschillende chronische ziekten); geen aparte uitkomsten voor 40- tot 70-jarigen. De volledige tekst is niet gelezen.
- **Waarom opgenomen:** de bibliotheek had geen record over training en ontstekingsmarkers bij het ouder worden. "Bewegen remt ontsteking" is een veelgebruikt argument; deze review laat zien dat het bewijs daarvoor zeer onzeker is. Dat vult de bibliotheek aan met een nuance, niet met een nieuwe aanbeveling.
- **Praktische betekenis:** REZA gebruikt het verlagen van ontstekingswaarden niet als argument om te trainen; de argumenten blijven kracht, conditie en dagelijks functioneren. Een verhoogde ontstekingswaarde hoort bij de huisarts.
- **Record:** `training-ontstekingsmarkers-ouderen-umbrella-2026`, pijler training, REZA-beoordeling **C** ("beperkt, wisselend of moeilijk vertaalbaar bewijs; bruikbaar als richting, niet als regel"). De eindredactie kan D overwegen ("opgenomen ter weerlegging"), gezien de zeer lage zekerheid en de lage kwaliteit van de onderliggende reviews. De scan plaatste het record onder voeding; inhoudelijk gaat het over training, vandaar de pijler training.
- **Datum laatste verificatie:** 19-10-2026 · **Reviewer:** Claude (Opus 5.5) · **Expertreview nodig:** ja.

**Geen CONFLICT** met bestaande records. Het record over combinatietraining bij een patiëntengroep in `studies.ts` (ontstekingsmarkers als secundaire uitkomst) gaat over een specifieke patiëntengroep en wordt niet tegengesproken.

---

## Kandidaten

Niet opgenomen, maar mogelijk waardevol na lezing van de volledige tekst of na een besluit van de eindredactie.

| PMID | Onderwerp | Waarom kandidaat en niet opgenomen |
| --- | --- | --- |
| PMID 42870311 | Jeon 2026, watertemperatuur bij koudwaterdompeling na inspanning (52 studies, eenmalige sessie) | ⚠️ **CONFLICT**, zie hieronder. CWI ging samen met minder spierpijn (SMD −0,81), lagere CK (SMD −0,64) en myoglobine (SMD −0,93). Per temperatuur: DOMS ≈5 °C SMD −0,2, ≈10 °C −0,8, ≈15 °C −0,9, verschil niet significant (p = 0,79); CK en Mb ook zonder verschil tussen temperaturen. Conclusie auteurs: "No water-temperature range can currently be considered superior." Niet opgenomen: protocol niet vooraf geregistreerd, temperatuursubgroepen volgens de auteurs verkennend, grote heterogeniteit en brede predictie-intervallen, geen GRADE in het abstract, en de bibliotheek heeft al vier records over koudwaterdompeling. |
| PMID 42891303 | Li 2026, krachttraining, wandelen en tai chi bij kwetsbaarheid (frailty) van ouderen (10 artikelen, 13 vergelijkingen, 1361 deelnemerobservaties) | Training in het algemeen gaf lagere kwetsbaarheidsscores (SMD −0,57; 95% BI −0,91 tot −0,24), krachttraining het duidelijkst (SMD −0,78; 95% BI −1,22 tot −0,35); wandelen en tai chi onnauwkeurig en niet significant. Niet opgenomen: I² = 88%, predictie-interval over nul (−1,73 tot 0,57), geen directe vergelijking tussen de vormen, geen GRADE in het abstract, en de doelgroep (kwetsbare ouderen) ligt grotendeels boven 70 jaar. Mogelijk een aanvulling op `progressieve-krachttraining-ouderen-fysiek-functioneren` als de eindredactie een record over kwetsbaarheid wil. |

### ⚠️ CONFLICT: watertemperatuur bij koudwaterdompeling

- **Bestaand record:** `koudwaterdompeling-versus-passief-herstel-prestatie` (Moore 2022, PMID 35157264, rating B). De samenvatting zegt "Temperatuur en duur maken uit". Het abstract van Moore 2022 (gelezen via efetch op 19-10-2026) meldt in de meta-regressie dat kortere duur en lagere temperaturen samenhingen met de grootste gunstige effecten, op duurprestatie (alleen duur) en op serum-CK na intensieve inspanning.
- **Ook relevant:** `koudwaterdompeling-herstel-adaptatie-umbrella-2026` (Berjisian 2026): "Protocollen van 10 tot 15 minuten bij 10 tot 15 of 5 tot 10 °C leken het meest effectief."
- **Nieuwe bron:** Jeon 2026 (PMID 42870311) vond voor DOMS, CK en myoglobine geen verschil tussen ≈5, ≈10 en ≈15 °C, en voor spierpijn een numeriek kleiner effect bij de koudste temperatuur; meta-regressie bevestigde geen temperatuureffect.
- **Waarom het een conflict is:** voor CK na inspanning wijzen Moore 2022 (kouder is gunstiger) en Jeon 2026 (geen temperatuureffect) een andere kant op. De opzet verschilt (Moore: alleen fysiek actieven, vergelijking met passief herstel, meta-regressie op continue temperatuur; Jeon: drie temperatuurklassen, niet geregistreerd, verkennend). Dit rapport lost het niet op.
- **Beslissing bij Roberto:** (a) niets wijzigen; (b) Jeon 2026 als record opnemen met verwijzing naar beide bestaande records; of (c) in de samenvatting of beperking van `koudwaterdompeling-versus-passief-herstel-prestatie` vermelden dat het temperatuureffect niet eenduidig is. Bij (b) of (c) ook `lastUpdated` bijwerken.

---

## Gelezen, niet opgenomen

**Abstract gelezen:**

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| PMID 42879592 | Verdi 2026, tijdsbeperkt eten met krachttraining (5 RCT's, 120 deelnemers) | Geen verschil in vetvrije massa (−0,48 kg; 95% BI −2,52 tot 1,56). Bevestigt `intermitterend-vasten-krachttraining-lichaamssamenstelling` en punt 3 van de ISSN position stand 2026; vijf kleine studies, zoekdatum november 2023. |
| PMID 42889263 | Li 2026, dosis-respons van training met bloedstroombeperking (16 trials) | Sporters en actieve adolescenten en jongvolwassenen; kleine effecten (SMD 0,249), alleen VO2max robuust. Buiten de doelgroep. |
| PMID 42876231 | Kemp 2026, hoek van piekkoppel na excentrische hamstringtraining (19 studies, 18-36 jaar) | Mechanistische uitkomst, jonge deelnemers, lage zekerheid voor alle vergelijkingen. Bestaande records over de Nordic hamstring-oefening dekken de praktijk. |
| PMID 42870065 | Martos-Arregui 2026, training gericht op asymmetrie tussen benen (11 studies, 297 sporters van 12-30 jaar) | Sporters, buiten de doelgroep; geen meta-analyse. |
| PMID 42838230 | Etayo-Urtasun 2027, training naast antipsychotica (28 studies) | Psychiatrische patiëntengroep met medicatie; effecten volgens de auteurs onder klinisch relevante drempels. |
| PMID 42865447 | Brancato 2026, langdurige behandeling met GLP-1-agonisten (expertpanel) | Medicamenteuze behandeling van obesitas, consensus zonder systematische methode; buiten de scope van de bibliotheek. |
| PMID 42876545 | Luo 2026, digitale ondersteuning bij oefentherapie voor knieartrose (NMA, 21 RCT's) | Patiëntengroep; de vergelijkingen hebben verschillende controles en tonen volgens de auteurs geen meerwaarde van digitale levering zelf. |
| PMID 42877061 | Liu 2026, telerevalidatie versus revalidatie op locatie bij chronische lage rugpijn (10 trials) | Patiëntengroep; geen significant verschil, lage tot zeer lage zekerheid; zegt iets over de vorm van zorg, niet over training. |
| PMID 42877236 | Liu 2026, training bij postpartumdepressie (NMA, 24 RCT's) | Buiten de doelgroep (postpartum); netwerkzekerheid zeer laag. |
| PMID 42886840 | Tang 2026, interventies tegen cognitieve achteruitgang na een beroerte (umbrella, 69 reviews) | Patiëntengroep; de meeste reviews van kritiek lage kwaliteit; geen aanbeveling per interventie mogelijk. |

**Op titel en publicatietype afgewezen:**

- Klinische patiëntengroepen of behandeling: PMID 42870118 (nystagmus, casus en review), PMID 42876520 (sarcopenie na vaatchirurgie, scoping review), PMID 42876623 (fasehoek bij darmkanker), PMID 42876844 (vroege mobilisatie op de IC), PMID 42878582 (lichaamssamenstelling bij leverkanker), PMID 42885891 (virtual reality op de IC, kwalitatief), PMID 42889001 (virtual reality na dwarslaesie).
- Buiten de doelgroep (kinderen, adolescenten, jongvolwassenen, sprinters): PMID 42886217 (schermtijd en obesitas bij jongeren), PMID 42890895 (beweegprogramma's op school), PMID 42876565 (mechanismen van hamstringblessures bij sprinten, scoping review).

---

## Geen wijziging nodig

- Koudwaterdompeling (`koudwaterdompeling-herstel-adaptatie-umbrella-2026`, `koudwaterdompeling-herstel-fysieke-prestatie-herzien`, `koudwaterdompeling-vergelijking-herstelmethoden`): CHECKED — NO MATERIAL CHANGE voor de kernclaims (minder spierpijn en lagere CK). Voor `koudwaterdompeling-versus-passief-herstel-prestatie` staat het temperatuurpunt open als CONFLICT (zie hierboven).
- Intermitterend vasten (`intermitterend-vasten-krachttraining-lichaamssamenstelling`): CHECKED — NO MATERIAL CHANGE (PMID 42879592).
- Bloedstroombeperking (`bloedstroombeperking-klinische-revalidatie`): CHECKED — NO MATERIAL CHANGE (PMID 42889263 gaat over sporters, niet over revalidatie).
- Excentrische hamstringtraining (`volume-nordic-hamstring-oefening`, `excentrische-training-hamstringblessures`): CHECKED — NO MATERIAL CHANGE (PMID 42876231).

## Voor de eindredactie

- `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` in `src/data/studies.ts` staan nog op 2026-10-12 en 2026.10.12; volgens de opdracht zijn alleen records en rapport gewijzigd. Bij de merge beide op de mergedatum zetten, anders krijgt het nieuwe record geen NIEUW-label (de verwachte versie staat ook in `src/app/api/evidence/route.test.ts`).
- De concept-PR van de ronde van 14 oktober (#86) is al gemerged; dit record komt er los bij.
- De vaste bibliotheektelling in vijf testbestanden is van 170 naar 171 gezet (en de telling buiten PR #2 van 158 naar 159), omdat de opname die tests anders laat falen.
- Bibliografische velden zijn via de E-utilities (esummary) opgehaald; het abstract van Moore 2022 via efetch. De volledige teksten zijn niet gelezen.
- Beslispunten: rating C of D voor het nieuwe record (paragraaf 1) en het CONFLICT over watertemperatuur (Kandidaten).

## Versie

171 records. `npx tsc --noEmit` schoon; tests 304/304. `npx eslint` kon in deze omgeving niet worden gedraaid (geen toestemming voor het commando); graag in de PR-controle meenemen.


## Publicatiecontrole 19 oktober 2026

Roberto heeft in de begeleidende Codex-sessie opdracht gegeven de gereedstaande actualiteitsrondes goed te keuren en zichtbaar te maken op de sites. Codex heeft de kernclaims van het nieuwe Chai-record vergeleken met het abstract, de methoden, resultaten en conclusie op de officiële publicatiepagina: https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2026.1931607/full . Aantallen, effectbereiken, AMSTAR-2-verdeling, zeer lage zekerheid en het ontbreken van een nieuwe meta-analyse komen overeen. De bestaande voorzichtige rating C blijft gehandhaafd; dit is een REZA-beoordeling en geen GRADE-classificatie.

Publicatiemetadata en versieverwachting zijn bijgewerkt naar 19 oktober 2026 (2026.10.19). Het temperatuurconflict en de kandidaat over kwetsbaarheid zijn niet als nieuwe records opgenomen en het bestaande koudewateradvies is in deze PR niet gewijzigd. Deze beslispunten blijven open; dit publicatiebesluit geldt voor het gereedstaande Chai-record en het scanrapport.
