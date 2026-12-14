# Actualiteitenronde: REZA Health, evidence library

**Rondedatum:** maandag 14 december 2026. Handmatige ronde in een Claude-sessie (terugvaloptie uit `docs/actualiteitstoets.md`),
op verzoek van Roberto.
**Waarom handmatig:** de geplande ronde staat sinds 9 november elke week op rood (9-11, 16-11, 23-11, 30-11 en 7-12). In de run van
7 december stopte de beoordelingsstap na 417 ms met `is_error: true`, 1 beurt en $0,00 kosten: de aanroep kwam nooit bij het model.
Op 2 december was het API-tegoed volgens het rapport aangevuld; toch faalde 7 december op dezelfde manier. De oorzaak ligt dus nog
open (tegoed, bestedingslimiet, sleutel of workspace achter `ANTHROPIC_API_KEY`). De maandblog van 1 december faalde om dezelfde
reden (0 kosten, `is_error: true`). Zie §6.
**Scanvenster:** 2 tot en met 14 december 2026 (`scripts/actualiteit/scan.py --bank health --van 2026-12-02 --tot 2026-12-14`).
PubMed filtert op dag; het venster overlapt daarom met de ronde van 2 december. Ontdubbeld tegen `main`, de open
`bot/actualiteit-*`-branches en de eerdere rapporten.
**Reviewer (inhoudelijke controle):** Claude (Opus 5.5) · **eindredactie:** Roberto Djaló (akkoord open).
**Uitkomst:** 80 nieuwe PubMed-records; alle titels getrieerd, de abstracts van de 17 inhoudelijk relevante records gelezen.
**4 opgenomen** (NEW EVIDENCE), 4 kandidaten, de rest afgewezen. Bij akkoord telt de bibliotheek 178 records;
`LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` staan op 2026-12-14 (bij een latere merge op de mergedatum zetten).

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Scan en lezing

- PubMed: 80 records, alle 80 nieuw ten opzichte van de repository.
- `scripts/actualiteit/haal-bronnen.py`: zie de tabel hieronder voor de opgenomen records en de kandidaten (SHA-256 van de
  opgehaalde PubMed-XML).
- `haal-bronnen.py` is na 30 minuten afgebroken (tijdslimiet van de sessie; het ophalen ging traag). Op dat moment waren 76
  van de 80 PubMed-bronnen binnen, en van 52 ook de vrij beschikbare volledige tekst. Niet opgehaald: 43178432, 43178825,
  43179389 en 43180438; `index.json` is niet geschreven. Die vier zijn gelezen uit de scanuitvoer (`pubmed.json`, ook
  rechtstreeks van PubMed) en geen ervan is opgenomen.
- Lezing op abstract (het Health-minimum). Volledige teksten zijn niet gelezen, ook niet waar ze beschikbaar waren (onder
  andere 43162628 en 43168740); de records steunen alleen op het abstract.

| PMID | Bytes (XML) | SHA-256 | Uitkomst |
| --- | --- | --- | --- |
| 43155272 | 65202 | `3d02dfb05977f61f518e4c1787f18bcbf5ea5e86437e3856e4478b6df122315d` | opgenomen, abstract gelezen |
| 43173202 | 37469 | `7f91eaa3bf108ef66df02eac427acf5b7f9b050d3b9dda66d8560371b048771a` | opgenomen, abstract gelezen |
| 43162628 | 50356 | `f372f4d6db82281de23ea124554428ecd7171669845d2526b6740c233bd07b5a` | opgenomen, abstract gelezen |
| 43168740 | 36742 | `66e0b352bf83b133a0b15633939cca006af8cac8f8fc6d3cbeb0298c524db46f` | opgenomen, abstract gelezen |
| 43129713 | 44174 | `c2bd2839d9e1af239770911d3261b5f0befaccad662ec37cb7268f443f5ad546` | kandidaat, abstract gelezen |
| 43137929 | 40637 | `425055b165b083667fc672e774639542943566ec2b0c3ba286abddb224d40776` | kandidaat, abstract gelezen |
| 43139663 | 60560 | `7a70cf9e8260ff9e60a96883b9952dba3e26d896be740c96f067a9bf8e125b31` | kandidaat, abstract gelezen |
| 43157291 | 29954 | `c424d3346be74b297dfb119a4b7511412eebca7a8e74fc4c0b6b32203040e64f` | kandidaat, abstract gelezen |

De kerngetallen van de vier opgenomen records zijn tegen deze opgehaalde XML gecontroleerd (o.a. ~2 en ~11 sets, n = 737,
10.107 en 95% CrI 0,02 tot 2,69, n = 2.394 en I² = 90,4%).

## 2. Opgenomen (NEW EVIDENCE)

