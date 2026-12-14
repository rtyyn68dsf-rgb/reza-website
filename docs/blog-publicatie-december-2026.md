# Blogs december 2026 en januari 2027: publicatieverslag

Datum: 14 december 2026. Handmatig in een Claude-sessie; de workflow Maandblog van 1 december faalde (zie
`docs/actualiteit/2026-12-14-health-evidence.md`, §6). Roberto koos op 14-12 alle vier voorgestelde onderwerpen.
Uitvoering: vier parallelle schrijvers (Claude) volgens `scripts/blog/opdracht.md`; daarna controle door de hoofdsessie.

**Status: alle vier gepubliceerd op 14 december 2026**, op verzoek en met akkoord van Roberto Djaló in de sessie
("Akkoord op alle vier. Ik wil ze alle vier nu LIVE"). De geplande data hieronder zijn daarmee vervallen. Reviewblok per
artikel: reviewer Roberto Djaló, gereviewd 14-12-2026, beperkingen en medische disclaimer ingevuld door de sessie.
De ⚠️-punten hieronder zijn niet meer vooraf opgelost; ze blijven staan als suggesties voor een latere bijwerking.

Oorspronkelijke status: alle vier `draft`. Publiceren vraagt per artikel: lezing door Roberto, een volledig
`review`-blok (reviewer, `gereviewdOp`, `evidenceGeverifieerd`, `vertalingenGeverifieerd`, beperkingen, disclaimer),
`gepubliceerdOp`, `laatstBijgewerktOp` en de tellingen in `blog-publication-gate.test.ts`.

| Gepland | Slug | Titel (NL) | Bronnen (PMID) |
| --- | --- | --- | --- |
| 18-12-2026 | `krachttraining-volle-agenda-ondernemers` | Krachttraining in een volle agenda | 43155272, 43173202, 41343037, 30558493 |
| 22-12-2026 | `twee-weken-minder-trainen-wat-verliest-u` | Twee weken minder trainen in december | 23347054, 28328712, 21771261, 23053130, 36360927, 34510028, 33629972, 37154489, 35961635, 26420238 |
| 29-12-2026 | `goede-voornemens-die-januari-overleven` | Goede voornemens die januari overleven | 11920693, 33296385, 35742582, 35664117, 31923898, 19916637, 24648017, 37700303 |
| 05-01-2027 | `trainingsschema-van-chatgpt-wat-onderzoek-zegt` | Een trainingsschema van ChatGPT | 43129713, 43137929, 41843416 |

## Controle door de hoofdsessie (14-12-2026)

- Alle 25 PMID's opnieuw bij PubMed opgehaald: elk citaat in `aanvullendeBronnen` klopt met DOI en eerste auteur.
- Elk cijfer in de Nederlandse tekst vergeleken met de opgehaalde abstracts. Wat niet letterlijk voorkwam, is met de hand
  nagelopen: jaartallen, de doelgroep "40 tot 70", "21 trials" (abstract: "Twenty-one trials") en "47" (abstract:
  "Forty-seven reports"). Uitgeschreven getallen ("elf studies" enz.) zijn niet automatisch gecontroleerd; zie de
  claimtabellen per artikel hieronder.
- Alle `evidenceSlugs`, `gerelateerdeSlugs` en interne links verwijzen naar bestaande records en gepubliceerde artikelen.
- Geen gedachtestreepjes. `tsc`, `eslint` en `npm test` (317/317) groen.
- Overlap: de artikelen over de feestdagen (13-11), gewoontes (09-09) en de minimale dosis (25-09) zijn gelezen; de nieuwe
  artikelen verwijzen ernaar en herhalen ze niet.

## ⚠️ Beslispunten voor Roberto (samengevat)

1. Geen enkel artikel bevat een persoonlijke anekdote; die is bewust niet verzonnen. Per artikel staat waar een eigen
   ervaring sterk zou zijn.
2. Ik-vorm in praktijkalinea's ("mijn optelsom", "wat ik ervan meeneem"): bevestigen dat u die stem wilt dragen.
3. "Twee weken minder trainen": geen meta-analyse meet precies 1 à 2 weken pauze; dat deel steunt op kleine studies bij jonge
   mannen. Dat staat in de tekst; beoordeel of de titel niet te veel belooft.
4. AI-artikel: de zin "een conclusie die een trainingsbedrijf als het onze goed uitkomt" is bewust zelfkritisch.
5. De slotalinea's verwijzen nog naar `/personal-training` en `/groepslessen`. Gaat 1-op-1 training naar de nieuwe site,
   dan deze links vóór publicatie aanpassen.
6. Alleen abstracts gelezen, geen volledige teksten.

---

# Verslag: `krachttraining-volle-agenda-ondernemers`

## Verslag concept "krachttraining-volle-agenda-ondernemers" (december 2026)

Status: concept (`status: "draft"`, `geplandVoor: "2026-12-18"`). Geschreven op 14-12-2026. Niets in de repository gewijzigd.
Profiel-CTA: https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_volle_agenda (alleen NL).

### 1. Onderwerpkeuze en verschil met bestaande blogs

Het onderwerp lag vast in de opdracht: krachttraining volhouden naast werk, een eigen bedrijf en een gezin. De kern komt uit twee
nieuwe bibliotheekrecords van de actualiteitsronde van 14-12-2026 (Remmert 2026 over sets per training, Zhang 2026 over het tijdstip),
aangevuld met twee bestaande records over wekelijks volume en frequentie (Pelland 2026, Schoenfeld 2019).

Verschil met bestaande artikelen:
- `minimale-effectieve-dosis-krachttraining` gaat over *hoeveel* (laag volume bij 60-plussers, twee vaste momenten, verkorte training in een drukke week). Dit artikel gaat over *hoe u een gegeven hoeveelheid verdeelt* (per training versus per week, tijdstip) en over *wat u in een verkorte training houdt*. Het verwijst naar dat artikel voor het "hoeveel" en voor "verkort is beter dan niets", zonder het te herhalen. De twee vaste momenten en de oefenkeuze komen niet terug.
- `gewoontes-vormen-voor-consistentie`: alleen één verwijzende zin ("heeft u een vast moment dat werkt, houd het vast"), geen herhaling van het onderzoek of de voorbeelden (dinsdag en vrijdag, tas bij de deur).
- `trainen-tot-falen-of-niet` en `zwaar-of-licht-krachttraining-spiergroei` (intensiteit en belasting) worden niet behandeld.

### 2. Geverifieerde bronnen (PubMed-abstract zelf opgehaald via E-utilities, 14-12-2026)

