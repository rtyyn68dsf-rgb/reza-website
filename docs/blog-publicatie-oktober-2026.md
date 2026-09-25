# Oktoberblogs 2026: publicatieverslag

Publicatiedatum: 25 september 2026 (redactionele editie oktober 2026)
Uitvoering: Claude, in opdracht van Roberto Djaló
Reviewer (publicatiepoort): Roberto Djaló, akkoord gegeven in de sessie van 25-09-2026 na lezen van beide previews

Dit verslag staat in beide repositories (REZA-Legal en reza-website), zodat elke kant de volledige context heeft.

## Gepubliceerde artikelen

| Merk | Titel | Productie-URL |
| --- | --- | --- |
| REZA Legal | Cyberbeveiligingswet: wat moet er nu in uw leverancierscontracten? | https://rezalegal.nl/blog/cyberbeveiligingswet-leverancierscontracten |
| REZA Health & Performance (NL) | Hoe weinig krachttraining is genoeg om vooruit te gaan? | https://rezahealthandperformance.nl/nl/blog/minimale-effectieve-dosis-krachttraining |
| REZA Health & Performance (EN) | How little strength training is enough to make progress? | https://rezahealthandperformance.nl/en/blog/minimale-effectieve-dosis-krachttraining |

Primaire CTA's:

- Legal: https://scan.rezalegal.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_cbw_contracten (inline in de slotalinea én in het artikel-CTA-blok)
- Health: https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_minimale_dosis (inline in de slotalinea én in de profielkaart; alleen NL, het profiel heeft geen Engelse versie)

## Leidende projecten (vastgesteld 25-09-2026)

| Merk | GitHub | Vercel-project | Domein |
| --- | --- | --- | --- |
| Legal | rtyyn68dsf-rgb/REZA-Legal, `main` | `reza-legal` (prj_b3AvMiZNPSr5ODLuqioxeOSRTmHK) | rezalegal.nl |
| Health | rtyyn68dsf-rgb/reza-website, `main` | `reza-website` (prj_IvwXBJMPcbrnsjMpcPsTYywEmBpx) | rezahealthandperformance.nl |

Het dubbele project `reza-health-website` bouwt nog mee op PR's maar is niet als publicatiebron gebruikt. Gewerkt in schone worktrees (`~/Developer/reza/worktrees/claude-oktoberblog-legal` en `-health`) vanaf `origin/main`; lokale checkouts met werk van andere agents zijn niet aangeraakt.

## Commits en deployments

| Merk | PR | Commits | Merge-SHA op main | Preview-deployments | Productie-deployment |
| --- | --- | --- | --- | --- | --- |
| Legal | #48 | eb4de10, bee0b17 | 4b0ce06fcba2319e7a4015113450f41c12a8c813 | dpl_Ay6G8aFTgrUiA5BfUESJoBP4pC2v, dpl_EYYBkvpcJvdoJo3ko4HtiqtcAiaB | dpl_6rduGozpUwRG58yCFHsfknQUS4iW |
| Health | #43 (squash) | fb213ba, ca5fde5 | 7c98b99c9fd02f36c1e5575a3760a24131319903 | dpl_FC8GDBxHaGcdo2XzEbKYP5V9ioV1, dpl_54WgXMiU7PsJsv44NAmGsioxN9v1 | dpl_HpBdNvTqXUDSbUgZm3EPUCuN8A5Z |

## Redactionele wijzigingen ten opzichte van de concepten

Legal:

- Correctie: ketenbeveiliging staat in artikel 21, derde lid, onder d Cbw. Het concept (en de NCSC-zorgplichtpagina) noemt "lid 2 sub d"; Staatsblad 2026, 187 en het NCSC-nieuwsbericht van 8 juli 2025 bevestigen lid 3.
- Toegevoegd: artikel 21 lid 4 (kwetsbaarheden en praktijken van rechtstreekse leveranciers), art. 24 (bestuur), de meldtermijnen van art. 26, 27 en 29, en dat die termijnen voor de klant gelden en niet voor de leverancier.
- Toegevoegd: leveranciers die zelf onder de wet kunnen vallen (cloud, beheerde (beveiligings)diensten, afhankelijk van omvang).
- Toegevoegd: het cijfer "ruim 8.000 organisaties in 18 sectoren", nu met herleidbare bron (Rijksoverheid 7 juli 2026).
- Verwijderd/verzacht: claims die niet te onderbouwen waren (onder meer dat onbeperkte audits zelden worden gebruikt).
- Opsommingen omgezet naar lopende tekst; "Van verplichting naar werkbare samenwerking" (herhaling van de inleiding) geschrapt.

