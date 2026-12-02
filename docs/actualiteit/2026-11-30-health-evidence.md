# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** maandag 30 november 2026 (handmatige ronde in een Claude-sessie, terugvaloptie uit `docs/actualiteitstoets.md`; de geplande workflow van 30-11 had nog niet gelopen en liep de drie voorgaande maandagen rood door gebrek aan API-tegoed)
**Scanvenster:** 16 november t/m 30 november 2026 (voorbereiding 27-11 en leesronde 28-11 in `docs/actualiteit/voorbereiding/2026-11-27-health.md`, aanvullende scan 30-11 in dit rapport)
**Reviewer (inhoudelijke controle):** Claude · **eindredactie:** Roberto Djaló (akkoord open)
**Status:** geen publicatie. Er is niets in `src/` gewijzigd; `LIBRARY_LAST_UPDATED` (2026-11-15) en `EVIDENCE_PUBLICATION_VERSION` (2026.11.15) staan ongewijzigd, 173 records. Alles hieronder is een voorstel.
**Resultaat in het kort:** 96 records in het hele venster (70 + 11 + 15 nieuw). Voorstel: **1 opnemen als herziening** (PMID 43037982), **1 CONFLICT** dat bij Roberto ligt (PMID 43090668), **4 kandidaten houden** (43092893, 43101084, 43069040 en de oude 43021890), **2 kandidaten afwijzen** (43092945, 43092995), de rest afgewezen na lezing.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## 1. Aanvullende scan 28 t/m 30 november

| | |
| --- | --- |
| **Begin** | 28 november 2026 06:18:42 UTC (einde van de leesronde van 28-11; PubMed filtert op dag, dus `--van 2026-11-28` en ontdubbeld op PMID tegen de 81 records van het voorbereidingsrapport, `src/` en `docs/actualiteit/`) |
| **Eind (exact)** | **30 november 2026 06:22:53 UTC = 07:22:53 Amsterdam (CET)** |
| Hoofdscan | `python3 scripts/actualiteit/scan.py --bank health --van 2026-11-28 --tot 2026-11-30`, 06:22:19 tot 06:22:26 UTC. Uitkomst CANDIDATES, 8 records, 8 nieuw (training 2, voeding 0, herstel 0, mentaal 3, prestatie 4; een record kan in twee pijlers vallen) |
| Aanvullende zoekopdrachten | zelfde ontwerpfilter plus "consensus statement", `datetype=edat`, 2026/11/28 tot 2026/11/30, 06:22:53 UTC: hypertrofie 0 treffers; 40-plussers 1 (43105238, al in de hoofdscan); herstel 8, daarvan 2 al in de hoofdscan (43105491) en 7 nieuw |
| Bron | PubMed E-utilities (`esearch`, `efetch`), Europe PMC REST |

**Totaal nieuw in deze scan: 15 records.** Weekend: PubMed nam in het weekend weinig op; alle 15 hebben een `edat` van 28 t/m 30 november. Let op: het uitvoerbestand `starttijd`/`eindtijd` dat `scan.py` in de uitvoermap schreef, bevat 27-11-waarden (04:35 UTC) die niet bij deze run horen; de tijden hierboven zijn van de systeemklok tijdens de run.

**Wat gelezen is.** Alle 15: PubMed-record met abstract (Health-minimum gehaald). Bij 43106287, 43106407, 43105156 en 43105108 is het abstract in het eerste deel gelezen (opzet, populatie, eerste resultaten); dat volstaat omdat ze klinisch en buiten het domein zijn. PMID 43107791 heeft in PubMed geen abstract: alleen titel en publicatietype, dus geen oordeel buiten "klinische zorgstandaard, buiten het domein".

### De 15 records

