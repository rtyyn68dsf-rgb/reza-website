# Actualiteitenronde: REZA Health, evidence library

**Rondedatum:** maandag 21 december 2026. Handmatige ronde in een Claude-sessie (terugvaloptie uit `docs/actualiteitstoets.md`).
**Aanleiding:** Roberto koos drie onderzoeken uit de weekradar van Yin Yang Health en gaf akkoord om ze in deze bibliotheek op te
nemen. De vaste PubMed-scan is daarna alsnog gedraaid en beoordeeld, zodat de ronde de hele week dekt.
**Scanvenster:** 14 tot en met 21 december 2026 (`scripts/actualiteit/scan.py --bank health --van 2026-12-14 --tot 2026-12-21`).
**Reviewer (inhoudelijke controle):** Claude (Opus 5.5). **Eindredactie:** Roberto Djaló: akkoord op opname van de drie
onderzoeken op 21 december 2026; de recordteksten zelf heeft hij op dat moment nog niet gelezen (review in de PR).
**Uitkomst:** 41 nieuwe PubMed-records. **3 opgenomen** (NEW EVIDENCE), waarvan 1 een **CONFLICT** gaf met een bestaand
record; dat is na besluit van Roberto herzien (§3). 3 kandidaten, de rest afgewezen of zonder materiële wijziging.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Scan en lezing

- PubMed: 41 records, alle 41 nieuw ten opzichte van de repository. Alle titels getrieerd.
- De drie opgenomen publicaties zijn in **volledige tekst** gelezen (PubMed Central); van de supplementen is niets gelezen.
- Van 19 andere records is het abstract gelezen (§4 tot en met §6). De overige 19 zijn op titel afgewezen.
- `haal-bronnen.py` is niet gedraaid. Van de drie opgenomen publicaties is het PubMed-record (XML) apart opgehaald:

| PMID | Bytes (XML) | SHA-256 | Volledige tekst |
| --- | --- | --- | --- |
| 43194899 | 20638 | `757a5ba3e31bacf2aea9c125a833a36a1318d8ef5a072f5c09fbca6f74ac636c` | PMC13869586 |
| 43195105 | 39701 | `da53bdfb43459dc1b37652c1e4ae1512b5adc2656825e8ddc9099de1dc12f6f9` | PMC13870161 |
| 43194927 | 48502 | `136fc13586ea017393d2e881b15e877ce150874179ce74f4ac3711cedbe122a1` | PMC13869603 |

## 2. Opgenomen (NEW EVIDENCE)

### PMID 43194899: rust tussen sets en maximale kracht

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43194899/ (Men M, Wang D, Tian S, Xiong Z, *Frontiers in Physiology*
   17:2032957, 2026, doi 10.3389/fphys.2026.2032957; PROSPERO CRD420261503333).
2. **Datum:** e-publicatie 1 december 2026, PubMed 16 december 2026. 3. **Status:** gepubliceerd; systematische review met
   meta-analyse van gerandomiseerde studies (RoB 2, GRADE).
4. **Kernclaims:** 21 trials, 10 in minstens één meta-analyse. 1RM bovenlichaam g 0,12 (95% BI −0,60 tot 0,85; 4 trials, n = 88),
   onderlichaam g 0,23 (95% BI −0,36 tot 0,81; 8 trials, n = 165). Gelijkwaardigheid niet aangetoond.
5. **Beperkingen:** zekerheid laag voor 1RM; kleine, korte studies (4 tot 16 weken); zonder de Salles 2010 daalt het resultaat voor
   het onderlichaam naar g −0,03. De auteurs noemen zelf dat Grgic 2018 voor getrainden meer dan twee minuten rust nodig leek te
   vinden. Rating B.
6. **Verificatie:** 21-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** eerste record over rusttijd en maximale kracht; `rustinterval-duur-spierhypertrofie-bayesiaans` gaat
   alleen over spiergroei.

### PMID 43195105: training naast caloriebeperking vanaf ongeveer 45 jaar

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43195105/ (Guo Z, Guo W, Zhao Y, *Frontiers in Public Health* 14:1982783,
   2026, doi 10.3389/fpubh.2026.1982783; PROSPERO CRD420261463658).
