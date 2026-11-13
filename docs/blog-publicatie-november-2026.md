# Maandblog november 2026: publicatieverslag

Datum: 1 november 2026 (maandeditie "november 2026", workflow Maandblog)
Uitvoering: Claude (Opus 5.5), volgens `scripts/blog/opdracht.md`
Reviewer (publicatiepoort): Roberto Djaló. Eindredactie-akkoord op het concept op 12-10-2026. De tekst is op 01-11-2026 na
broncontrole op twee plaatsen aangepast (zie hieronder); **de merge van de PR is het akkoord op de gewijzigde tekst.**

## Artikel

| Taal | Titel | URL na merge |
| --- | --- | --- |
| NL | Moet u zwaar tillen om spier op te bouwen? | https://rezahealthandperformance.nl/nl/blog/zwaar-of-licht-krachttraining-spiergroei |
| EN | Do you have to lift heavy to build muscle? | https://rezahealthandperformance.nl/en/blog/zwaar-of-licht-krachttraining-spiergroei |

Categorie: Training. OG-beeld: het bestaande `/og/reza-og-nl.png`.

Primaire CTA (alleen NL, inline in de slotalinea én in de profielkaart via `profielCtaUrl`):
https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_zwaar_of_licht

Interne links: `/nl|en/blog/trainen-tot-falen-of-niet`, `/nl|en/blog/minimale-effectieve-dosis-krachttraining`,
`/nl|en/onderzoeken/lage-versus-hoge-belasting-kracht-hypertrofie-2017`, `/nl|en/onderzoeken/repetitietempo-en-spiergroei-2026`,
`/nl/begeleiding` (NL) en `/en/begeleiding` (EN).

## Onderwerpkeuze

Er is geen nieuw onderwerp gekozen. In `src/data/blog.ts` stond al een novembereditie klaar ("zwaar of licht tillen", status
`review`, akkoord eindredactie 12-10-2026, gepland voor 2 november 2026). Een tweede novemberartikel naast dat concept had
dezelfde dubbele editie opgeleverd als in oktober (⚠️-punt 2 van het creatineverslag). Het onderwerp past bij de opdracht:
mensen van 40 tot 70 met gewrichtsklachten vragen vaak of lichte gewichten genoeg zijn. Het is te beantwoorden met vier
systematische reviews en één overzichtsartikel die al in de bibliotheek staan, en eerder artikelen raakten het niet aan.

Overwogen alternatieven (afgevallen omdat het klaargezette concept voorrang heeft):

1. Valpreventie en krachttraining (Cochrane-update 2026 in de bibliotheek). Valt nog steeds af: de populatie is vooral 65-plus
   met valrisico en het onderwerp ligt dicht tegen medisch advies aan.
2. Rustpauzes tussen sets (Singer et al. 2024, bayesiaanse meta-analyse in de bibliotheek). Bruikbaar voor een latere editie,
   maar het record heeft geen PMID en de bron is minder relevant voor de doelgroep dan de keuze voor het gewicht.

## Geverifieerde bronnen

Alle vijf staan in de evidence library (`evidenceSlugs`). Bibliografische gegevens zijn op 01-11-2026 vergeleken met PubMed
(E-utilities esummary en efetch); ze komen overeen met de records. Elke feitelijke claim is in het abstract teruggezocht.