| PMID | Opzet en populatie (uit het abstract) | Oordeel |
| --- | --- | --- |
| 43105491 | Li 2026, *Depression and Anxiety*; SR en MA van RCT's, 86 studies; patiënten met depressie of angst; PubMed tot nov. 2024. Angst: SMD −0,36 (BI −0,52 tot −0,19) tegen niet-actieve en −0,30 (−0,39 tot −0,22) tegen actieve controles; depressie: −0,48 (−0,62 tot −0,34) en −0,40 (−0,48 tot −0,32); GRADE laag tot matig; subgroepen naar modaliteit zijn niet-onderling vergeleken | CHECKED, NO MATERIAL CHANGE. Klinische groep; effectgroottes per modaliteit (krachttraining) staan niet in het abstract, dus geen oordeel daarover. Richting past bij 29800984 en bij 43037982; geen conflict |
| 43105238 | Ma 2026, *Frontiers in Public Health*; netwerk-MA, 20 RCT's, 1.746 ouderen; Tai Chi, Baduanjin, Yijinjing, Wuqinxi | CHECKED, NO MATERIAL CHANGE. Alleen Tai Chi verbeterde de TUG (SMD −0,55; BI −1,01 tot −0,08); de rest niet; GRADE laag tot zeer laag voor knijpkracht en balans. Geen krachttraining; het advies "≥3 keer per week, ≥60 minuten" noemen de auteurs zelf exploratief |
| 43105410 | Frontiers in Physiology; SR met MA, 16 RCT's en 2 gecontroleerde studies, gezonde volwassenen; rekken, foamrollen en manuele technieken langs de achterste spierketen. Acuut effect op verre flexibiliteit SMD −0,74 (BI −0,95 tot −0,54; 15 studies); chronisch maar drie studies, geen MA, uitkomsten dubbelzinnig | CHECKED, NO MATERIAL CHANGE. Volledige tekst via Europe PMC (PMC13812737) bevestigt: chronisch geen conclusie. De bibliotheek heeft al records over rekken en foamrollen (o.a. `foam-rolling-rekken-warming-up-flexibiliteit`); alleen een acuut en kortdurend effect, geen nieuwe praktijkregel |
| 43106376 | Bruno 2026, *Sports Medicine - Open*; SR met GRADE, 56 studies; draagbare VO2max-systemen | CHECKED, NO MATERIAL CHANGE. Relatieve validiteit van een paar toestellen hoog (COSMED K5, MetaMax 3B; r ≥ 0,98), absolute validiteit wisselend, drempels en RER variabel. REZA gebruikt geen gasanalyse; mogelijk contentpunt over meten, geen record |
| 43105214 | Zhu 2026, *Frontiers in Medicine*; SR en MA, 13 RCT's, 877 deelnemers; patellofemorale pijn | CHECKED, NO MATERIAL CHANGE. Klinisch; geen gemiddeld voordeel van oefeningen buiten de knie tegenover kniegerichte oefeningen (pijn MD 0,02; BI −0,65 tot 0,68; zekerheid zeer laag; functie g = 0,04) |
| 43106617 | Öststorm 2026, *BMC Musculoskeletal Disorders*; SR en MA, 10 RCT's; chronische niet-specifieke lage rugpijn; motor-control-oefeningen tegen algemene krachttraining | CHECKED, NO MATERIAL CHANGE. Klinisch; zeer lage zekerheid; gepoolde verschillen niet robuust met Hartung-Knapp. Verwijzen naar behandelaar, geen aanvulling |
| 43104563 | *BMC Psychology*; netwerk-MA, 45 RCT's, 1.707 kinderen en jongeren met autisme | CHECKED, NO MATERIAL CHANGE. Jeugd en klinisch; auteurs zelf: geen modaliteit aantoonbaar superieur; zekerheid zeer laag tot matig |
| 43104928 | *Frontiers in Cardiovascular Medicine*; netwerk-MA, 38 studies, 3.343 patiënten na PCI; traditionele Chinese oefenvormen | CHECKED, NO MATERIAL CHANGE. Klinische hartrevalidatie; zekerheid laag tot zeer laag; rangorde onzeker |
| 43102987 | *Therapeutic Advances in Respiratory Disease*; SR en MA, 9 studies, n = 305; zuurstoftherapie bij interstitiële longziekte | CHECKED, NO MATERIAL CHANGE. Klinisch, buiten het domein |
| 43107791 | *J Laryngol Otol*; Britse expertconsensus over zenuwstimulatie bij slaapapneu; geen abstract in PubMed | Geen oordeel; klinisch, buiten de pijlers |
| 43106407 | *J Robotic Surg*; SR en MA, 5 retrospectieve studies; robotchirurgie bijnier | CHECKED, NO MATERIAL CHANGE. Chirurgie; komt alleen binnen via het brede woord "recovery" |
| 43106382 | *Lasers Med Sci*; SR en MA, 6 RCT's, 197 deelnemers; laser bij schouderpijn na beroerte | CHECKED, NO MATERIAL CHANGE. Klinisch |
| 43106287 | *Sleep Breath*; MA tongbasischirurgie bij slaapapneu | CHECKED, NO MATERIAL CHANGE. Chirurgie; komt binnen via "sleep" |
| 43105156 | *Frontiers in Psychiatry*; SR en MA, 27 RCT's, 2.788 chirurgische patiënten; slaap en delier | CHECKED, NO MATERIAL CHANGE. Klinisch, niet de doelgroep |
| 43105108 | *Frontiers in Immunology*; patiëntniveau-SR, 129 patiënten; myositis na immuuntherapie | CHECKED, NO MATERIAL CHANGE. Oncologie, buiten het domein |

Er kwam in dit venster **geen record** binnen voor hypertrofie en geen nieuw record voor krachttraining bij 40-plussers (de enige treffer, 43105238, is Tai Chi).

---

## 2. Kandidaten uit PR #117 afgewerkt