Health:

- Correctie: het concept stelde dat voor maximale spiergroei meer volume passend kan zijn. In Radaelli et al. (2025) gaf juist het lage volume de grootste winst in spiergroei en vetvrije massa; een gemiddeld of hoog volume was effectiever voor beenkracht.
- Toegevoegd: dat alle drie de bronnen over 60- en 65-plussers gaan, terwijl de doelgroep 40 tot 70 jaar is.
- Toegevoegd: Borde et al. (2015) inhoudelijk verwerkt (twee trainingen per week, twee tot drie sets, met de lage studiekwaliteit als kanttekening). In het concept stond deze bron alleen in de lijst.
- Fisher et al. (2017) correct getypeerd als kort overzichtsartikel.
- Expliciet onderscheid tussen algemene uitleg en persoonlijke coaching; volledige medische disclaimer.

## Stem en schrijfstijl

Er zijn in de repositories, de Notion-spiegel en het Obsidian-archief geen vijf aantoonbaar door Roberto zelf geschreven teksten per merk gevonden. De septemberblogs en de sitecopy dragen duidelijke AI-kenmerken. Als leidraad zijn gebruikt: Roberto's eigen geschreven voorkeuren en citaten (kort, direct, concreet, geen algemeenheden, geen gedachtestreepjes) en de fallbackregels uit de opdracht. Verwijderd: opsommingen waar lopende tekst beter leest, symmetrische driedelingen, een slot dat de inleiding herhaalt, opgeblazen woorden en decoratieve streepjes. Beide artikelen hebben een test die gedachtestreepjes en de verboden opvulwoorden weert.

## Geverifieerde bronnen

Legal:

- Cyberbeveiligingswet, Staatsblad 2026, 187: https://zoek.officielebekendmakingen.nl/stb-2026-187.html (art. 21, 24, 25 tot en met 30, hoofdstuk 10; definities cloud en beheerde diensten)
- Geldende tekst vanaf 15-08-2026: https://wetten.overheid.nl/BWBR0052872/2026-08-15
- Rijksoverheid, 7 juli 2026: https://www.rijksoverheid.nl/actueel/nieuws/2026/07/07/cyberbeveiligingswet-en-wet-weerbaarheid-kritieke-entiteiten-vanaf-15-augustus-2026-van-kracht
- NCSC, De Cyberbeveiligingswet en toeleveranciers: https://www.ncsc.nl/cyberbeveiligingswet-nis2/de-cyberbeveiligingswet-en-toeleveranciers
- NCSC, nieuws 8 juli 2025 (toeleveranciers geen eigen verplichtingen, niet onder toezicht): https://www.ncsc.nl/nieuws/de-cyberbeveiligingswet-kan-ook-gevolgen-hebben-voor-toeleveranciers
- NCSC, Zorgplicht: https://www.ncsc.nl/cyberbeveiligingswet-nis2/zorgplicht
- Richtlijn (EU) 2022/2555, art. 21 en 23: https://eur-lex.europa.eu/eli/dir/2022/2555/oj. De EUR-Lex-tekst was niet machinaal leesbaar; de koppeling is gecontroleerd via de omzettingsbepalingen in de Cbw, die zelf naar de richtlijn verwijzen.

Health (alle drie gecontroleerd op PubMed-abstract):

- Radaelli R, et al. Sports Med. 2025;55(1):167-192. DOI 10.1007/s40279-024-02123-z, PMID 39405023
- Borde R, Hortobágyi T, Granacher U. Sports Med. 2015;45(12):1693-1720. DOI 10.1007/s40279-015-0385-9, PMID 26420238
- Fisher JP, et al. Exp Gerontol. 2017;99:80-86. DOI 10.1016/j.exger.2017.09.012, PMID 28962853

## Technische wijzigingen

Legal:

