# Actualiteitenronde — REZA Health, evidence library (inhaalronde)

**Scandatum:** 23 september 2026 (inhaalronde; de reguliere ronde van maandag 21 september is niet uitgevoerd)
**Reviewer:** Claude (Opus 5.5)
**Status:** concept. **Niet publiceren vóór vakinhoudelijke review** door Roberto Djaló (of een door hem aangewezen deskundige). Deze branch wordt als PR aangeboden en niet automatisch gemerged.
**Scanbereik:** PubMed E-utilities (esearch/efetch), Entrez-datum 2026/09/14 t/m 2026/09/23. Alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers (training, voeding, herstel, mentaal, prestatie). Script: `pubmed_scan.py` (release-evidence/opus-qa-20260923).
**Resultaat scan:** 55 unieke records (training 17, voeding 7, herstel 15, mentaal 10, prestatie 13; overlap tussen pijlers). Alle 55 titels en abstracts zijn beoordeeld; twee zijn toegevoegd.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## 1. Valpreventie op maat bij thuiswonende ouderen (Cochrane-update) — TOEGEVOEGD

- **Bron:** Swarnalatha C, Wood L, Newell P, Clark CE, Adedire O, Clemson L, Sherrington C, Lamb SE. *Cochrane Database of Systematic Reviews* 2026;9:CD012221. DOI [10.1002/14651858.CD012221.pub3](https://doi.org/10.1002/14651858.CD012221.pub3) · PMID [42764178](https://pubmed.ncbi.nlm.nih.gov/42764178/)
- **Vraag en design:** helpen multifactoriële (op maat, per risicofactor) en meervoudige (voor iedereen dezelfde onderdelen) interventies om vallen te voorkomen? Cochrane systematische review met meta-analyse, update.
- **Populatie:** 110 RCT's, 48.919 thuiswonende mensen van 60 jaar en ouder. Mensen met een beroerte of de ziekte van Parkinson uitgesloten.
- **Bevinding:** multifactorieel versus gebruikelijke zorg: mogelijk minder valpartijen (rate ratio 0,76; 95% BI 0,67 tot 0,87) en minder herhaald vallen (RR 0,87), lage zekerheid; weinig of geen effect op het risico om überhaupt te vallen. Geen extra voordeel ten opzichte van voorlichting; ten opzichte van oefenen onzeker. Meervoudige programma's: weinig of geen effect op het aantal valpartijen.
- **Beperkingen:** meestal lage zekerheid (risico op vertekening, I² = 92% voor aantal valpartijen).
- **Praktische betekenis:** training voor kracht en balans blijft de kern; een uitgebreid programma op maat is niet vanzelf beter dan goed oefenen. Beoordeling van medische valrisicofactoren hoort bij de huisarts.
- **Record:** `valpreventie-multifactoriele-interventies-cochrane-2026`, pijler prestatie, REZA-beoordeling **B** (Cochrane-kwaliteit, maar lage zekerheid en geen voordeel boven oefenen).
- **Controledatum:** 23-09-2026 · **Expertreview nodig:** ja (gezondheidsclaim bij ouderen).

## 2. Training en botgezondheid van onderarm en pols bij vrouwen — TOEGEVOEGD

- **Bron:** Reverte-Pagola G, Gil-Delgado JL, Wing D, Sañudo B. *Current Osteoporosis Reports* 2026;24(1):40. DOI [10.1007/s11914-026-00988-9](https://doi.org/10.1007/s11914-026-00988-9) · PMID [42771253](https://pubmed.ncbi.nlm.nih.gov/42771253/)
- **Vraag en design:** verbetert oefenen de botuitkomsten van arm en pols bij vrouwen, en maakt soort of intensiteit uit? Systematische review met meta-analyse van gecontroleerde studies.
- **Populatie:** 26 studies, 1.880 vrouwen; het abstract noemt geen specifieke leeftijdsgroep.
- **Bevinding:** gemiddeld positief effect (SMD 1,05; 95% BI 0,68 tot 1,43), maar I² = 91% en voorspellingsinterval −0,96 tot 3,06. Gecombineerde en dynamische gewichtdragende programma's en hoge/matig hoge intensiteit kwamen gunstig uit in verkennende analyses.
- **Beperkingen:** zeer lage GRADE-zekerheid (DXA-botdichtheid distale radius); alleen tussenuitkomsten, geen breuken; intensiteitsindeling per modaliteit niet onderling vergelijkbaar; auteurs noemen de analyses hypothesevormend.
- **Praktische betekenis:** aanwijzing, geen regel. We beloven geen preventie van polsbreuken.
- **Record:** `training-botgezondheid-onderarm-vrouwen-2026`, pijler training, REZA-beoordeling **C**.
- **Controledatum:** 23-09-2026 · **Expertreview nodig:** ja.

---

## Beoordeeld, niet toegevoegd

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| 42765482 | Wang 2026, creatine + krachttraining, three-level meta-analyse | Herhaalt wat bestaande creatine-records al dekken; de leeftijdsbevinding is verkennend. Geen toevoeging om alleen de bibliotheek te vergroten. |
| 42761190 | Lin 2026, creatine bij vrouwen | Beperkte meerwaarde naast bestaande records; heterogene uitkomsten. Kandidaat voor een latere ronde na lezing van de volledige tekst. |
| 42741013 | Wang 2026, mind-body oefenvormen en depressieve klachten bij ouderen (NMA) | Weinig trials per vergelijking, onzekere rangordes, klinische framing (depressie). Past niet binnen educatie zonder diagnose/behandeling. |
| 42752819 | Komm 2026, krachttraining en hypertrofie bij kinderen | Buiten de doelgroep (40–70 jaar). |
| 42773281 | Nagatani 2026, clusterset-configuraties en bewegingssnelheid | Nichevraag voor prestatiesport; geen praktische meerwaarde voor de doelgroep. |
| 42738987 | Lee 2026, ashwagandha naast krachttraining | Supplementclaim met beperkte evidence; REZA adviseert hier niet over. |
| 42754260, 42742033, 42757634 e.a. | Cochrane-reviews hartrevalidatie, cardiotraining na beroerte, NMES bij dialyse | Klinische patiëntpopulaties; valt onder behandeling, niet onder educatie. |
| Overige | Stamceltherapie, dysfagie, oncologie, urologie, pediatrie, AGA-leverrichtlijn, bibliometrie | Buiten de vijf pijlers of buiten de doelgroep. |

---

## Correcties bestaande records in deze ronde

Methode: alle 165 bestaande abstracts integraal opgehaald via efetch (`all-abstracts.json`, 161 met abstract). Per record zijn getallen in samenvatting en oordeel vergeleken met het abstract (`numeric_audit.py`, uitkomst `numeric-audit-v2.txt`). Afwijkingen zijn met de hand gecontroleerd.

**Herschreven naar het abstract (16 records, via `h2a_updates.py`):** krachttraining-lichaamssamenstelling-overgewicht-levensloop, krachttraining-vetpercentage-vetmassa-vetvrije-massa, fysieke-activiteit-sterfte-hart-vaatziekten-overzicht, bayesian-network-meta-analyse-kracht-hypertrofie, slaap-sporters-beperking-oorzaken-gevolgen, acute-koolhydraatinname-duurprestatie, wekelijkse-trainingsfrequentie-krachttoename-2018, creatine-vetvrije-massa-kracht-botdichtheid-postmenopauzaal, krachttraining-dieet-vetverlies-rustmetabolisme, umbrella-review-hypertrofie-variabelen, krachttraining-hba1c-type-2-diabetes-modererend-effect (formulering "volwaardige eerstelijnsoptie" verwijderd: behandelclaim), eiwitinname-caloriebeperking-magere-sporters-2014, wekelijks-setvolume-krachttoename-2017, lage-versus-hoge-belasting-kracht-hypertrofie-2017, menstruatiecyclus-geen-invloed-krachtprestatie-umbrella, acute-koolhydraatinname-krachttrainingsprestatie.

**Getalcorrecties na de numerieke controle (5 records):**

| Record | Was | Nu (volgens abstract) |
| --- | --- | --- |
| `eiwitbehoefte-sporters-optimale-adaptatie` (Phillips & Van Loon 2011, PMID 22150425) | 1,2-2,0 g/kg/dag; 0,3 g/kg per maaltijd | 1,3-1,8 g/kg/dag over 3-4 maaltijden; tot 1,8-2,0 bij energietekort. Claim per maaltijd verwijderd (niet in abstract). |
| `optimale-vetverliesfase-krachtgetrainde-sporters` (Ruiz-Castellano 2021, PMID 34579132) | tekort 300-500 kcal; 2,3-3,1 g/kg vetvrije massa | 0,5-1,0% gewichtsverlies per week; 2,2-3,0 g/kg lichaamsgewicht; 0,40-0,55 g/kg per maaltijd; koolhydraten 2-5 g/kg. (De oude getallen horen bij een andere review, Helms 2014, die apart in de bibliotheek staat.) |
| `acsm-progressiemodellen-krachttraining-2009` (PMID 19204579) | 60% / 80% / 85% 1RM per trainingsstatus | 1-12RM geperiodiseerd, nadruk op 1-6RM, 3-5 min rust (abstract). De percentages staan niet in het abstract. |
| `dosis-respons-krachttraining-type-2-diabetes-2023` (Su 2023, PMID 37818093) | 6-10 herhalingen | 8-10 herhalingen per set |
| `krachttraining-fysieke-fitheid-kinderen-adolescenten-umbrella` (Lesinski 2020, PMID 32757164) | 6-18 jaar | tot en met 18 jaar (abstract: ≤ 18 jaar) |

**Resterende signalen (menselijke controle tegen volledige tekst nodig, geen blokkade):** WHO 2020 (27,5% haalt richtlijn niet), belastingsadvies-herhalingscontinuum (8-12 reps), koudwaterdompeling (11-15 °C, 10-15 min), belang-slaap (7-9 uur), cafeïne-umbrella (3-6 mg/kg). Deze getallen staan niet in het abstract; waarschijnlijk wel in de volledige tekst. Vier overige signalen zijn afronding of notatie (25 jaar/79% mannen, p-waarden, 10.000 stappen). Zes records hebben geen PubMed-abstract (twee daarvan zijn de nieuwe records, handmatig gecontroleerd).

Eerder in deze QA-ronde (branch `opus/production-qa-20260923`, niet deze branch): 18 bibliografische correcties en 2 records ingetrokken (een verkapte dubbeling en een record waarvan de bron niet klopte), met redirects.

## Versie

`LIBRARY_LAST_UPDATED` 2026-09-23 · `EVIDENCE_PUBLICATION_VERSION` 2026.09.23 · 167 records. Tests 199/199, `tsc --noEmit` schoon.