Op 27-11 en 28-11 was van 43090668, 43092893, 43092945, 43092995, 43069040 en 43101084 alleen het abstract gelezen ("niet in open access in Europe PMC"). Op 30-11 gaf Europe PMC voor alle zes een PMCID met open access (CC BY of CC BY-NC-ND) en ik heb de volledige tekst opgehaald en gelezen (tijden onder "Gecontroleerde bronnen"). Dat verandert twee oordelen (43092945 en 43090668 worden scherper) en brengt het totaal aan beperkingen. Ook de moderatortabellen van 43037982 zijn nu volledig gelezen (Tabellen 2 tot 5).

### 2.1 PMID 43037982 — O'Sullivan 2026, krachttraining en depressieve klachten (voorstel: opnemen als herziening)

**Uitkomststatus: MATERIAL CHANGE** (raakt `krachttraining-en-depressieve-klachten`, PMID 29800984, Gordon 2018, rating A) · pijler: mentaal

1. **Primaire bron:** *JAMA Network Open* 2026, DOI 10.1001/jamanetworkopen.2026.44254, PMC13776590 (CC BY-NC-ND). Publicatietype Meta-Analysis.
2. **Datum:** e-publicatie 2 november 2026; in PubMed opgenomen 16 november 2026.
3. **Actuele status:** gepubliceerd; in PubMed geen correctie of intrekking gemeld (gecontroleerd 30-11).
4. **Kernclaims (abstract en tabellen):** 80 RCT's, 6.123 deelnemers, zoekperiode tot 7 juli 2025. Krachttraining tegenover alle vergelijkingen Δ = 0,32 (BI 0,25 tot 0,39; I² = 60,4%), tegenover inactieve controles 0,54 (0,39 tot 0,68), tegenover actieve 0,21 (0,14 tot 0,27).
5. **Beperkingen en nuance (volledige tekst, nieuw sinds 28-11):**
   - Moderatoren zijn niet gerandomiseerd (auteurs: mogelijke restverstoring); publicatiebias significant (Egger t = −2,57, p = 0,01; Begg τ = 0,27, p < 0,001), trim-and-fill verandert niets.
   - **De drie moderatoren uit de abstractzin** komen uit de vergelijking met inactieve controles (Tabel 5) en zijn daar de onafhankelijke moderatoren (Tabel 2): sessieduur ≤ 30 min Δ = 1,75 (0,97 tot 2,54) op **7** effectgroottes, waarvan volgens de auteurs 3 van 7 "substantieel groter dan de meeste" door verschillen aan de basislijn en "voorzichtig te interpreteren"; frequentie ≥ 4 dagen Δ = 0,46 (0,31 tot 0,60) volgens het abstract, terwijl Tabel 5 voor "4 dagen" Δ = 1,45 (1,03 tot 1,87) op **7** effectgroottes geeft en voor "7 dagen" 0,23 op 1 (de twee getallen heb ik niet kunnen verklaren; ik citeer geen van beide als trainingsregel); alleen vrouwen 0,87 (0,60 tot 1,14). Tegen alle vergelijkingen samen is geen van die drie een onafhankelijke moderator (frequentie p = 0,41; sessieduur p = 0,10; sekse p = 0,35).
   - Tegen inactieve controles ook: niet-geconcealde toewijzing Δ = 0,95 tegenover 0,32 met concealed (p < 0,001): de grootste effecten komen deels uit studies met meer risico op vertekening.
   - **Leeftijd** (voor onze doelgroep): 40 tot 59 jaar Δ = 0,23 (0,14 tot 0,33; k = 42) tegen alle vergelijkingen; tegen inactieve controles 0,31 (0,06 tot 0,55; k = 14) tegenover 0,89 bij 18 tot 39 jaar (univariabel p = 0,002); leeftijd is in de meervoudige regressie niet onafhankelijk (p = 0,07 en p = 0,40).
   - **Begeleiding** (univariabel): begeleid Δ = 0,35 (0,28 tot 0,43; k = 154) tegenover niet begeleid 0,17 (−0,18 tot 0,53; k = 5), p = 0,03; tegen actieve vergelijkingen 0,26 (k = 93) tegenover −0,05 (k = 3), p = 0,002; in de meervoudige regressie niet significant (p = 0,06). Slechts 3 tot 5 effectgroottes zonder begeleiding en de auteurs doen er geen uitspraak over: **niet als argument voor begeleide training gebruiken.**
   - Alleen 6 RCT's bij klinische depressie en geen die krachttraining alleen met gangbare behandeling vergelijkt; bij de 10 RCT's met krachttraining bovenop gangbare zorg Δ = 0,46 (0,25 tot 0,67).
   - Auteursconclusie ("viable exercise-based therapy", "3 tot 4 keer per week") is sterker dan ons record.
   - **Interne tegenstrijdigheid in de bron, niet opgelost:** de voetnoot bij Tabel 2 noemt "RET duration" als onafhankelijke moderator tegen alle vergelijkingen, maar de rij "RET program duration" in dezelfde tabel heeft p = 0,40; de gemelde onafhankelijke moderator is sessieduur tegen inactieve controles. Ik citeer de tabelwaarden.