| Bron | DOI | PMID | PubMed-type | Populatie | Gebruikt in het artikel |
| --- | --- | --- | --- | --- | --- |
| Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW. J Strength Cond Res. 2017;31(12):3508-3523 | 10.1519/JSC.0000000000002200 | 28834797 | Systematic Review, Meta-Analysis | "no known medical conditions or injuries impairing training capacity"; leeftijd niet in abstract | 21 studies; alle sets tot spierfalen; minimaal 6 weken; spiergroei gelijk; 1RM-kracht beter met zware belasting |
| Carvalho L, et al. Appl Physiol Nutr Metab. 2022;47(4):357-368 | 10.1139/apnm-2021-0515 | 35015560 | Systematic Review, Meta-Analysis | niet in abstract | volume gelijk ("matched volume loads"); spiergroei gelijk ongeacht belasting; zwaarste belasting grootste krachtwinst |
| Schoenfeld BJ, Grgic J, Van Every DW, Plotkin DL. Sports (Basel). 2021;9(2):32 | 10.3390/sports9020032 | 33671664 | Review | niet van toepassing | oud schema (zwaar voor kracht, gemiddeld voor spiergroei, licht voor uithoudingsvermogen); onderzoek ondersteunt niet alle aannames; aanpassing over een breed bereik aan belastingen |
| Enes A, et al. J Strength Cond Res. 2025;39(12):1331-1339 | 10.1519/JSC.0000000000005302 | 42709703 | Systematic Review, Meta-Analysis | "healthy adults" | 14 studies; ≈ 3,5 s tegen ≈ 1 s per herhaling; overige variabelen gelijk; verschil triviaal, licht in het voordeel van sneller |
| Grgic J, Schoenfeld BJ, Orazem J, Sabol F. J Sport Health Sci. 2022;11(2):202-211 | 10.1016/j.jshs.2021.01.007 | 33497853 | Systematic Review, Meta-Analysis | niet in abstract | spierfalen niet nodig voor kracht of spiergroei (via het bestaande artikel) |

Effectgroottes (onder meer 0,09 [95% CrI −0,04 tot 0,22] bij Enes) staan bewust niet in de lopende tekst; ze staan in de
bibliotheekrecords waarnaar het artikel linkt.

## Correcties na broncontrole (01-11-2026)

- **Schoenfeld 2021.** Het concept schreef dat "de bekende 'hypertrofiezone' van 8 tot 12 herhalingen niet uniek optimaal is",
  dat spiergroei te behalen is "zolang de inspanning voldoende is" en dat "voor maximale kracht zware belasting beter blijft".
  Niets daarvan staat in het abstract: geen 8 tot 12, geen inspanning of falen, en het abstract noemt "heavy load training
  optimizes increases maximal strength" juist als onderdeel van het schema dat de auteurs ter discussie stellen. De alinea is
  herschreven naar wat het abstract wel zegt. Het getal 8 tot 12 komt alleen uit ons eigen bibliotheekrecord
  (`practice`-veld); een test weert het nu uit het artikel.
- **Enes 2025.** "Het verschil was triviaal" aangevuld: het abstract zegt dat de verschillen "trivially favored faster over
  slower tempos". Populatie "gezonde volwassenen" toegevoegd.
- **Carvalho 2022.** "Totale trainingsvolume" werd "trainingsvolume" (abstract: "matched volume loads"); de krachtzin volgt
  nu het abstract ("the highest loads induce superior dynamic strength gains").
- "De bibliotheekrecords noemen geen aparte uitkomsten voor 40 tot 70" werd "de samenvattingen van deze studies", omdat dat
  is wat gecontroleerd is (ook in `beperkingen`).

## Bewust weggelaten claims

- De "hypertrofiezone" van 8 tot 12 herhalingen (zie hierboven).
- Dat de deelnemers in Schoenfeld 2017 grotendeels ongetraind waren: staat in het bibliotheekrecord, niet in het abstract.
- De precieze grens tussen licht en zwaar (≤ 60% en > 60% van 1RM in Schoenfeld 2017): klopt met het abstract, maar is voor
  de lezer zonder uitleg van 1RM niet bruikbaar en niet nodig voor de kern.
- Leeftijden van de deelnemers: staan in geen van de abstracts. Het artikel zegt dat er geen aparte uitkomsten voor 40 tot 70
  zijn.
- Veiligheid van zware of lichte gewichten en blessurerisico: geen van de bronnen onderbouwt dat; het artikel zegt dat
  expliciet ("staat nergens").