- `src/data/blog.ts`: nieuw artikel; editie "oktober 2026"; `www.ncsc.nl` en `www.rijksoverheid.nl` toegestaan als officiële bron in de publicatiepoort; optioneel veld `realityScanUrl` (alleen `https://scan.rezalegal.nl/?…`).
- `src/components/patterns/ArticleInline.tsx`: inline links in alinea's (alleen interne paden en https).
- `src/app/blog/[slug]/page.tsx`: inline links, campagnelink in het CTA-blok, `title.absolute` (het merk stond dubbel in de `<title>` van alle blogartikelen), `hyphens-auto` op de h1.
- `src/components/patterns/RealityScanCta.tsx`: optionele `href`.
- `src/components/patterns/BlogList.tsx`: maandvolgorde met oktober.
- `scripts/generate-blog-images.mjs`: OG-beeld voor het artikel (bestaand merkscript) en `ONLY=<slug>`.
- Tests: `blog.test.ts`, `content-boundaries.test.ts`, `blog/[slug]/page.test.ts`.

Health:

- `src/data/blog.ts`: nieuw tweetalig artikel; optionele velden `aanvullendeBronnen` (DOI en PMID verplicht) en `profielCtaUrl` (alleen profiel-domein), beide gevalideerd in de publicatiepoort.
- `src/components/blog/ArticleText.tsx`: tussenkoppen ("## ") en inline links.
- `src/app/[locale]/blog/[slug]/page.tsx`: nieuwe tekstweergave, aanvullende bronnen met DOI-link, campagnelink in de profielkaart, `title.absolute`.
- `src/components/performance-profile/PerformanceProfileCta.tsx`: optionele `href`.
- Tests: `blog-publication-gate.test.ts`; testinventaris 240 naar 250.

## Tests en builds

| Controle | Legal | Health |
| --- | --- | --- |
| Tests | 28 bestanden / 171 tests groen | 32 bestanden / 250 tests groen (inventaris klopt) |
| Lint | groen | groen |
| Typecheck | groen | groen |
| Productiebuild | groen (115 pagina's) | groen (377 pagina's) |
| Vercel-checks op PR | groen | groen (reza-website en reza-health-website) |

## Preview- en productiecontrole

Preview (desktop en 375 px mobiel): één h1, logische h2's, geen horizontale overflow, geen consolefouten, bronnen en disclaimers leesbaar, CTA's met juiste UTM, Article- en BreadcrumbList-structured data aanwezig, canonical en hreflang correct. Gevonden en opgelost vóór merge: dubbel merk in `<title>` en woordbreuk midden in de Legal-titel op mobiel.

Productie (25-09-2026, na deployment):

- Alle drie artikel-URL's: HTTP 200, geldig TLS, juiste `<title>`, meta description en canonical.
- Opgenomen in /blog (Legal) en /nl/blog (Health) en in beide sitemaps (Health in NL en EN).
- Interne links en CTA-bestemmingen: allemaal HTTP 200, inclusief de campagne-URL's van scan en profiel en de DOI-link.
- OG-beelden: HTTP 200, image/png.
- Mobiel: geen overflow, geen consolefouten.
- Septemberblogs (vier per merk): HTTP 200.

## Resterende aandachtspunten

1. De `<title>` van de vier septemberblogs per merk is door de `title.absolute`-fix ook veranderd: het dubbele merk is weg. Bewuste, gedocumenteerde wijziging.
2. Health: de `ogImage`-paden van de vier septemberblogs (`/blog/*.png`) bestaan niet in `public/`. Hun Open Graph-afbeelding verwijst daardoor naar een ontbrekend bestand. Het oktoberartikel gebruikt het bestaande `/og/reza-og-nl.png`. Niet opgelost in deze release.
3. De onderzoeken in het Health-artikel gaan over 60- en 65-plussers; dat staat expliciet in de tekst.
4. De NCSC-zorgplichtpagina noemt voor de toeleveringsketen "art. 21 lid 2 sub d"; de wettekst zegt lid 3. Eventueel melden bij het NCSC.
5. Legal PR #47 (actualiteitsronde, draft) is niet aangeraakt.
6. Buiten scope en ongewijzigd: testlead per merk, leadeigenaar en reactietermijn, handhaving bewaartermijn, sanering `reza-health-website`, `reza.nl`, beveiligingsheaders leadgeneratoren.
7. De worktrees `claude-oktoberblog-legal` en `claude-oktoberblog-health` staan nog lokaal (met `node_modules`) en kunnen worden opgeruimd met `git worktree remove`.