6. **Datum laatste verificatie:** 30-11-2026 (abstract, volledige tekst en moderatortabellen, lokaal opgehaald).
7. **Reviewer:** Claude. Eindredactie: Roberto Djaló (open).

**Betekenis voor 1-op-1- of duotraining.** Krachttraining past bij een cliënt die zijn stemming noemt, met een klein effect (Δ 0,32) en doorverwijzing naar huisarts of behandelaar bij klachten. Frequentie, sessieduur en sekse zijn geen trainingsregels: de eerste twee steunen op 7 effectgroottes, alle drie zijn niet gerandomiseerd en bij sekse en frequentie wijkt het abstract of de tabel af. Voor 40-plussers is het effect kleiner dan bij 18- tot 39-jarigen tegen inactieve controles, maar de leeftijd is geen onafhankelijke moderator.

**Voorstel voor de records (niet doorgevoerd).** Optie 1, herziening van `krachttraining-en-depressieve-klachten`: de woorden "onafhankelijk van leeftijd, geslacht, gezondheidsstatus of trainingsvolume" schrappen of nuanceren, en 80 RCT's en Δ 0,32 noemen; rating A kan blijven omdat het een meta-analyse van RCT's betreft, maar de publicatiebias en de niet-gerandomiseerde moderatoren horen in de beperking. Optie 2, een aanvullend record naast Gordon 2018 met rating B. Voorgestelde teksten voor optie 1 (NL, ter beoordeling):
- summary: "Krachttraining gaf in 80 gerandomiseerde studies (6.123 deelnemers) een klein effect op depressieve klachten (Δ 0,32), groter tegenover niets doen dan tegenover een andere activiteit. Het blijft een gemiddeld effect, geen bewezen behandeling op zich."
- limitation: "Moderatoren zoals frequentie, sessieduur en sekse zijn niet gerandomiseerd en berusten op weinig effectgroottes; er is aanwijzing voor publicatiebias; slechts 6 studies betroffen klinische depressie."
- practice (ongewijzigd): "Als onderdeel van een breder traject kan krachttraining bijdragen aan het welbevinden, maar het is geen vervanging voor behandeling bij depressieve klachten."

### 2.2 PMID 43090668 — Pang 2026, spierfalen en pauzestructuur (CONFLICT; voorstel: kandidaat houden, besluit bij Roberto)

**Uitkomststatus: CONFLICT** met `trainen-tot-spierfalen-kracht-hypertrofie` (33497853, Grgic 2022), `afstand-tot-spierfalen-hypertrofie` (36334240, Refalo 2023), 38970765, 33555822 en 34881412 (Vieira 2022, acute vermoeidheid). Niet opgelost.

1. **Primaire bron:** *Life (Basel)* 2026, DOI 10.3390/life16111847, PMC13803328 (CC BY). Umbrella review.
2. **Datum:** e-publicatie 31 oktober 2026; ontvangen 29-9, geaccepteerd 28-10; in PubMed 26 november 2026.
3. **Actuele status:** gepubliceerd; geen correctie of intrekking in PubMed (30-11).
4. **Kernclaims (volledige tekst):** 33 reviews, allemaal laag of kritisch laag (30 "critically low", 3 "low"); 10 leverden 69 kwantitatieve en 16 narratieve eenheden. Hypertrofie: "failure" gunstiger, harmonised SMD −0,75 (−1,28 tot −0,22) uit vier studies van 10 tot 12 weken in de ene bron-review; bij gelijk volume −0,59 (−1,58 tot 0,39; I² = 70,4%), bij ongelijk volume −0,82 (−1,56 tot −0,09). Kracht (onderlichaam, gelijk volume) SMD 0,41 (0,00 tot 0,82) ten gunste van niet-falen; andere intervallen lopen door nul. Secundair: Grgic 2022 onbetrainden −0,23 (−0,71 tot 0,25), Refalo 2023 −0,19 (−0,37 tot 0,00). Geen van de 13 geselecteerde acuut-chronisch-combinaties gaf een gezamenlijke interpretatie.
5. **Beperkingen en nuance (nieuw uit de volledige tekst):**
   - **Geen nieuw primair bewijs.** Dezelfde onderliggende studies; overlap (CCA) 15,5 tot 42,7% ("very high"); de auteurs zeggen zelf dat overeenstemming tussen overlappende schattingen geen onafhankelijke replicatie is. Twee van de drie hypertrofie-schattingen die ze noemen, komen uit reviews die in onze bibliotheek staan (Grgic 2022, Refalo 2023).
   - Niet prospectief geregistreerd; zes zoekopdrachten voor het protocol; zoeklogboeken voor zes databases onvolledig; **data-extractie door de eerste auteur met AI-ondersteuning**, tweede auteur controleerde sleutelwaarden (geen twee onafhankelijke volledige extracties); alleen 10 van 33 reviews dragen de hoofdsynthese.
   - De auteurs concluderen niet dat falen beter is: "imprecise intervals did not establish equivalent or preserved adaptation", beslissingen "conditional on the studied populations, prescriptions and outcomes". Praktisch: niet-falen of cluster sets kunnen overwogen worden om vermoeidheid te beheersen, mits het gerealiseerde volume bewaakt wordt.
   - Acute steekproeven overwegend mannelijk; 40-plussers en vrouwen worden niet apart behandeld.