| Auteurs | Jaar | Tijdschrift | DOI | PMID | Soort studie (PubMed) | Populatie volgens abstract | In bibliotheek |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Remmert JF, Pelland JC, Robinson ZP, Hinson SR, Zourdos MC | 2026 | Sports Medicine (online, nog geen jaargang/pagina's) | 10.1007/s40279-026-02590-6 | 43155272 | Systematic review; reeks multi-level meta-regressies | Niet vermeld (geen leeftijd, geen aantal studies of deelnemers); modellen gecorrigeerd voor duur en trainingsstatus | `setvolume-per-training-kracht-spiergroei-2026` |
| Zhang Z, Jiang Y, Guan R, Geng W | 2026 | International Journal of Obesity (online) | 10.1038/s41366-026-02281-2 | 43173202 | Systematic review en meta-analyse | 21 trials, n = 737, mensen met overgewicht en obesitas; leeftijd niet vermeld | `tijdstip-van-trainen-overgewicht-2026` |
| Pelland JC, Remmert JF, Robinson ZP, Hinson SR, Zourdos MC | 2026 | Sports Medicine 56(2):481-505 | 10.1007/s40279-025-02344-w | 41343037 | Meta-analysis, systematic review (meta-regressies) | 67 studies, 2.058 deelnemers, 79,1% man, gemiddelde leeftijd 25,16 ± 5,22 jaar | `dosis-respons-krachttraining-volume-frequentie` |
| Schoenfeld BJ, Grgic J, Krieger J | 2019 | Journal of Sports Sciences 37(11):1286-1295 | 10.1080/02640414.2018.1555906 | 30558493 | Systematic review en meta-analyse | 25 studies; leeftijd niet vermeld | `trainingsfrequentie-optimum-hypertrofie` |

Alle vier staan in de evidence library, dus `aanvullendeBronnen` is leeg.

### 3. Elke onderzoeksclaim in de NL-tekst naast het abstract

| NL-tekst | Letterlijke zin uit het abstract |
| --- | --- |
| Pelland: 67 studies met samen 2.058 deelnemers, reeks meta-regressies | "A series of multi-level meta-regressions were performed ... utilizing 67 total studies of 2058 participants (79.1% male, 20.9% female; average age 25.16 ± 5.22 years)." |
| Meer sets per week ging samen met meer spiergroei en meer krachttoename, maar met afnemende meeropbrengst | "indicating that gains in muscle size and strength increase as volume increases. However, both best-fit models suggest diminishing returns" |
| Bij kracht vlakte die opbrengst duidelijk sterker af dan bij spiergroei | "with the diminishing returns for strength being considerably more pronounced." |
| Voor spiergroei was vaker trainen niet duidelijk beter: de uitkomst paste bij een verwaarloosbaar effect | "The posterior probability of the marginal slope exceeding zero for frequency's effect on hypertrophy was less than 100%, indicating compatibility with negligible effects." |
| Voor kracht nam de winst wel toe met een hogere frequentie, ook daar met afnemende meeropbrengst | "In contrast, the posterior probability for strength was 100%, suggesting strength gains increase with increasing frequency, albeit with diminishing returns." |
| Schoenfeld 2019, 25 studies | "a total of 25 studies were deemed to meet inclusion criteria." |
| Bij gelijk wekelijks volume geen significant verschil in spiergroei tussen vaker en minder vaak trainen | "Results showed no significant difference between higher and lower frequency on a volume-equated basis." |
| Bij een gegeven volume kunt u de frequentie kiezen op basis van persoonlijke voorkeur | "Thus, for a given training volume, individuals can choose a weekly frequency per muscle groups based on personal preference." |
| Remmert: systematische review, sets per training in plaats van per week | Titel: "Meta-regressions of the Effect of Per-Session Volume on Hypertrophy and Strength: A Systematic Review"; "the nature of the dose response of per-session set volume remains underexplored." |
| Ook daar gaven meer sets meer kracht en meer spiergroei, met afnemende meeropbrengst | "indicating positive dose-response relationships between per-session set volume and hypertrophy and strength gains. However, both best-fit models suggest diminishing returns as per-session set volume increases" |
| Het punt waarna een extra set in dezelfde training geen aantoonbaar groter resultaat meer gaf | "The point of undetectable outcome superiority (PUOS) was identified as the per-session set volume in which additional sets did not result in a > 50% likelihood of the difference in hypertrophy or strength gain exceeding the smallest detectable effect size." (vereenvoudigd weergegeven, zie punt 5) |
| Voor kracht rond 2 directe sets; voor spiergroei rond 11 sets, indirecte set als halve set | "with the PUOS occurring at ~ 2 'direct' sets for strength and ~ 11 'fractional' sets for hypertrophy"; "quantified as 1 for 'total,' 0.5 for 'fractional,' and 0 for 'direct.'" |
| Directe en indirecte sets, naar specificiteit voor de meting | "all contributing sets were classified as direct or indirect, depending on their specificity to the measurement." (het kniebuigingvoorbeeld is eigen uitleg) |
| Halve set is een aanname, niet vastgesteld; andere waarde verschuift de drempels | "the counting of indirect sets as 0.5 is not empirically derived; thus, a different value assigned to indirect sets could change the thresholds presented." |
| Weinig gegevens over zeer veel sets per training; auteurs vragen om voorzichtigheid | "there is insufficient data with very high per-session set volumes ... thus, the PUOS should be interpreted cautiously." |
| Voor kracht vlakt het per training sterker af (impliciet in "voor kracht gebeurt dat al na een paar sets" en "omslagpunt voor spiergroei veel hoger") | "the 'direct' set model for strength gains suggests more strongly diminishing returns compared to the 'fractional' set model for hypertrophy." |
| Zhang: 21 trials, 737 deelnemers met overgewicht of obesitas | "Twenty-one trials (n = 737) were included." / "in people with overweight and obesity" |
| Ochtend verschilde niet significant van later op de dag | "AM and PM exercise did not differ significantly in other outcomes, with the certainty of evidence ranging from high to very low." |
| Verkennende deelanalyses duurtraining: ochtend voor cholesterol, avond voor de onderdruk | "Exploratory subgroup analyses suggested that AM aerobic exercise produced more favorable effects on total cholesterol ... and low-density lipoprotein cholesterol ..., whereas PM aerobic exercise was more beneficial for diastolic blood pressure" |
| Nuchter trainen verlaagde triglyceriden iets meer; hield geen stand in gevoeligheidsanalyses; zekerheid laag | "Compared with fed exercise, fasted exercise was more effective at reducing triglycerides (Hedges' g = 0.29 ...); however, sensitivity analyses indicated that this finding was not robust, and the certainty of evidence was low." ("iets meer" is de vertaling van een kleine effectgrootte; getal zelf niet in de tekst) |
| Bewijs onvoldoende om een bepaald tijdstip aan te raden | "Current evidence is insufficient to support recommending a specific time of day for exercise to improve a given metabolic outcome in populations with overweight and obesity." |
| Uitkomsten lichaamssamenstelling en hart- en stofwisselingswaarden, niet kracht | "compared the effects of different exercise timings on body composition and cardiometabolic parameters" |
| Pelland: gemiddeld 25 jaar, 79 procent man | "79.1% male ... average age 25.16 ± 5.22 years" |
| Remmert en Schoenfeld noemen geen leeftijden; Remmert ook geen aantallen | Gecontroleerd: beide abstracts bevatten geen leeftijd; Remmert geen aantal studies of deelnemers. |
| "Remmert ... deels dezelfde onderzoeksgroep" | Auteurslijsten in PubMed: Remmert, Pelland, Robinson, Hinson, Zourdos op beide artikelen. |

Afleidingen die in de tekst expliciet als afleiding zijn benoemd (geen onderzoeksuitkomst): het verdelen van sets over twee of drie
korte trainingen, het rekenvoorbeeld met zes sets, en het advies om in een krappe week de eerste sets te houden.

### 4. Bewust weggelaten claims

- Effectgroottes en betrouwbaarheidsintervallen van Zhang (Hedges' g 0,29; 0,67; 0,56; -0,33; 0,39): voor de lezer niet nodig en de subgroepen zijn verkennend.
- Het nuchter trainen als advies: weggelaten omdat de bevinding niet standhield; alleen genoemd als niet-robuuste uitkomst.
- Dat sets boven het omslagpunt "niets" opleveren of schaden: het abstract zegt uitdrukkelijk dat dit onbekend is.
- Een concrete trainingsduur (bijvoorbeeld "dertig minuten") of een aantal trainingen als norm: staat in geen van de abstracts.
- De praktijknotitie uit het bibliotheekrecord "het beste moment om te trainen is het moment dat u volhoudt": niet uit het abstract, daarom niet als onderzoeksclaim gebruikt.
- Uitspraken over 40- tot 70-jarigen: geen van de abstracts rapporteert deze groep; alleen als kanttekening genoemd.
- Persoonlijke anekdotes van Roberto of cliëntvoorbeelden: niet verzonnen.

Voorstel voor `beperkingen` en `medischeDisclaimer` bij publicatie (het draft-type kent geen reviewblok):
- beperkingen NL: "De analyses over volume en frequentie gingen grotendeels over jonge volwassenen (gemiddeld 25 jaar) of noemen geen leeftijd; het onderzoek naar het tijdstip ging over mensen met overgewicht of obesitas en over stofwisselingsuitkomsten, niet over kracht. De drempels per training hangen af van een niet vastgestelde rekenregel voor indirecte sets. Het verdelen over korte trainingen is een afleiding, geen geteste aanpak. Het artikel schrijft geen persoonlijk schema voor."
- medischeDisclaimer NL: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u met krachttraining begint of uw schema aanpast, zeker bij een hart- of vaatziekte, een te hoge bloeddruk, gewrichts- of rugklachten, een blessure, diabetes of medicatiegebruik."

### 5. ⚠️-punten voor Roberto

1. ⚠️ Persoonlijke noot ontbreekt bewust. Als ondernemer met een eigen zaak kunt u in de inleiding of bij "Een plan B" een eigen, echte ervaring toevoegen (hoe u zelf training inpast). Niets verzonnen.
2. ⚠️ Vereenvoudiging PUOS: "geen aantoonbaar groter resultaat meer" is een leesbare weergave van "geen > 50% kans dat het verschil het kleinst detecteerbare effect overschrijdt". Inhoudelijk akkoord?
3. ⚠️ Het rekenvoorbeeld (zes sets, één lange training versus drie keer twee) is een eigen illustratie op basis van de ~2 directe sets. Het abstract test geen schema's. Schrappen als u het te stellig vindt.
4. ⚠️ Het kniebuigingvoorbeeld voor een "directe set" is eigen uitleg van "specificity to the measurement".
5. ⚠️ Zhang 2026 gaat over overgewicht en obesitas en over stofwisselingsuitkomsten; dat staat in de tekst. Overweeg of het tijdstip-deel daarmee sterk genoeg is voor de algemene doelgroep.
6. ⚠️ De zin over nuchter trainen bij diabetes of bloedsuikerverlagende medicatie in "Wanneer u beter eerst overlegt" is een voorzorgszin, geen onderzoeksclaim. Medisch akkoord?
7. ⚠️ Slug bevat "ondernemers", de tekst richt zich breder (werk, bedrijf, gezin). Eventueel slug aanpassen naar bijvoorbeeld `krachttraining-volle-agenda` vóór publicatie.
8. ⚠️ Lengte: ongeveer 1.300 woorden NL (inclusief koppen), aan de bovenkant van de marge.
9. ⚠️ Remmert 2026 en Zhang 2026 zijn online-first: nog geen jaargang of pagina's in PubMed.
10. ⚠️ Bij publicatie: reviewblok invullen (voorstel hierboven), tellingen in `blog-publication-gate.test.ts` en de testinventaris; de hoofdsessie doet de tests.

---

# Verslag: `twee-weken-minder-trainen-wat-verliest-u`

## Verslag: twee-weken-minder-trainen-wat-verliest-u

Concept (status `draft`, geplandVoor 2026-12-22). Abstracts opgehaald via PubMed E-utilities (efetch, XML) op 14-12-2026. Geen volledige teksten gelezen; elk getal hieronder staat in het abstract.

### 1. Onderwerpkeuze en verschil met bestaande blogs

Vraag: wat kost een of twee weken minder of niet trainen in de feestdagen aan kracht en spiermassa, komt het terug, en hoe weinig is nodig om het vast te houden. Dit speelt bij de doelgroep elk jaar in december, en er zijn meta-analyses over voor zowel stoppen (Bosquet 2013, Grgic 2022, Yang 2022) als onderhoud (Spiering 2021).

Verschil met bestaande artikelen:
- `spierverlies-begint-rond-dertig-feestdagen` (13-11-2026) gaat over leeftijdsgebonden spierverlies, gewichtstoename in de feestdagen, dagelijks wegen en water voor het eten. Hier niet herhaald; in de derde alinea wordt ernaar verwezen.
- `minimale-effectieve-dosis-krachttraining` gaat over hoe weinig genoeg is om *vooruit* te gaan (Radaelli, Borde, Fisher). Dit artikel gaat over *vasthouden* na of tijdens een pauze (Spiering). Borde 2015 wordt alleen in één zin genoemd, als vergelijking, met link naar het bibliotheekrecord en het bestaande artikel.
- Geen bestaand artikel behandelt detraining, hertraining of spiergeheugen.

Overwogen alternatieven: (a) alleen spiergeheugen en hertraining in januari (te dun onderbouwd: vooral narratieve reviews en kleine studies); (b) eiwit tijdens een trainingspauze (geen geschikte meta-analyse gevonden in de korte zoektocht en overlapt met `eiwitinname-hoeveelheid-timing`).

Interne links (NL): /nl/blog/spierverlies-begint-rond-dertig-feestdagen, /nl/onderzoeken/dosis-respons-krachttraining-gezonde-oudere-volwassenen, /nl/blog/minimale-effectieve-dosis-krachttraining, /nl/blog/gewoontes-vormen-voor-consistentie, plus /nl/groepslessen en /nl/personal-training in de slotalinea. Alle blog-slugs zijn `published`; het onderzoeksrecord bestaat in `studies100.ts` (gecontroleerd met tsx tegen `studies` en `blogPosts`).

### 2. Geverifieerde bronnen

| Auteurs | Jaar | Tijdschrift | DOI | PMID | Soort studie | Populatie |
| --- | --- | --- | --- | --- | --- | --- |
| Bosquet L, Berryman N, Dupuy O, Mekary S, Arvisais D, Bherer L, Mujika I | 2013 | Scand J Med Sci Sports 23(3):e140-9 | 10.1111/sms.12047 | 23347054 | Meta-analyse (103 studies) | Gemengd; moderatoren trainingsstatus, geslacht, leeftijd (>65 apart genoemd) |
| Hwang PS, Andre TL, McKinley-Barnard SK, Morales Marroquín FE, Gann JJ, Song JJ, Willoughby DS | 2017 | J Strength Cond Res 31(4):869-881 | 10.1519/JSC.0000000000001807 | 28328712 | RCT (losse studie, supplementonderzoek) | 20 getrainde mannen, 20,95 ± 1,23 jaar |
| Ogasawara R, Yasuda T, Sakamaki M, Ozaki H, Abe T | 2011 | Clin Physiol Funct Imaging 31(5):399-404 | 10.1111/j.1475-097X.2011.01031.x | 21771261 | RCT (losse studie) | 15 jonge, voorheen ongetrainde mannen; bankdrukken |
| Ogasawara R, Yasuda T, Ishii N, Abe T | 2013 | Eur J Appl Physiol 113(4):975-85 | 10.1007/s00421-012-2511-9 | 23053130 | RCT (losse studie) | 14 jonge mannen; bankdrukken |
| Grgic J | 2022 | Int J Environ Res Public Health 19(21):14048 | 10.3390/ijerph192114048 | 36360927 | Meta-analyse (6 studies, 8 groepen) | Oudere volwassenen (leeftijd niet nader in abstract) |
| Yang Y, Chen SC, Chen CN, Hsu CW, Zhou WS, Chien KY | 2022 | J Aging Phys Act 30(3):552-566 | 10.1123/japa.2020-0493 | 34510028 | Systematische review en meta-analyse (15 RCT's, n = 383) | Middelbare leeftijd en ouder; beenkracht |
| Spiering BA, Mujika I, Sharp MA, Foulis SA | 2021 | J Strength Cond Res 35(5):1449-1458 | 10.1519/JSC.0000000000003964 | 33629972 | Kort narratief overzicht ("brief, narrative review") | Algemene populaties; jongere en oudere mensen apart |
| Sharples AP, Turner DC | 2023 | Am J Physiol Cell Physiol 324(6):C1274-C1294 | 10.1152/ajpcell.00099.2023 | 37154489 | Narratief overzicht | n.v.t. (mechanismen) |
| Rahmati M, McCarthy JJ, Malakoutinia F | 2022 | J Cachexia Sarcopenia Muscle 13(5):2276-2297 | 10.1002/jcsm.13043 | 35961635 | Systematische review en meta-analyse (147 artikelen) | Mensen en knaagdieren |
| Borde R, Hortobágyi T, Granacher U (bestaand record `dosis-respons-krachttraining-gezonde-oudere-volwassenen`) | 2015 | Sports Med 45(12):1693-1720 | 10.1007/s40279-015-0385-9 | 26420238 | Systematische review en meta-analyse (25 RCT's) | Gezonde volwassenen, gemiddeld 65+ |

### 3. Elke onderzoeksclaim naast het abstract

| NL-tekst | Letterlijke zin uit het abstract |
| --- | --- |
| Bosquet ... 2013 ... bundelden 103 studies waarin mensen stopten met krachttraining | "Seven databases were searched from which 103 of 284 potential studies met inclusion criteria." / "assess the effect of resistance training cessation on strength performance" |
| Het stoppen ging ten koste van elke gemeten vorm van spierkracht, van maximale kracht tot explosief vermogen | "Results indicated a detrimental effect of resistance training cessation on all components of muscular performance: [submaximal strength ...], [maximal force ...], [maximal power ...]" |
| Hoe langer de pauze duurde, hoe groter het verlies | "A dose-response relationship between the amplitude of SMD and the duration of training cessation was identified." |
| Bij mensen ouder dan 65 was het effect groter | "The effect of resistance training cessation was found to be larger in older people (> 65 years old)." |
| Mensen die verder weinig actief waren, verloren meer maximale kracht en explosief vermogen dan recreatieve sporters | "The effect was also larger in inactive people for maximal force and maximal power when compared with recreational athletes." |
| De samenvatting noemt geen termijn in weken | (eigen vaststelling: het abstract van Bosquet noemt geen weken) |
| Hwang 2017, gerandomiseerd, twintig mannen van rond de 21 met trainingservaring | "Twenty resistance-trained men (age 20.95 ± 1.23 years; n = 20) were randomized into one of 2 groups (PRO or CHO; 25 g)" |
| vier weken trainen, twee weken stoppen, vier weken weer trainen | "(4-week RT; 2-week DT; 4-week ReT)" |
| Het onderzoek ging eigenlijk over een eiwitsupplement | "...not differentially affected by whey protein supplementation" (titel); "consuming their respective supplement" |
| hun beenperskracht nam na de twee weken rust niet af | "LPS was elevated throughout the 10-week training study (p = 0.003) with no decrease in LPS after DT in both groups." |
| Ogasawara 2011: vijftien jonge mannen die nog niet trainden, bankdrukken | "Fifteen young men were divided into continuous training (CTr) or retraining (RTr) groups and performed high-intensity bench press training." / "in previously untrained men" |
| De ene groep trainde vijftien weken door, de andere stopte na zes weken voor drie weken | "The CTr group trained continuously for 15 weeks, while the RTr group trained for 6 weeks, stopped for a 3-week detraining period and resumed training at week 10." |
| Na die drie weken waren spieromvang en maximale kracht niet aantoonbaar gedaald | "In the RTr group, there were no significant decreases in muscle CSA and 1-RM after the 3-week detraining period" |
| na vijftien weken was de winst in beide groepen vergelijkbaar | "Ultimately, improvements in 1-RM and muscle CSA in both groups were similar after the 15-week training period." |
| Ogasawara 2013: veertien jonge mannen; zes weken training en drie weken pauze wisselden elkaar af | "14 young men were randomly divided into a CTR group and a PTR group" / "the PTR group performed three cycles of 6-week training (or retraining), with 3-week detraining periods between training cycles" |
| Na 24 weken waren spieromvang en kracht net zo toegenomen als in de groep die steeds doortrainde | "Thus, overall improvements in muscle CSA and strength were similar between the groups." / "...result in muscle hypertrophy similar to that occurring with continuous resistance training after 24 weeks." |
| ... twee ervan met maar één oefening | "Both groups performed high-intensity bench press exercise training" (Ogasawara 2013); "performed high-intensity bench press training" (Ogasawara 2011). Hwang gebruikte een vierdaags programma en mat beenperskracht. |
| Grgic 2022 bundelde zes studies naar spieromvang bij oudere volwassenen | "Six studies, with eight groups, were included in the review." / "effect of resistance training cessation (detraining) on muscle size in older adults" |
| Na negen tot 24 weken training waren de spieren gegroeid | "Resistance training interventions lasted from 9 to 24 weeks." / "muscle size significantly increased following the resistance training intervention" |
| na het stoppen namen ze weer af | "there was a significant decrease in muscle size following training cessation" |
| Bij 12 tot 24 weken niet significant, bij 31 tot 52 weken wel | "there was no significant decrease in muscle size following 12-24 weeks of training cessation" / "There was a significant decrease in muscle size following 31-52 weeks of training cessation" |
| verlies hangt waarschijnlijk samen met de duur; verloop in de tijd moet nog worden onderzocht | "the loss of muscle size might be related to detraining duration, with greater muscle loss occurring during longer duration detraining periods. Future studies are required to establish the time course" |
| Yang 2022: vijftien gerandomiseerde studies met 383 mensen van middelbare en oudere leeftijd, beenkracht | "A systematic search yielded 15 randomized control trails (n = 383) eligible for inclusion." / titel: "Lower Limb Muscle Strength Maintenance in Middle-Aged and Older Adults" |
| Korter dan 24 weken getraind en niet langer gestopt dan de trainingsperiode: winst vastgehouden, maar alleen na zware training | "When RTD < 24 weeks and DD ≤ RTD, only the high-intensity groups maintained the RT benefits" |
| Pauze langer dan de trainingsperiode: winst ook na zware training niet behouden | "However, when DD > RTD, the RT benefits were not maintained even with high intensity." |
| 24 weken of langer getraind: winst vastgehouden, ook na een even lange of langere pauze en na gemiddelde of lichte intensiteit | "The results showed that RTD ≥ 24 weeks and DD ≥ RTD, the RT benefits were still significantly maintained even with medium and low intensity" |
| Twee weken in december tegen maanden opbouw | Eigen redenering, in de tekst als zodanig benoemd ("mijn optelsom ..., geen uitkomst die iemand precies zo heeft gemeten") |
| Spiering 2021: kort overzichtsartikel, geen systematische review, over de kleinste hoeveelheid training om prestaties te behouden | "The primary purpose of this brief, narrative review is to identify the minimal dose of exercise (i.e., frequency, volume, and intensity) needed to maintain physical performance over time." |
| bijna iedereen die sport heeft periodes zonder tijd door persoonlijke, familie- of werkverplichtingen | "Nearly every physically active person encounters periods in which the time available for exercise is limited (e.g., personal, family, or business conflicts)." |
| kracht en spieromvang, in elk geval bij jongere mensen, tot 32 weken behouden met één training per week en één set per oefening, zolang de relatieve belasting gelijk bleef | "Strength and muscle size (at least in younger populations) can be maintained for up to 32 weeks with as little as 1 session of strength training per week and 1 set per exercise, as long as exercise intensity (relative load) is maintained" |
| Bij ouderen voor spieromvang mogelijk tot twee keer per week, twee tot drie sets, dezelfde belasting | "in older populations, maintaining muscle size may require up to 2 sessions per week and 2-3 sets per exercise, while maintaining exercise intensity" |
| Intensiteit de belangrijkste factor; frequentie en volume kunnen flink omlaag | "exercise intensity seems to be the key variable for maintaining physical performance over time, despite relatively large reductions in exercise frequency and volume" |
| Borde: twee keer per week met twee tot drie sets ... opbouwen van kracht bij gezonde 65-plussers | "most effective in improving measures of muscle strength: a training frequency of two sessions per week (mean SMDbs = 2.13), a training volume of two to three sets per exercise (mean SMDbs = 2.99)" / "RCTs that examined the effects of RT in adults with a mean age of 65 and older" |
| onderliggende studies van lage kwaliteit | "the poor overall methodological study quality (mean PEDro score 4.6 points)" |
| December: één korte training op het gewicht dat u gewend bent past bij wat Spiering beschrijft; zwaarte gelijk houden | Toepassing van de Spiering-zin hierboven ("as little as 1 session ... as long as exercise intensity (relative load) is maintained"); geen eigen uitkomst |
| kleine studies wijzen erop dat een pauze van twee weken weinig meetbaar verlies geeft | Hwang: "no decrease in LPS after DT"; Ogasawara 2011: "no significant decreases ... after the 3-week detraining period" |
| Sharples en Turner 2023, overzichtsartikel: spierweefsel kan door eerdere training worden 'voorbereid' en reageert later beter op opnieuw trainen, ook na een flinke periode zonder training | "Research has demonstrated that skeletal muscle tissue can be \"primed\" by earlier positive encounters with exercise training that can enhance adaptation to later retraining, even following significant periods of exercise cessation or detraining." |
| Ogasawara 2011: spieren groeiden na de pauze net zo goed als in de eerste trainingsperiode | "increases in muscle CSA after retraining were similar to those observed after initial training" |
| Veelgenoemde verklaring: spiercellen bewaren extra celkernen blijvend | "one potential mechanism thought to mediate muscle memory is the permanent retention of myonuclei acquired during the initial phase of hypertrophic growth" |
| Rahmati 2022 vond dat bij mensen niet terug; celkernen gingen verloren bij spierafname en met het ouder worden | "Skeletal muscle hypertrophy was associated with higher myonuclear content that was retained in rodents, but not humans, with atrophy" / "myonuclei are not permanent but are lost during periods of atrophy and with ageing" |
| andere mechanismen, zoals epigenetische veranderingen, spelen een grotere rol | "suggest other mechanisms, such as epigenetics, may have a more important role" (uitleg "in hoe genen worden afgelezen" is algemene definitie, geen bronclaim) |
| 65-plussers verliezen bij stoppen meer (slotsectie) | Bosquet: "larger in older people (> 65 years old)" |

### 4. Bewust weggelaten

- Effectgroottes (SMD's, Cohen's d, betrouwbaarheidsintervallen) van Bosquet, Grgic en Yang: niet uit te leggen zonder de lezer te misleiden over omvang in kilo's of procenten.
- Hwang 2017: "both groups retained lean mass after DT" staat in het abstract met de toevoeging "Although not statistically significant"; die zin is dubbelzinnig en is weggelaten. Alleen de krachtuitkomst is gebruikt.
- Ogasawara 2013: dat de groei in de tweede pauze/hertrainingscyclus *hoger* was dan bij doortrainen. Klinkt als een reden om pauzes in te lassen; dat gaat te ver voor 14 jonge mannen.
- Spiering 2021 over uithoudingsvermogen (2 sessies per week, 33 tot 66 procent minder volume, 15 weken): buiten het onderwerp.
- Seaborne et al. 2018 (Sci Rep, PMID 29382913, epigenetisch spiergeheugen): abstract gelezen, maar te technisch en één kleine studie; niet opgenomen.
- Mujika & Padilla 2000 (Sports Med, PMID 10966148, narratief, kortetermijndetraining): "strength performance declines are limited" gaat vooral over sporters; niet gebruikt om de tekst niet te overladen.
- Zhang et al. 2026 (Front Physiol, PMID 42558561, detraining en lichaamssamenstelling): gaat vooral over cardiometabole uitkomsten en "muscle mass ... no longer significant"; niet passend en lastig eerlijk samen te vatten.
- Geen uitspraak over hoeveel procent of hoeveel kilo kracht of spier u in twee weken verliest: dat staat in geen van de abstracts.
- Geen advies om in januari met een lager gewicht te herstarten: niet onderbouwd door de gelezen abstracts.

### 5. ⚠️ Punten voor Roberto

1. ⚠️ Er is geen meta-analyse gevonden die specifiek een pauze van één tot twee weken meet. Het "twee weken"-deel steunt op drie kleine studies bij jonge mannen (Hwang, Ogasawara 2011 en 2013); dat staat expliciet in de tekst. Beoordeel of de titel ("wat verliest u echt?") daarmee niet meer belooft dan het artikel waarmaakt.
2. ⚠️ Persoonlijke noot ontbreekt bewust. Waar het sterk zou zijn: na de intro (hoe u zelf met december omgaat, of hoe het in de groepslessen rond de feestdagen gaat) en in "Wat dit kan betekenen voor december". Niets verzonnen; vul zelf aan of laat het weg.
3. ⚠️ De alinea "Wie het hele jaar heeft getraind ..." en de decemberalinea zijn redeneringen/toepassingen. Ze zijn in de tekst als zodanig benoemd ("mijn optelsom"; "past bij wat het overzicht van Spiering beschrijft"). Controleer of u die stem ("mijn") wilt dragen.
4. ⚠️ Hwang 2017 ging eigenlijk over een wei-eiwitsupplement; de pauze-uitkomst geldt voor beide groepen (eiwit en koolhydraat). Dat staat in de tekst, maar het blijft een bijvangst van een supplementstudie.
5. ⚠️ Grgic 2022 noemt "older adults" zonder leeftijdsgrens in het abstract; de tekst zegt daarom alleen "oudere volwassenen". Yang 2022 is de enige bron die expliciet middelbare leeftijd meeneemt.
6. ⚠️ Spiering 2021 en Sharples & Turner 2023 zijn narratieve overzichten; dat staat in de tekst. Spiering is mede geschreven vanuit militaire en sportcontext.
7. ⚠️ Geen van de nieuwe bronnen staat in de evidence library. Als evidenceSlug is het bestaande Borde-record gebruikt (`dosis-respons-krachttraining-gezonde-oudere-volwassenen`), dat in de tekst wordt aangehaald. Overweeg Bosquet 2013, Grgic 2022 en/of Yang 2022 als record toe te voegen via een actualiteitsronde.
8. ⚠️ "Dat kost ongeveer vier minuten" over het Performance Profile is overgenomen uit de eerdere edities; controleer of dat nog klopt.
9. ⚠️ Gepland voor 22-12-2026; voor publicatie zijn reviewer, reviewdatum, beperkingen en medische disclaimer (review-blok) nog nodig. Voorstel beperkingen: korte pauzes alleen onderzocht bij kleine groepen jonge mannen; overige gegevens zijn groepsgemiddelden; geen persoonlijke trainingsdosis.

---

# Verslag: `goede-voornemens-die-januari-overleven`

## Verslag: "Goede voornemens die januari overleven" (concept, gepland 29-12-2026)

Slug: `goede-voornemens-die-januari-overleven`. Categorie: "Gedrag & Gewoontes" / "Behaviour & Habits" (dezelfde als het bestaande gewoonte-artikel; er is geen aparte categorie "Mentaal" in blog.ts). Status `draft`. Alle abstracts zelf opgehaald via PubMed E-utilities (efetch, XML) op 14-12-2026. Lengte: ca. 1.300 woorden NL (incl. tussenkoppen), 28 alinea's, 9 tussenkoppen.

### 1. Onderwerpkeuze en verschil met bestaande blogs

Het artikel beantwoordt de vraag hoe u een voornemen rond bewegen formuleert en plant zodat het de drukke weken na januari overleeft, voor lezers die werk, ondernemen en gezin combineren. Het past bij de publicatie op 29 december en sluit aan op het novemberstuk over de feestdagen.

Verschil met `gewoontes-vormen-voor-consistentie` (Ma 2023): dat artikel gaat over automatisme na verloop van tijd (vaste momenten, koppelen aan bestaande routines). Dit artikel gaat over de stap daarvoor: hoe het voornemen geformuleerd wordt (benaderen versus vermijden), het als-dan-plan (implementatie-intenties) en zelfmonitoring, met eigen bronnen. Het herhaalt de praktische notitie van het gewoonte-artikel niet en verwijst ernaar. Van Ma 2023 wordt alleen één nieuw gegeven uit het abstract gebruikt dat het bestaande artikel niet noemt (probleemoplossing in de meta-regressie). Verschil met `spierverlies-begint-rond-dertig-feestdagen`: dat gaat over spiermassa en gewicht in december; hier wordt er alleen naar gelinkt voor het voorbeeld van dagelijks wegen.

Overwogen alternatieven: (a) het "fresh start"-effect (Dai, Milkman, Riis 2014): niet gebruikt, het staat in Management Science en niet op PubMed; (b) de meta-analyse van Bélanger-Gravel, Godin en Amireault (2013, Health Psychol Rev) over implementatie-intenties: niet op PubMed gevonden (esearch op titel, auteurs en tijdschrift gaf geen treffer), daarom vervangen door Peng 2022 en Lin 2022 (beide wel op PubMed, beide systematische review met meta-analyse). De gevonden Bélanger-Gravel-publicatie op PubMed (PMID 23005579) is een losse RCT bij ouderen met obesitas en is niet gebruikt.

### 2. Geverifieerde bronnen

| Auteurs | Jaar | Tijdschrift | DOI | PMID | Soort studie | Populatie |
| --- | --- | --- | --- | --- | --- | --- |
| Norcross JC, Mrykalo MS, Blagys MD | 2002 | J Clin Psychol 58(4):397-405 | 10.1002/jclp.1151 | 11920693 | Prospectieve observationele studie (geen loting), telefonische interviews | 159 mensen met voornemen, 123 zonder; leeftijd niet in abstract |
| Oscarsson M, Carlbring P, Andersson G, Rozental A | 2020 | PLoS One 15(12):e0234097 | 10.1371/journal.pone.0234097 | 33296385 | Gerandomiseerd experiment (loting over drie ondersteuningsniveaus); geen systematische review | 1.066 mensen uit het algemene publiek; leeftijd niet in abstract (affiliatie: Stockholm University) |
| Peng S, Othman AT, Yuan F, Liang J | 2022 | Int J Environ Res Public Health 19(12):7337 | 10.3390/ijerph19127337 | 35742582 | Systematische review en meta-analyse van RCT's | Algemene bevolking, incl. patiënten; 41 RCT's, 5.439 deelnemers |
| Lin H, Yu P, Yang M, Wu D, Wang Z, An J, Duan H, Deng N | 2022 | Front Public Health 10:721223 | 10.3389/fpubh.2022.721223 | 35664117 | Systematische review en meta-analyse | Thuiswonende patiënten met een chronische aandoening; 54 studies |
| Kompf J | 2020 | J Phys Act Health 17(3):349-359 | 10.1123/jpah.2018-0720 | 31923898 | Systematische review zonder meta-analyse | 24 studies (12 RCT's, 10 longitudinaal, 1 dwarsdoorsnede, 1 secundaire analyse) |
| Michie S, Abraham C, Whittington C, McAteer J, Gupta S | 2009 | Health Psychol 28(6):690-701 | 10.1037/a0016136 | 19916637 | Systematische review met meta-regressie | Volwassenen; 122 evaluaties, N = 44.747 |
| French DP, Olander EK, Chisholm A, Mc Sharry J | 2014 | Ann Behav Med 48(2):225-234 | 10.1007/s12160-014-9593-z | 24648017 | Systematische review met moderatoranalyses | Niet-klinische thuiswonende volwassenen van 60 jaar en ouder; 24 studies |
| Ma H, Wang A, Pei R, Piao M (bibliotheek: `gewoontevorming-en-beweeggedrag`) | 2023 | Int J Behav Nutr Phys Act 20(1):109 | 10.1186/s12966-023-01493-3 | 37700303 | Systematische review, meta-analyse en meta-regressie | 10 studies; populatie niet gespecificeerd in abstract |

evidenceSlugs: `gewoontevorming-en-beweeggedrag` (bestaat in `src/data/studies.ts`). De zeven andere bronnen staan in `aanvullendeBronnen`.

### 3. Elk getal en elke onderzoeksclaim naast het abstract

| NL-tekst | Letterlijk uit het abstract |
| --- | --- |
| Norcross: 159 mensen met voornemen, een half jaar gevolgd, 123 vergelijkbare mensen die later wilden beginnen | "New Year's resolvers (n = 159) and comparable nonresolvers interested in changing a problem later (n = 123) were followed for six months via telephone interviews" |
| Afvallen, beginnen met een trainingsprogramma en stoppen met roken waren de meest gekozen doelen | "(weight loss, exercise program, and smoking cessation being the most prevalent)" |
| Na zes maanden 46 procent zonder onderbreking gelukt, zonder voornemen 4 procent | "at six months, 46% of the resolvers were continuously successful compared to 4% of the nonresolvers" |
| Vertrouwen in eigen kunnen, weten hoe aan te pakken en er klaar voor zijn vóór 1 januari: meer kans van slagen | "Self-efficacy, skills to change, and readiness to change assessed before January 1 all predicted positive outcome for resolvers." |
| Telefonische interviews, zelfgerapporteerde uitkomsten | "via telephone interviews"; titel: "self-reported outcomes" |
| Groepen leken op elkaar in achtergrond en doelen | "The two groups did not differ in terms of demographic characteristics, problem histories, or behavioral goals" |
| Niet door loting ingedeeld | Volgt uit het ontwerp (voornemers versus niet-voornemers, zelf gekozen); het abstract noemt geen randomisatie |
| Oscarsson: 1.066 mensen uit het algemene publiek formuleerden zelf een voornemen | "Participants (N = 1066) from the general public"; "what resolutions people make when they are free to formulate them" |
| Populairste: lichamelijke gezondheid, afvallen, eetgewoontes | "The most popular resolutions regarded physical health, weight loss, and eating habits." |
| Na een jaar vond 55 procent van wie nog reageerde dat ze het hadden volgehouden | "At a one-year follow-up, 55% of responders considered themselves successful in sustaining their resolutions." |
| Benaderend doel vaker succesvol: 58,9 tegenover 47,1 procent | "Participants with approach-oriented goals were significantly more successful than those with avoidance-oriented goals (58.9% vs. 47.1%)." |
| Deelnemers kozen hun formulering zelf (dus verband) | "when they are free to formulate them"; de loting ging over ondersteuning, niet over formulering |
| Loting over controlegroep, groep met wat informatie en oefeningen over doelen stellen, groep met uitgebreide ondersteuning | "randomized into three groups: active control, some support, and extended support"; "administering information and exercises on effective goal setting" |
| Alleen de groep met wat ondersteuning deed het beter dan de andere twee | "The group that received some support was exclusively and significantly more successful compared to the other two." |
| Als-dan-plan: plannen wanneer en waar | Kompf: "This technique helps individuals plan when and where they will do a behavior." |
| Peng: 41 studies, 5.439 deelnemers, 35 in de meta-analyse | "In total, 41 trials with 5439 samples were included in this systematic review, and 35 trials were used in our meta-analysis." |
| Wie een plan maakte, bewoog meer dan de controlegroep | "PA was better promoted in the planned intervention group compared to the control group (SMD = 0.35, 95% CI = 0.25-0.44, I2 = 61.4%)" |
| Uitkomsten liepen uiteen tussen studies | "I2 = 61.4%" (heterogeniteit) |
| Beter bij mannen, patiënten, actieplanning, persoonlijk gesprek, later bekrachtigd | "planning strategies were more effective among patients, males, when adopting AP intervention, when using the face-to-face sessions delivery mode, and when reinforcements were conducted during the follow-up" |
| Lin: 54 studies bij thuiswonende mensen met een chronische aandoening | "A total of 54 studies were identified."; "among community-dwelling patients" |
| Klein effect op bewegen | "Significant small effect sizes of the intervention were found for PA [standard mean difference (SMD) 0.24 ...]" |
| Bij oudere deelnemers groter effect | "the intervention was more effective in improving PA for men (p < 0.001), older adults (p = 0.006)" |
| Kompf: systematische review van 24 studies, zonder meta-analyse | "22 papers yielded 24 studies"; publicatietype Systematic Review; geen gepoolde analyse in abstract |
| Vooral voor wie al echt van plan is en vertrouwen heeft | "Implementation intentions are an effective behavior change technique for individuals who have preexisting intentions and strong self-efficacy." |
| Ma: één onderdeel samen met beter resultaat: probleemoplossing | "Meta-regression revealed that problem solving has a significant positive association with effectiveness improvement (β = 0.36, 95% CI 0.17-0.55)" |
| Michie: 122 evaluaties, programma's voor meer bewegen en gezonder eten, 44.747 volwassenen | "Interventions ... to increase physical activity and healthy eating in adults"; "The 122 evaluations (N = 44,747)" |
| Zelfmonitoring verklaarde het grootste deel van de verschillen tussen studies | "The technique, 'self-monitoring,' explained the greatest amount of among-study heterogeneity (13%)." |
| Bijhouden plus minstens één andere techniek voor zelfsturing effectiever | "Interventions that combined self-monitoring with at least one other technique derived from control theory were significantly more effective than the other interventions (0.42 vs. 0.26)." ("theoretically derived combination of self-regulation techniques") |
| French: 24 studies, thuiswonend, 60 jaar en ouder, zonder medische aandoening | "non-clinical community-dwelling adults 60 years or over"; "A systematic search identified 24 eligible studies" |
| Gedragsdoelen, bijhouden, plannen voor terugval, terugkoppeling: samen met minder vertrouwen en minder bewegen | "Self-regulatory techniques such as setting behavioural goals, prompting self-monitoring of behaviour, planning for relapses, providing normative information and providing feedback on performance were associated with lower levels of both self-efficacy and physical activity." |
| Technieken die bij jongere volwassenen werken, mogelijk niet bij ouderen | "Many commonly used self-regulation intervention techniques that are effective for younger adults may not be effective for older adults." |

Als eigen interpretatie gemarkeerd in de tekst (geen onderzoeksclaim): de voorbeelden van benaderende en vermijdende doelen, "het herschrijven kost weinig", het als-dan-plan voor het vaakste obstakel als vorm van probleemoplossing, "houd het bijhouden eenvoudig", en de alinea "Wat ik ervan meeneem".

### 4. Bewust weggelaten claims

- Effectgroottes (SMD 0,35; 0,24; d 0,37/0,14; 0,42 vs 0,26; β 0,36) niet in de lopende tekst: voor de lezer weinig zeggend; ze staan hierboven. Peng noemt het effect zelf niet "klein" of "matig", dus het artikel kwalificeert het niet.
- Uit Peng: welke vergelijking "when adopting AP intervention" precies betreft (actieplanning versus copingplanning of combinatie) staat niet in het abstract; het artikel zegt alleen "bij actieplanning".
- Uit Norcross: dat succesvolle voornemers meer cognitief-gedragsmatige processen gebruikten; te technisch en vraagt uitleg die niet in het abstract staat.
- Uit Oscarsson: dat goede voornemens "lasting effects" kunnen hebben; berust op zelfrapportage bij responders. Land en leeftijd van de deelnemers staan niet in het abstract en worden niet genoemd.
- French: "providing normative information" weggelaten uit het rijtje om het leesbaar te houden.
- Het "fresh start"-effect en de "21 dagen"/"66 dagen"-claims over gewoontevorming: niet onderbouwd met een gelezen PubMed-abstract.
- Geen claim dat sportscholen in januari vol en in februari leeg zijn, of hoeveel procent van de voornemens mislukt (geen primaire bron gelezen).
- Bélanger-Gravel 2013 (meta-analyse) en de RCT PMID 23005579: niet gebruikt (zie punt 1).

### 5. Aandachtspunten voor Roberto (⚠️)

- ⚠️ Persoonlijke noot: de inleiding is algemeen gehouden (agenda, werk, ouderavond). Een eigen ervaring met een voornemen, of hoe u zelf in januari begint, zou sterker zijn; er is niets verzonnen.
- ⚠️ "Wat ik ervan meeneem" is in de ik-vorm geschreven als vertaling naar de praktijk, niet als beschrijving van hoe REZA coacht. Past dat bij uw aanpak (één als-dan-plan, streep in de agenda, maandelijks terugkijken)? Zo niet, aanpassen of vervangen door uw eigen werkwijze.
- ⚠️ French 2014 (60+) staat op gespannen voet met de rest: zelfregulatietechnieken gingen bij ouderen samen met minder bewegen. Het artikel benoemt dat open en lost het niet op. Beslis of u deze nuance zo wilt laten staan; weglaten zou het beeld te positief maken.
- ⚠️ Spanning met Ma 2023: probleemoplossing gunstig, "planning for relapses" bij French ongunstig. In de tekst benoemd als "de onderzoeken wijzen niet allemaal dezelfde kant op".
- ⚠️ Het begrip "probleemoplossing" wordt niet gedefinieerd (het abstract doet dat ook niet); de koppeling aan een als-dan-plan voor obstakels is als eigen vertaling gemarkeerd.
- ⚠️ Norcross (2002) en Oscarsson (2020) zijn losse studies met zelfrapportage, geen systematische reviews; zo genoemd in de tekst.
- ⚠️ De zin over het Performance Profile ("ongeveer vier minuten ... welke factor uw vooruitgang het meest begrenst") is overgenomen uit de novembereditie; controleer of dat nog klopt.
- ⚠️ Voorstel voor de review-velden bij publicatie: beperkingen NL "De studies naar goede voornemens berusten op zelfrapportage; de studies naar plannen en bijhouden gaan over volwassenen, patiënten met een chronische aandoening en mensen boven de 60, niet specifiek over 40 tot 70 jaar. Bij 60-plussers gingen zelfregulatietechnieken samen met minder bewegen. Het artikel schrijft geen persoonlijk plan of trainingsvolume voor." Medische disclaimer: de volledige tekst van de novembereditie, met "voordat u met krachttraining begint of uw training flink uitbreidt".
- ⚠️ Bij publicatie: categorie "Gedrag & Gewoontes" bestaat al; `gerelateerdeSlugs` en alle interne links verwijzen naar gepubliceerde artikelen (`gewoontes-vormen-voor-consistentie`, `minimale-effectieve-dosis-krachttraining`, `spierverlies-begint-rond-dertig-feestdagen`) en het bestaande record `gewoontevorming-en-beweeggedrag`.

---

# Verslag: `trainingsschema-van-chatgpt-wat-onderzoek-zegt`

## Verslag concept januari 2027: "Een trainingsschema van ChatGPT: wat zegt het onderzoek?"

Slug: `trainingsschema-van-chatgpt-wat-onderzoek-zegt` · status `draft` · geplandVoor `2027-01-05` · categorie Training
Abstracts opgehaald en gelezen: 14-12-2026, via PubMed E-utilities (efetch, XML). Alleen abstracts, geen volledige tekst.
Woorden NL (lopende tekst, zonder link-URL's): ongeveer 1.280. 7 tussenkoppen, 31 alinea-paren.

### 1. Onderwerpkeuze en verschil met bestaande blogs

Onderwerp door de opdracht gegeven. In januari vragen veel mensen een trainingsschema aan een AI-chatbot; twee systematische reviews
uit december 2026 beantwoorden precies de vraag hoe goed en hoe veilig zulke schema's zijn. Geen bestaand artikel gaat over AI of
over het beoordelen van een schema. De bestaande blogs gaan over één trainingsvariabele (falen, belasting, minimale dosis) of over
voeding, slaap, gewoontes en spierverlies; dit artikel gebruikt twee daarvan als verwijzing bij de controlevragen (dosis en belasting)
en herhaalt hun inhoud niet. Toon: de beperkingen van het bewijs staan er even nadrukkelijk in als de tekortkomingen van AI, en
het artikel benoemt zelf dat de conclusie "AI vervangt geen vakmens" een trainingsbedrijf goed uitkomt.

### 2. Geverifieerde bronnen

| Auteurs | Jaar | Tijdschrift | DOI | PMID | Soort | Populatie |
| --- | --- | --- | --- | --- | --- | --- |
| Wu J, Yu X, Ho IMK, Poon ET, Yang X, Liu H | 2026 (dec) | J Sports Sci Med 25(4):1078-1108 | 10.52082/jssm.2026.1078 | 43129713 | Systematische review (PRISMA 2020, PROSPERO CRD420261306360), narratieve synthese, geen meta-analyse, zekerheid niet formeel beoordeeld | 52 rapporten over door algemene LLM's gemaakte trainingsvoorschriften en -schema's; 47 inhoudsbeoordeling, 6 met deelnemers. Leeftijd niet in abstract |
| Macías-Toronjo I, Fagundo-Rivera J, Allande-Cussó R, El-Khoury-Moreno L, Torrejón-Martínez J, Garrido-Bueno M, Goniewicz K, Gomez-Salgado J | 2026 (dec) | J Med Internet Res 28:e107244 | 10.2196/107244 | 43137929 | Systematische review (PRISMA 2020, PROSPERO CRD420261305989), JBI-risico op bias, zekerheid zeer laag | 11 studies, LLM-oefentherapie voor klinische populaties (musculoskeletaal, neurologisch, respiratoir, oncologisch, metabool); vooral GPT-4. Leeftijd niet in abstract |
| Currier BS, D'Souza AC, Singh MAF, et al. (ACSM) | 2026 | Med Sci Sports Exerc 58(4):851-872 | 10.1249/MSS.0000000000003897 | 41843416 | Position stand, overview of reviews (137 systematische reviews) | Gezonde volwassenen ≥18 jaar. Bestaand bibliotheekrecord `acsm-position-stand-krachttraining` (evidenceSlug) |

Wu en Macías-Toronjo staan niet in de bibliotheek en zijn als `aanvullendeBronnen` opgenomen. Let op: het PubMed-XML van Wu bevat in de
referentielijst ook andere DOI's; de DOI van het artikel zelf (ELocationID) is 10.52082/jssm.2026.1078.

### 3. Elk getal en elke onderzoeksclaim naast het abstract

| # | Claim in de NL-tekst | Letterlijke zin uit het abstract |
| --- | --- | --- |
| 1 | Twee systematische reviews, december 2026 | Wu: PubDate 2026 Dec, PublicationType "Systematic Review". Macías-Toronjo: PubDate 2026 Dec, titel "...: Systematic Review." |
| 2 | Wu zocht onderzoek van januari 2022 tot en met oktober 2026 | "searched ... for reports published from January 1, 2022, through October 5, 2026 (September 30 for EBSCOhost)" |
| 3 | trainingsvoorschriften of -schema's van algemene AI-taalmodellen | "exercise prescriptions and training plans generated by general-purpose large language models (LLMs)" |
| 4 | 9.828 publicaties, 52 voldeden: 12 schema's, 40 voorschriften | "Of 9,828 records identified, 52 reports were included: 12 on training plans and 40 on exercise prescriptions." |
| 5 | In 47 werd de tekst beoordeeld; slechts zes keken naar mensen die het advies uitvoerden | "Forty-seven reports evaluated generated content, and six examined participant-level implementation, with one contributing to both." |
| 6 | Macías-Toronjo: oefentherapie, revalidatie en fysiotherapie, mensen met een aandoening | "LLMs are increasingly used to generate therapeutic exercise recommendations in rehabilitation and physiotherapy." / "for any clinical population" |
| 7 | Elf studies; spieren en gewrichten, neurologisch, long, kanker, stofwisseling; vooral GPT-4 | "Eleven studies were included, most of which evaluated GPT-based models, particularly GPT-4, across musculoskeletal, neurological, respiratory, oncological, and metabolic conditions." |
| 8 | "de modelfamilie achter ChatGPT" | Niet uit het abstract; algemene kennis. ⚠️ zie punt 5.3 |
| 9 | Geen aparte uitkomsten voor 40 tot 70 jaar | Beide abstracts noemen geen leeftijdsgroepen (gecontroleerd op afwezigheid). |
| 10 | Herkenbare opbouw, deskundigen soms gunstig oordeel | Wu: "Models produced recognizable program structures and sometimes received favorable expert ratings" |
| 11 | AI kan helpen bij het opstellen van oefenadvies | Macías-Toronjo: "LLMs may support the generation of therapeutic exercise recommendations" |
| 12 | Uitgebreidere vraag gaf bij sommige taken beter oordeel, niet consequent | Wu: "More detailed prompts improved selected ratings in some tasks, but benefits were inconsistent." |
| 13 | Zwakke plekken: dosis, opbouw, afstemmen op persoon, veiligheid | Wu: "recurring limitations involved exercise dose, progression, individualization, and safety-related guidance." |
| 14 | Juistheid wisselde; medische informatie ontbrak vaak; weinig persoonlijk; niet consequent overeen met deskundigen of richtlijnen | Macías-Toronjo: "LLMs showed variable accuracy, with frequent omissions of relevant clinical information, limited personalization, and inconsistent agreement with expert recommendations or guidelines." |
| 15 | Ontbrekende contra-indicaties, te weinig aandacht voor andere aandoeningen, weinig aanpassing aan reactie | "Reported concerns included missing contraindications, insufficient consideration of comorbidities, and limited adaptation to individual patient responses." |
| 16 | Leesbaarheid boven aanbevolen niveau; kan begrip en veilige uitvoering hinderen | "Readability analyses indicated that AI-generated responses often exceeded recommended health literacy levels, potentially affecting patient comprehension and the safe implementation of recommendations." |
| 17 | Zekerheid zeer laag, voor juistheid en veiligheid | "Overall certainty of the evidence was rated as very low for both accuracy and safety conclusions" |
| 18 | Veiligheid in 5 van 11 studies formeel onderzocht, uiteenlopende, meestal niet gevalideerde instrumenten | "Safety was formally assessed in only 5 of the 11 studies, using heterogeneous and largely nonvalidated instruments." |
| 19 | Wu: zekerheid niet formeel beoordeeld; te verschillend voor meta-analyse | "Heterogeneity in methods and outcomes precluded meta-analysis, and evidence certainty was not formally assessed." |
| 20 | Zes studies klein en kort, o.a. ontbrekende gegevens en onduidelijke groepsindeling | "The six implementation studies reported mixed, context-specific findings limited by small samples, short follow-up, unclear allocation procedures, missing data, or uncontrolled confounding." |
| 21 | Geen consistent voordeel in vergelijking; niet aangetoond dat AI-schema zonder toezicht veilig is of langer werkt | "These studies did not establish consistent comparative benefits, sustained effectiveness, or the safety of autonomous exercise prescription." |
| 22 | Studies vermeldden vaak niet instellingen, moment van de vraag, herhaald stellen | Wu: "Reporting gaps involved model settings, query timing, repeated generation, and rater reliability." ("Veel studies" is een parafrase van "reporting gaps"; het abstract geeft geen aantal.) |
| 23 | "Modellen worden steeds vernieuwd; wat u vandaag krijgt is niet per se wat is beoordeeld" | Geen bron; in de tekst expliciet gemarkeerd als "onze redenering, geen uitkomst van de reviews". |
| 24 | AI kan vakmensen nu niet vervangen; AI-schema is concept dat een deskundige moet nakijken | Wu: "Current evidence supports further evaluation of LLM-generated drafts with professional review and supervision but does not support replacing qualified coaches, exercise professionals, or healthcare professionals." Macías-Toronjo: "cannot currently replace health care professionals" / "AI-generated programs therefore require expert supervision" |
| 25 | ACSM adviseert gezonde volwassenen progressieve krachttraining | Currier 2026: "Healthy adults should perform progressive RT, with variable prescription consistent with our findings" |
| 26 | Meeste studies beoordeelden tekst op papier | Wu: 47 van 52 inhoudsbeoordeling; Macías-Toronjo: "exclusively observational study designs", "small, single-occasion samples". |
| 27 | Of AI-hulp naast begeleiding iets toevoegt moet nog met vergelijkend onderzoek blijken | Wu: "Future studies should evaluate whether LLM assistance adds measurable value to professional care using adequately powered comparative designs" |

#### Herkomst van de zes controlevragen

| Controlevraag | Volgt uit |
| --- | --- |
| 1. Gaat het over u? | Wu "individualization"; Macías-Toronjo "limited personalization"; Wu "More detailed prompts improved selected ratings in some tasks, but benefits were inconsistent" |
| 2. Staat er hoeveel? | Wu "exercise dose" |
| 3. Hoe gaat het verder? | Wu "progression"; ACSM "Healthy adults should perform progressive RT" |
| 4. Wat als het niet gaat? | Wu "safety-related guidance"; Macías-Toronjo "missing contraindications, insufficient consideration of comorbidities, and limited adaptation to individual patient responses" |
| 5. Begrijpt u alles? | Macías-Toronjo readability: "often exceeded recommended health literacy levels" |
| 6. Klopt het met een betrouwbare bron? | Macías-Toronjo "inconsistent agreement with expert recommendations or guidelines" |

De concrete invulling per vraag (sets, herhalingen, week vier of acht, pijn of duizeligheid) is redactionele uitwerking, geen bevinding.

### 4. Bewust weggelaten

- Percentages of scores per model (ChatGPT versus andere modellen): staan niet in de abstracts.
- Welke modellen het best scoorden, en of nieuwere modellen beter zijn: niet in de abstracts.
- Uitkomsten van de zes implementatiestudies (bijv. kracht- of fitheidswinst): het abstract noemt alleen "mixed, context-specific findings".
- Concrete veiligheidsincidenten of letsel door AI-schema's: niet in de abstracts; ook niet gesuggereerd.
- "Rater reliability" als rapportagegat: weggelaten om de alinea leesbaar te houden.
- Specifieke ACSM-getallen (≥80% 1RM, ≥10 sets per week, ≥2 sessies per week): wel in het abstract, maar niet nodig voor de controlevraag en zou een voorschrift suggereren.
- Een advies welke chatbot of welke vraag ("prompt") te gebruiken: niet onderbouwd.
- Elke uitspraak dat een coach betere resultaten geeft dan AI: niet aangetoond in de abstracts; het artikel zegt dat expliciet.

### 5. ⚠️-punten voor Roberto

1. ⚠️ Persoonlijke noot (suggestie, niets verzonnen): heeft u zelf een schema aan ChatGPT gevraagd en wat viel op? Of komen cliënten met AI-schema's bij u? Eén echte observatie na de inleiding zou het artikel sterker maken. Alleen invullen als het werkelijk zo is gegaan.
2. ⚠️ De tweede review gaat over patiënten in revalidatie en fysiotherapie, niet over gezonde 40- tot 70-jarigen. Dat staat in de tekst; beoordeel of de veiligheidsalinea's daardoor niet te zwaar leunen op een andere populatie.
3. ⚠️ "GPT-4, de modelfamilie achter ChatGPT" is algemene kennis, geen abstractclaim. Schrappen als u alleen abstractclaims wilt.
4. ⚠️ De zin "Dat is ook een conclusie die een trainingsbedrijf als het onze goed uitkomt" is bewust opgenomen voor eerlijkheid. Past die bij uw stem?
5. ⚠️ Alleen abstracts gelezen. Wu staat in PMC (PMC13826523) en Macías-Toronjo ook (PMC13837437); de volledige tekst is niet gelezen. Overweeg vóór publicatie de resultatentabellen te lezen.
6. ⚠️ Beide reviews hebben een zoekdatum in 2026 en zijn in december 2026 gepubliceerd; controleer bij publicatie op 5 januari of er errata of commentaren zijn.
7. ⚠️ seoTitle NL is 76 tekens (langer dan de november-titel); eventueel inkorten als zoekmachines afkappen.
8. ⚠️ Controlevraag 4 noemt "pijn of duizeligheid" als voorbeeld om te stoppen; dat is redactioneel, geen bronclaim. Controleer of dit medisch de juiste voorbeelden zijn.

---