### PMID 43155272: setvolume per training, kracht en spiergroei

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43155272/ (Remmert JF, Pelland JC, Robinson ZP, Hinson SR, Zourdos MC,
   *Sports Medicine* 2026, doi 10.1007/s40279-026-02590-6).
2. **Datum:** PubMed 8 december 2026.
3. **Actuele status:** gepubliceerd; systematische review met multilevel meta-regressies.
4. **Kernclaims (uit het abstract):** positieve dosis-respons van sets per training op kracht en spiergroei (posterieure kans
   op een helling boven nul 100%), met afnemende meeropbrengst; het punt zonder aantoonbare meerwaarde ligt rond ~2 "directe"
   sets voor kracht en ~11 "fractionele" sets voor spiergroei. Voor kracht vlakt het sterker af.
5. **Beperkingen:** weinig data bij zeer hoge setaantallen; de waarde 0,5 voor een indirecte set is een aanname; het abstract
   noemt geen aantal studies of deelnemers. Rating B.
6. **Datum laatste verificatie:** 14-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** vult `dosis-respons-krachttraining-volume-frequentie` (dezelfde groep, wekelijks volume) aan met de
   vraag hoe je dat volume over de week verdeelt. Direct bruikbaar voor cliënten met weinig tijd.

### PMID 43173202: tijdstip van trainen bij overgewicht

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43173202/ (Zhang Z, Jiang Y, Guan R, Geng W, *International Journal of
   Obesity* 2026, doi 10.1038/s41366-026-02281-2).
2. **Datum:** PubMed 11 december 2026. 3. **Status:** gepubliceerd; systematische review met meta-analyse (RoB 2.0 en ROBINS-I,
   GRADE).
4. **Kernclaims:** 21 trials, n = 737. Nuchter tegenover na het eten: triglyceriden g 0,29 (95% BI 0,01 tot 0,56), niet robuust,
   lage zekerheid. Ochtend tegenover middag/avond: geen significante verschillen in de overige uitkomsten. Verkennend: ochtend
   aeroob gunstiger voor totaalcholesterol (g 0,67) en LDL (g 0,56), avond voor diastolische bloeddruk (g −0,33). Conclusie:
   onvoldoende bewijs om een tijdstip aan te bevelen.
5. **Beperkingen:** klein totaal, gemengde opzetten, verkennende subgroepen. Rating B.
6. **Verificatie:** 14-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** eerste record over het tijdstip van trainen; beantwoordt een veelgestelde vraag.

### PMID 43162628: vitamine D en spiermassa, kracht en functie

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43162628/ (Yu W, Jin K, Zhang Y, Wang H, Cai J, *Frontiers in Nutrition*
   13:1986255, 2026, doi 10.3389/fnut.2026.1986255; PROSPERO CRD420261281952).
2. **Datum:** e-publicatie 25 november 2026, PubMed-opname in het scanvenster. 3. **Status:** gepubliceerd; bayesiaanse
   netwerk-meta-analyse van RCT's met CINeMA.
4. **Kernclaims:** 54 RCT's, n = 10.107. Geen significante verbetering van spiermassa, kniestrekkracht of fysiek functioneren in
   geen van de doseringsgroepen (≤500 tot >2.000 IE/dag), met of zonder calcium. Alleen knijpkracht bij >2.000 IE/dag plus
   calcium: MD 1,36 kg (95% CrI 0,02 tot 2,69), onder de MCID en niet robuust.
5. **Beperkingen:** opgezet rond sarcopenie; het abstract beschrijft de deelnemers niet nader. Rating A (RCT's, groot, consistent
   nulresultaat).
6. **Verificatie:** 14-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** eerste record over vitamine D; nuttige mythecheck. De praktijkzin verwijst bij een vermoed tekort naar
   de huisarts.

### PMID 43168740: buiten bewegen en depressieve klachten

1. **Primaire bron:** https://pubmed.ncbi.nlm.nih.gov/43168740/ (Zhu Y, Peng Z, Zhang X, Zeng S, *Frontiers in Public Health*
   14:2002006, 2026, doi 10.3389/fpubh.2026.2002006; PROSPERO CRD420261501679).
2. **Datum:** e-publicatie 26 november 2026, PubMed-opname in het scanvenster. 3. **Status:** gepubliceerd; meta-analyse van
   RCT's in een echte buitenomgeving.
4. **Kernclaims:** 23 RCT's, n = 2.394; g −0,69 (95% BI −0,96 tot −0,41), I² = 90,4%, voorspellingsinterval omvat nul. Extra
   effect van de omgeving g −0,89 tegenover totaal g −0,65, verschil niet significant (p = 0,574). Na weglaten van interventies
   korter dan 7 dagen g −0,64. Zekerheid laag.