6. **Datum laatste verificatie:** 30-11-2026 (abstract en volledige tekst, lokaal).
7. **Reviewer:** Claude. Eindredactie: Roberto Djaló (open).

**Waar het wringt.** Het bestaande praktijkzinnetje bij Grgic 2022 zegt "zonder aantoonbaar resultaatverlies". Pang zegt: behouden adaptatie is niet vastgesteld, en sommige hypertrofie-schattingen liggen aan de kant van falen. Beide zijn waar op hun eigen manier: geen aangetoond verlies is iets anders dan aangetoonde gelijkwaardigheid. De formulering "aantoonbaar" kan als gelijkwaardigheid gelezen worden.

**Keuze voor Roberto:** (a) niets doen, 43090668 blijft kandidaat; (b) de praktijkzin bij 33497853 nuanceren, bijvoorbeeld naar "zonder dat een verlies is aangetoond; gelijkwaardigheid is niet vastgesteld"; (c) het bestaande record herzien. Mijn lezing is dat er geen nieuw primair bewijs is en dat (a) of (b) volstaat, maar de beslissing ligt bij Roberto.

### 2.3 PMID 43092893 — Almeida 2026, creatine, paraplureview (voorstel: kandidaat houden, laag)

**Uitkomststatus: NEW EVIDENCE** (geen conflict met 37432300, 39074168, 42712402, 42141930) · pijler: voeding

1. **Primaire bron:** *Nutrients* 2026, DOI 10.3390/nu18223776, PMC13806941 (CC BY), PROSPERO CRD420261501087. 2. **Datum:** e-publicatie 13 november 2026; PubMed 26 november. 3. **Status:** gepubliceerd, geen correctie.
4. **Kernclaims:** 45 reviews met meta-analyse; sterkste samenhang voor kracht en vermogen; vetvrije massa omhoog, krachtiger met krachttraining; ouderen: lean mass, kracht en enkele functiematen, vooral met training. Nieren: serumcreatinine stijgt consistent (o.a. MD 0,14 mg/dL, BI 0,05 tot 0,22 in de recentste review), GFR gemeten met Cr-EDTA niet (MD 5,89 mL/min; BI −0,30 tot 12,08), albuminurie en proteïnurie ongewijzigd.
5. **Beperkingen (volledige tekst):** geen review met hoge AMSTAR-2-zekerheid, bijna de helft "critically low"; 395 unieke studies, 1.001 studie-review-inclusies; 35% van de primaire studies van 2005 of eerder; alleen Engelstalig en drie databases; certainty is overgenomen uit de onderliggende reviews, niet opnieuw berekend. De auteurs: langetermijnveiligheid niet vastgesteld, studies langer dan een jaar ontbreken. Postmenopauzaal: lean mass en leg-press 1RM omhoog, **botdichtheid niet**. COPD: geen effect.
6. **Laatste verificatie:** 30-11-2026. 7. **Reviewer:** Claude; eindredactie open.

**Betekenis:** bevestigt de bibliotheek. De bruikbare toevoeging is de nierlijn: een hogere serumcreatinine is bij creatinegebruik verwacht en betekent op zichzelf geen nierschade, maar bij nierklachten gaat het advies naar de huisarts, niet van ons. **Voorstel:** geen opname; hooguit een overzichtsrecord naast de vier bestaande.

### 2.4 PMID 43092945 — Yin 2026, krachttraining met suppletie bij sarcopenie (voorstel: afwijzen)

**Uitkomststatus: NEW EVIDENCE, wordt na volledige tekst CHECKED, NO MATERIAL CHANGE** (28-11: kandidaat) · pijler: training en voeding