2. **Datum:** e-publicatie 1 december 2026, PubMed 16 december 2026. 3. **Status:** gepubliceerd; systematische review met
   meta-analyse van RCT's.
4. **Kernclaims:** 37 RCT's. Magere massa MD 0,68 (95% BI 0,37 tot 0,99), vetmassa MD −1,36 (−1,89 tot −0,83), gewicht MD −0,64
   (−1,09 tot −0,19), beenkracht SMD 0,78 (0,55 tot 1,01).
5. **Beperkingen:** het artikel noemt bij de gemiddelde verschillen geen eenheid; het record dus ook niet. Beenkracht is niet
   gemeten bij alleen duurtraining. Blindering van deelnemers in alle studies hoog risico, toewijzing in 30 van de 37 onduidelijk.
   Geen GRADE-beoordeling gezien. Rating B.
6. **Verificatie:** 21-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** bevestigt grotendeels `caloriebeperking-training-vetvrije-skeletspiermassa` (Deller 2026) en
   `krachttraining-spierverlies-caloriebeperking-ouderen` (Sardeli 2018). Nieuw zijn de afbakening vanaf 45 jaar en de maximale
   beenkracht. In een verkennende subgroepanalyse lag het effect van alleen duurtraining op magere massa dicht bij nul; Deller vond
   geen significant verschil tussen trainingsvormen. Geen van beide bewijst dat één vorm beter is.

### PMID 43194927: isometrisch versus dynamisch trainen en bloeddruk

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43194927/ (Liu R, Li Z, Hao K, Gao B, *Frontiers in Physiology* 17:1931645,
   2026, doi 10.3389/fphys.2026.1931645; PROSPERO CRD420261298423).
2. **Datum:** e-publicatie 1 december 2026, PubMed 16 december 2026. 3. **Status:** gepubliceerd; umbrella review (AMSTAR-2).
4. **Kernclaims:** 23 meta-analyses, 20.111 deelnemers. Bovendruk: dynamisch −5,73 mmHg (95% BI −7,38 tot −4,09), isometrisch −7,26
   (−9,50 tot −5,02), verschil −1,53 (−4,21 tot 1,15; P = 0,245). Gelijkwaardigheid niet aangetoond.
5. **Beperkingen:** meeste schattingen klasse IV (zwak); sterke overlap tussen de isometrische meta-analyses; verschil in twee
   gevoeligheidsanalyses wel significant; contractievorm verweven met hoeveelheid spiermassa. Rating B.
6. **Verificatie:** 21-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** nuanceert het bestaande bloeddrukrecord, zie §3.

## 3. CONFLICT, besloten en verwerkt (MATERIAL CHANGE)

**Record:** `training-rustbloeddruk-netwerk-meta-analyse-2023` (Edwards 2023, PMID 37491419, doi 10.1136/bjsports-2022-106503).

**Conflict:** het record noemde isometrische training zonder voorbehoud "de meest effectieve losse modaliteit" en krachttraining
"een volwaardig middel tegen hoge bloeddruk". PMID 43194927 vindt het bewijs onvoldoende om isometrisch boven dynamisch te stellen,
en ook onvoldoende om ze gelijk te noemen.

**Besluit:** Roberto Djaló, 21 december 2026: nuanceren.

**Gelezen:** Edwards 2023 in volledige tekst (bjsm.bmj.com), zonder supplementen en zonder de tabellen 1 en 2 (niet meegeladen).
Edwards concludeert zelf dat isometrische training het effectiefst is (SUCRA bovendruk 98,3%; significant verschil met duurtraining,
HIIT en krachttraining). De auteurs vragen ook om voorzichtigheid: er zijn veel minder isometrische studies (24 van 358 effectgroottes)
en het netwerk bevat geen rechtstreekse vergelijkingen met isometrische training. Voor de onderdruk was er geen significant verschil
tussen de hoofdvormen.