5. **Beperkingen:** zeer heterogeen, lage zekerheid. Rating B.
6. **Verificatie:** 14-12-2026. 7. **Reviewer:** Claude; eindredactie Roberto.
8. **Toegevoegde waarde:** vult `krachttraining-en-depressieve-klachten` aan. **Merkgrens:** de praktijkzin noemt geen Open Air
   en doet geen gezondheidsbelofte; de doorverwijzing naar buitentraining gebeurt elders op de site, niet in een evidence-record.

## 3. Kandidaten (gelezen, nog geen record)

- **43129713** (Wu 2026, *J Sports Sci Med*) en **43137929** (Macías-Toronjo 2026, *J Med Internet Res*): twee systematische
  reviews over trainingsschema's en oefenadvies van taalmodellen (ChatGPT en dergelijke). Beide: bruikbaar als concept, niet als
  vervanging van een professional; zekerheid zeer laag (43137929) of niet formeel beoordeeld (43129713). **Sterk blogmateriaal**
  (zie de blogopties in de PR); als record alleen als Roberto dat onderwerp in de bibliotheek wil.
- **43139663** (Hortobágyi 2026, *J Cachexia Sarcopenia Muscle*): 66 RCT's, n = 2.090; krachttraining vergroot fasciculelengte
  (g 0,45) en pennatiehoek (g 0,47), klein-studie-effecten aanwezig. Biomechanisch interessant, minder direct praktisch.
- **43157291** (Lin 2026, *Front Nutr*): bietennitraat verhoogt het aantal herhalingen (g 0,642), niet de maximale kracht.
  Lage prioriteit: supplement buiten het REZA-advies.

## 4. Gecontroleerd, geen materiële wijziging (CHECKED, NO MATERIAL CHANGE)

- **43178432** (Tang 2026, *Front Nutr*): narratieve review, 52 rapporten; intermitterend vasten met training is één mogelijke
  planning, niet superieur aan continue energiebeperking bij vergelijkbaar tekort, eiwit en training. Bevestigt
  `intermitterend-vasten-krachttraining-lichaamssamenstelling`; geen wijziging.
- **43171007** (King 2026, *Sports Med Open*): koolhydraat-mondspoelen en krachttraining; klein effect op totaal sessievolume
  bij maltodextrine, geen effect op maximale dynamische kracht, zekerheid laag tot zeer laag. Past bij
  `koolhydraat-mondspoelen-prestatie-2026`; geen wijziging.

## 5. Afgewezen

- Na lezing van het abstract: 43151248 (plantaardige supplementen en maximale kracht; heterogene klasse, de auteurs waarschuwen
  zelf tegen generalisatie), 43155904 (bloedstroombeperking bij ouderen; 6 studies, 143 deelnemers), 43145652 (BDNF als
  mediator; geen indirect effect aangetoond), 43131259 (soorten krachttraining en bloeddrukdaling na inspanning), 43179389 (dranksamenstelling en vochtbehoud),
  43139724 (ESSA-standpunt diabetes type 2; klinisch), 43155547 (sarcopenie in de eerstelijnszorg).
- Op titel en abstract buiten de pijlers of klinisch: de overige 63 records (onder andere longrevalidatie, prostatectomie,
  nierziekte, myasthenie, MS, beroerte, kanker, COPD, longfibrose, kinderen en adolescenten, badminton, bibliometrische analyses).
  Een record dat alleen op titel is afgewezen, krijgt geen inhoudelijk oordeel.

## 6. Automatisering (actie Roberto)

- **Actualiteitsronde:** vijf geplande rondes op rij rood (9-11 t/m 7-12). Elke keer stopte de beoordeling direct met $0,00. Volgens
  `docs/actualiteitstoets.md` ("Als de automatisering niet werkt"): controleer in het API-account achter `ANTHROPIC_API_KEY`
  het tegoed, de bestedingslimiet en of de sleutel en `ANTHROPIC_WORKSPACE_ID` nog geldig zijn. De sessie kan de foutmelding
  zelf niet zien: de log toont alleen `is_error: true`.
- **Maandblog december:** de run van 1 december faalde op dezelfde manier; er is geen decemberblog gemaakt. Deze sessie stelt
  onderwerpen voor; Roberto kiest.

## Versie

178 records (174 + 4). `LIBRARY_LAST_UPDATED` 2026-12-14, `EVIDENCE_PUBLICATION_VERSION` 2026.12.14. **Akkoord van Roberto Djaló op 14 december 2026** ("Akkoord op alle vier"); merge op dezelfde dag.

## 7. Controles

- `npm test` (vitest en testinventaris): 317/317. `tsc --noEmit`: schoon. `eslint` op de gewijzigde bestanden: schoon.
- Tellingen 174 → 178 in de tests, met commentaar per bestand; publicatieversie 2026.12.14; de NIEUW-test markeert de vier
  records van deze ronde en niet meer het eiwitrecord van 2 december.