1. **Primaire bron:** *Nutrients* 2026, DOI 10.3390/nu18223826, PMC13807104 (CC BY). 2. **Datum:** e-publicatie 17 november 2026; PubMed 26 november. 3. **Status:** gepubliceerd.
4. **Kernclaims:** 17 RCT's, 905 deelnemers van 60 jaar en ouder met sarcopenie; knijpkracht MD +1,97 kg (1,10 tot 2,84; I² = 58%; 13 trials); dagelijks +2,50 kg (1,52 tot 3,47), direct na training +1,03 kg (−0,19 tot 2,25).
5. **Beperkingen (volledige tekst, nieuw):** **het verschil tussen de schema's is niet significant**: formele toetsen tussen de schema's gaven voor geen enkele uitkomst een significant verschil (alle p ≥ 0,066), geen trial randomiseerde deelnemers naar het schema, supplementen verschillen sterk (wei, aminozuren, HMB, vitamine D, collageen, visolie, theecatechines en meer), vier trials hadden overlappende schema's; bij Hartung-Knapp bleven alleen dagelijkse knijpkracht en dagelijkse vetvrije massa buiten nul en **alle voorspellingsintervallen omvatten nul**; GRADE laag voor knijpkracht, laag of zeer laag voor de rest; BMI is geen maat voor spiermassa.
6. **Laatste verificatie:** 30-11-2026. 7. **Reviewer:** Claude.

**Voorstel: afwijzen als record.** Het abstract suggereerde een verschil tussen dagelijks en na de training; de volledige tekst laat zien dat dat verschil niet aantoonbaar is. Het is dus juist een argument om **geen** timingclaims ("binnen een uur na de training") te maken. Als Roberto toch een record wil: rating C, alleen met de boodschap dat suppletie bij sarcopenie de knijpkracht licht kan verhogen en dat het moment niet is aangetoond. Past naast 38350303, 27653283 en 41212331.

### 2.5 PMID 43092995 — Eun 2026, kwaliteit van gewichtsverlies (voorstel: afwijzen, ongewijzigd)

**Uitkomststatus: CHECKED, NO MATERIAL CHANGE.** *Nutrients* 2026, DOI 10.3390/nu18223878, PMC13806486 (CC BY); e-publicatie 20 november, PubMed 26 november. Bevestigd door volledige tekst: 11 gerandomiseerde vergelijkingen, vetvrije massa MD 1,115 kg (0,479 tot 1,751; I² = 60,3%; voorspellingsinterval −0,628 tot 2,859 kg), GRADE laag voor structuur en voor kracht, functie en conditie. Extra uit de volledige tekst: verschillen in bereikt gewichtsverlies tussen de armen (bijv. −12,3 tegen −8,9 kg), onvolledige voedingsgegevens, BIA bij één trial, protocol geregistreerd nadat de review was begonnen, publicatiebias niet formeel beoordeeld, "beweging" niet specifiek krachttraining. De auteurs zeggen dat het resultaat geen specifiek spierbehoudend effect van training onafhankelijk van gewichtsverlies vaststelt. Past binnen 41625248 en 35146569; geen record. Laatste verificatie 30-11-2026.

### 2.6 PMID 43069040 — Chen 2026, BFR bij 60-plussers, umbrella review (voorstel: kandidaat houden, laag)

**Uitkomststatus: NEW EVIDENCE** (aanvulling op 28259850) · pijler: training

1. **Primaire bron:** *BMC Geriatrics* 2026, DOI 10.1186/s12877-026-08156-5, PMC13791540 (CC BY-NC-ND), PROSPERO CRD420261371438. 2. **Datum:** e-publicatie 27 augustus 2026; in PubMed pas 23 november 2026. 3. **Status:** gepubliceerd.
4. **Kernclaims:** 9 reviews; BFR met lage belasting tegen gewone lage belasting SMD 0,44 (0,28 tot 0,60; 7 studies, n = 201; matig); zware training tegen BFR met lage belasting SMD −0,23 (−0,41 tot −0,05; 8 studies, n = 189; matig); hypertrofie tegen zware training SMD 0,08 (−0,22 tot 0,38; n = 114; laag).
5. **Beperkingen (volledige tekst):** alle hoofdbewijs uit reviews met lage AMSTAR-2-betrouwbaarheid, de rest kritisch laag; zeer hoge overlap (CCA 15,28%); drie reviews hebben deelnemers jonger dan 60; geen review beschreef lichaamshouding bij de bepaling van de occlusiedruk; **veiligheid niet vastgesteld**: bijwerkingen passief gemeld, stollingsmarkers n = 93 en n = 39; kwetsbare of medisch complexe ouderen nauwelijks vertegenwoordigd; geen directe valdata; registratie volgde op een voorlopige PubMed-screening. De auteurs: laag-belaste BFR hooguit "als voorzichtig bewaakte optie voor geselecteerde ouderen als zware training niet haalbaar is".
6. **Laatste verificatie:** 30-11-2026. 7. **Reviewer:** Claude.

**Voorstel:** kandidaat houden (laag). Alleen opnemen als REZA BFR als dienst of advies overweegt (zie "Wacht op Roberto").

### 2.7 PMID 43101084 — Netwerk-MA, aerobe en krachttraining bij postmenopauzale botten (voorstel: kandidaat houden, laag)

**Uitkomststatus: NEW EVIDENCE** (aanvulling op 22992273, geen conflict) · pijler: training