**Wijziging:** de conclusie is niet geschrapt maar aan de auteurs toegeschreven, met hun voorbehoud en de review uit 2026 ernaast.
Samenvatting, beperkingen, praktijkzin en leeslaag zijn herzien (NL en EN); de praktijkzin doet geen behandelclaim meer en verwijst
naar de huisarts. De handmatige leeslaag in `src/data/leeslaag/prestatie.ts` gaat voor op de gegenereerde. **Rating A is niet
gewijzigd**: de vijf vormen samen zijn goed onderbouwd, de onderlinge rangorde minder. `lastUpdated` 2026-12-21.

## 4. Kandidaten (abstract gelezen, nog geen record)

- **PMID 43201380** (Schwinn 2026, *Front Psychiatry*): beweging en angstklachten bij 60-plussers, zeven meta-analyses, SMD −0,55
  (95% BI −0,66 tot −0,45), zekerheid laag.
- **PMID 43201271** (Liu 2026, *Front Public Health*): wandelen in groepsverband, 17 studies; meer beweging (g 0,39; 95% BI 0,16 tot
  0,61), effect op depressieve klachten onzeker.
- **PMID 43189224** (Chen 2026, *Front Physiol*): beweging geconcentreerd in het weekend bij mensen met een chronische ziekte,
  18 cohorten; samenhang met lagere sterfte (HR 0,68; 95% BI 0,63 tot 0,74). Observationeel, dus geen oorzakelijk bewijs.

## 5. Gecontroleerd, geen materiële wijziging (CHECKED, NO MATERIAL CHANGE)

- **PMID 43200263** (Fernandes 2026): trainingsvariabelen en spiergroei; zes studies, één auteur. Bevestigt de bestaande
  volumerecords.
- **PMID 43209051** (Lin 2026): mechanismen van isometrisch trainen en bloeddruk; 54 studies, geen gepoolde schatting. Achtergrond.
- **PMID 43200311** (Mizuta 2026): myofasciale technieken bij sporters; pijnverschil onder de klinisch relevante grens.

## 6. Afgewezen

- **Na lezing van het abstract:** PMID 43181901 (duurtraining, depressie en angst bij ouderen; zekerheid laag tot zeer laag),
  PMID 43182493 (tai chi en HIIT en bloeddruk; zekerheid laag tot zeer laag), PMID 43189288 (hartritmevariabiliteit na de overgang; 9
  studies, wisselend), PMID 43201338 (nitraat en cognitie; zekerheid zeer laag), PMID 43181857 (isometrisch trainen en springen; vier
  langdurige studies), PMID 43195836 (diabetes type 2; klinisch), PMID 43197362 (mentale klachten bij hardlopers; geen interventie),
  PMID 43200250 (watertherapie bij rugpijn; klinisch), PMID 43200323 (elektrostimulatie bij obesitas), PMID 43200502 (fysiotherapie
  bij sarcopenie; kwalitatief), PMID 43203399 (enkelletsel), PMID 43212628 en PMID 43201129 (scoping reviews).
- **Op titel, buiten de pijlers, klinisch of andere doelgroep (geen inhoudelijk oordeel):** PMID 43181811, PMID 43182485,
  PMID 43188261, PMID 43192059, PMID 43193919, PMID 43197411, PMID 43199912, PMID 43200102, PMID 43200167, PMID 43201278,
  PMID 43201743, PMID 43203041, PMID 43207343, PMID 43207659, PMID 43207790, PMID 43207837, PMID 43212532, PMID 43212593,
  PMID 43213930.

## 7. Automatisering (actie Roberto)

De vijf laatste geplande rondes in GitHub Actions (16-11 tot en met 14-12) staan op rood. Op het moment van deze ronde was er nog
geen run van 21 december te zien. Start die later vandaag alsnog, dan kan hij dezelfde onderzoeken opnieuw melden zolang deze PR niet
is gemerged.

## Versie

189 records (186 + 3). `LIBRARY_LAST_UPDATED` 2026-12-21, `EVIDENCE_PUBLICATION_VERSION` 2026.12.21. Bij een merge op een latere dag:
beide, de vier `lastUpdated`-waarden en de bijbehorende tests op de mergedatum zetten.