- Een persoonlijk aantal herhalingen, gewicht of tempo.

## Stem en controles

Kort, u-vorm, lopende tekst met zes tussenkoppen; geen gedachtestreepjes (test in NL en EN), geen verboden opvulwoorden,
het slot herhaalt de inleiding niet. Engelse versie natuurlijk Engels; de Engelse slotalinea heeft geen profiellink. Medische
disclaimer in de opbouw van de oktobereditie, toegespitst op gewrichts- en rugklachten, hart- en vaatziekte, bloeddruk en
medicatie.

## Technische wijzigingen

- `src/data/blog.ts`: `zwaar-of-licht-krachttraining-spiergroei` van `review` naar `published`; `gereviewdOp`,
  `gepubliceerdOp` en `laatstBijgewerktOp` op 2026-11-02; `evidenceGeverifieerd` en `vertalingenGeverifieerd` op `true`;
  `geplandVoor` vervalt (bestaat niet op een gepubliceerd record); tekstcorrecties hierboven.
- `src/data/__tests__/blog-publication-gate.test.ts`: aantallen 6 naar 7 gepubliceerd, geen record meer in review,
  `generateStaticParams` 7; de vier tests van het klaargezette concept vervangen door vier publicatietests (publicatie en
  evidence met DOI/PMID; absolute titel en sitemap NL/EN; profielcampagne alleen NL en interne links naar bestaande
  artikelen, onderzoeken en pagina's; tussenkoppen, stijlregels en geen "8 tot 12"). Het opmaaktest-filter sluit ook dit
  artikel uit.
- Testinventaris: het totaal blijft 305 (vier tests vervangen door vier). `scripts/verify-test-inventory.mjs` hoeft niet te
  veranderen; dat voorkomt het probleem uit oktober dat de workflow `scripts/` niet meecommit.

## Tests

| Controle | Uitkomst |
| --- | --- |
| `npx tsc --noEmit` | groen |
| `npm run lint` | groen |
| `vitest run` | 37 bestanden / 305 tests groen (gelijk aan `EXPECTED_TEST_COUNT`) |
| `node scripts/verify-test-inventory.mjs` | niet los gedraaid (in deze sessie geblokkeerd door de sandbox); het testaantal is ongewijzigd, CI draait het via `npm test` |

Productiebuild en preview zijn niet gedraaid; dat gebeurt op de PR (Vercel).

## ⚠️ Punten voor Roberto

1. **Lees de alinea over Schoenfeld 2021 en de tempozin opnieuw.** Uw akkoord van 12-10 ging over de oude tekst. De
   reviewdatum staat nu op 2026-11-02, omdat de poort een datum vraagt en uw merge het akkoord op de nieuwe tekst is. Wilt u
   12-10 als reviewdatum houden, zet `gereviewdOp` dan terug; de poort accepteert dat ook.
2. **Publicatiedatum 2 november.** Overgenomen uit uw planning. Merget u op een andere dag, pas dan `gepubliceerdOp`,
   `laatstBijgewerktOp` (en zo nodig `gereviewdOp`) aan en de verwachte datum in de test.
3. **Evidence- en vertaalcontrole afgevinkt door de sessie.** Op basis van de vergelijking met de PubMed-abstracts en een
   lezing van NL tegen EN. Controleer dat u daarmee instemt.
4. **Bibliotheekrecord Schoenfeld 2021** (`belastingsadvies-herhalingscontinuum-herbeoordeling`): het `practice`-veld noemt
   een "hypertrofiezone van 8-12 herhalingen" en "zolang de inspanning voldoende is"; dat staat niet in het abstract.
   Niet aangepast in deze PR (buiten de blog); eventueel meenemen in een actualiteitsronde.
5. **Leeftijd.** Geen van de abstracts noemt leeftijden of uitkomsten voor 40 tot 70; dat staat in de tekst en in
   `beperkingen`.