1. **Primaire bron:** *Frontiers in Public Health* 2026, DOI 10.3389/fpubh.2026.1948094, PMC13809121 (CC BY), PROSPERO CRD42023404292. 2. **Datum:** e-publicatie 12 november 2026; PubMed 27 november. 3. **Status:** gepubliceerd.
4. **Kernclaims:** 30 studies, 2.149 postmenopauzale vrouwen met osteopenie of osteoporose; lumbale botdichtheid aeroob MD 0,042 g/cm² (0,016 tot 0,069), kracht 0,034 (0,019 tot 0,049), gecombineerd 0,024 (0,001 tot 0,046); totale heup alleen krachttraining significant (0,062; 0,029 tot 0,096); geen verbetering van pijn of botmarkers.
5. **Beperkingen (volledige tekst):** de helft (15 van 30) van de studies is Chinees; allocatieverberging en blindering zelden toegepast en slechts één studie met laag risico op vertekening; GRADE laag voor lumbale BMD (inconsistentie en publicatiebias, funnelplot asymmetrisch) en voor serumcalcium, zeer laag voor pijn; **bij slechts 7 van 30 studies werden bijwerkingen systematisch bewaakt**, geen ernstig letsel gemeld, maar afwezigheid van meldingen is geen bewijs van veiligheid; compliance in 4 van 30 gerapporteerd; geen dosis-responsanalyse mogelijk. De tekst spreekt zichzelf tegen over de Egger-toets (eerst "significant" voor lumbale BMD, in de beperkingen "geen significante kleine-studie-effecten"); ik neem de GRADE-beoordeling over. De subgroep met botmedicatie is zeer heterogeen.
6. **Laatste verificatie:** 30-11-2026. 7. **Reviewer:** Claude.

**Voorstel:** kandidaat houden (laag). Geen nieuwe trainingsregel; voor de cliënt met een gediagnosticeerde osteopenie of osteoporose beslist de behandelaar over belasting.

### 2.8 PMID 43021890 — Liu 2026, thuistraining na de overgang (oude kandidaat van 15-11; voorstel: kandidaat houden, laag)

**Uitkomststatus: CHECKED (ongewijzigd, nu met volledige tekst)** · pijler: training

*Frontiers in Public Health* 2026, DOI 10.3389/fpubh.2026.1925532, PMC13754710 (CC BY); e-publicatie 29 oktober, PubMed 13 november. 19 RCT's, 1.128 vrouwen. BMI MD −0,57 kg/m² (−0,71 tot −0,43; I² = 0%; matig), kwaliteit van leven SMD 0,51 (0,08 tot 0,94; I² = 76%; zeer laag); geen significant effect op TUG, 5× opstaan, knijpkracht, 6MWT, vetpercentage of triglyceriden. Nieuw uit de volledige tekst: slechts vier trials met laag risico op vertekening en twee met hoog; **de kwaliteit-van-leven-uitkomst is niet significant meer** als alleen trials met gedocumenteerde menopauzestatus (k = 5; SMD 0,31; −0,05 tot 0,66) of zonder de laagste kwaliteitsklasse (k = 7) meetellen, de auteurs noemen het "preliminary"; acht trials meldden geen bijwerkingen, twee milde, één studie een val met polsbreuk (geen causale toeschrijving); naleving 66 tot 100% waar gemeld; alleen Engelstalig; thuis tegen begeleid wordt niet vergeleken. Besluit blijft: kandidaat, bij opname rating C met de boodschap "thuistraining alleen verbetert de fysieke functie niet aantoonbaar". PMID 43046145 (Sharma, thuisoefening bij sarcopenie) blijft de vervolgbron. Laatste verificatie 30-11-2026.

---

## 3. Overzicht per PMID

| PMID | Onderwerp | Uitkomststatus | Voorstel | Gelezen | Akkoord Roberto | Publicatie |
| --- | --- | --- | --- | --- | --- | --- |
| 43037982 | O'Sullivan, krachttraining en depressie | MATERIAL CHANGE | opnemen als herziening | abstract, volledige tekst en moderatortabellen | open | niet gepubliceerd |
| 43090668 | Pang, spierfalen en pauzestructuur | CONFLICT | kandidaat houden, keuze a/b/c | abstract en volledige tekst | open | niet gepubliceerd |
| 43092893 | Almeida, creatine | NEW EVIDENCE | kandidaat houden (laag) | abstract en volledige tekst | open | niet gepubliceerd |
| 43092945 | Yin, suppletie bij sarcopenie | CHECKED, NO MATERIAL CHANGE | afwijzen | abstract en volledige tekst | n.v.t. | niet gepubliceerd |
| 43092995 | Eun, kwaliteit van gewichtsverlies | CHECKED, NO MATERIAL CHANGE | afwijzen | abstract en volledige tekst | n.v.t. | niet gepubliceerd |
| 43069040 | Chen, BFR bij 60-plussers | NEW EVIDENCE | kandidaat houden (laag) | abstract en volledige tekst | open | niet gepubliceerd |
| 43101084 | Netwerk-MA, bot na de overgang | NEW EVIDENCE | kandidaat houden (laag) | abstract en volledige tekst | open | niet gepubliceerd |
| 43021890 | Liu, thuistraining na de overgang | CHECKED | kandidaat houden (laag) | abstract en volledige tekst | open (sinds 15-11) | niet gepubliceerd |
| 15 nieuwe records van 28-30 november | zie tabel 1 | CHECKED, NO MATERIAL CHANGE | afwijzen | abstract (43107791: geen abstract) | n.v.t. | niet gepubliceerd |

De overige afgewezen records van 27-11 en 28-11 (zie het voorbereidingsrapport) zijn ongewijzigd.

## 4. Wacht op Roberto

1. **CONFLICT 43090668:** keuze (a) niets doen, (b) praktijkzin bij 33497853 nuanceren, (c) record herzien. Zie §2.2.
2. **43037982:** opnemen als herziening van `krachttraining-en-depressieve-klachten` (optie 1) of als aanvullend record (optie 2, rating B). Zie §2.1; bij akkoord gaat de herziening mee in dezelfde merge als de datums hieronder.
3. **43069040:** biedt of overweegt REZA training met bloedstroombeperking? Zo niet, afwijzen.
4. **43092893, 43101084, 43021890:** record maken (laag), of laten staan als kandidaat? Geen van de drie verandert een trainingsregel.
5. **Open PR's:** er is nog een open concept-PR #117 (deze branch). Eerder genoemde `bot/actualiteit-health-*`-PR's: niet gecontroleerd in deze sessie (geen git of GitHub gebruikt).
6. **Contentpunten (geen records):** zelfmonitoring in mHealth (43056703), BIA en DXA niet uitwisselbaar bij individuen (43063219), dual-taskbeweging en cognitie (43086677), draagbare VO2max-meters (43106376).

## 5. Wat niet gelezen kon worden

- Supplementen (eFiguren, Tabel S) van alle genoemde studies: niet beschikbaar of niet opgehaald.
- Van de 43037982-tabellen is Tabel 1 (deelnemers- en trialkenmerken) niet doorgenomen; de moderatortabellen 2 tot 5 wel.
- 43107791: geen abstract in PubMed, dus alleen titel en publicatietype gezien.
- Bij 43106287, 43106407, 43105156 en 43105108 alleen het eerste deel van het abstract (buiten het domein).
- Een tweede onafhankelijke controle van de tabelwaarden is niet gedaan; getallen komen letterlijk uit abstract en tabellen.
- `scripts/actualiteit/ronde-status.mjs` is niet gedraaid en er is geen `broncontrole.json` geschreven; "broncontrole volledig" is hier een handmatige vaststelling (abstract voor alle records en volledige tekst voor de 8 genoemde kandidaten). Volgens de statustabel in `docs/actualiteitstoets.md` is dit **Wacht op menselijke beslissing**.

## 6. Wat bij de merge hoort (alleen na akkoord van Roberto)

Niet nu gedaan. Bij opname of herziening: `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` naar de mergedatum (nu 2026-11-15 en 2026.11.15, 173 records); bij een nieuw record `lastUpdated` gelijk aan de mergedatum, anders krijgt het geen NIEUW-label; bij een herziening alleen van bestaand record blijft het aantal 173, bij een nieuw record 174 (tellingen in `src/data/__tests__/integriteit.test.ts` en `reza-pr2.test.ts`, en `scripts/verify-test-inventory.mjs` indien het aantal tests verandert). Live-verificatie na deployment.

## 7. Gecontroleerde bronnen

- PubMed E-utilities (`esearch.fcgi`, `efetch.fcgi`), 30-11-2026 06:22 tot 06:33 UTC: hoofdscan en drie aanvullende zoekopdrachten (`datetype=edat`, 2026/11/28 tot 2026/11/30), abstracts van de 15 nieuwe records, en publicatiedatums en correcties van de genoemde kandidaten.
- Europe PMC (`ebi.ac.uk/europepmc`), 30-11-2026 06:25 tot 06:32 UTC: volledige tekst opgehaald en gelezen voor PMC13776590 (43037982), PMC13803328 (43090668), PMC13806941 (43092893), PMC13807104 (43092945), PMC13806486 (43092995), PMC13791540 (43069040), PMC13809121 (43101084), PMC13812737 (43105410) en PMC13754710 (43021890). Alle open access.
- Bestaande bibliotheek: `src/data/studies.ts`, `studies100.ts`, `studies-reza-pr2.ts` en `studies-actualiteit.ts` (alleen gelezen); `docs/actualiteit/voorbereiding/2026-11-27-health.md` en `docs/actualiteit/2026-11-15-health-evidence.md`.
