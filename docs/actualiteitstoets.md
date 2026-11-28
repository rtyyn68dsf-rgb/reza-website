# ACTUALITEITSTOETS: vaste werkwijze

Vastgelegd op 11 oktober 2026 (Roberto Djaló). Geldt voor REZA Legal (jurisprudentiebank, kennisbank,
blog) en REZA Health & Performance (evidence library, blog). Dit document staat in beide repositories.
Het vult `docs/actualiteitenronde.md` aan en vervangt dat niet: daar staan de uitkomststatussen en de
zeven gate-velden, hier staat wie wat wanneer doet en wat er gebeurt als de automatisering uitvalt.

## Kernregels

1. **Elke maandag een toets.** Ook als er niets nieuws is: dat wordt vastgelegd.
2. **Niets wordt live gezet zonder dat Roberto het heeft gezien.** De automatisering opent alleen
   concept-PR's. Een blog blijft `concept` (Legal) of `draft` (Health) tot reviewer, controledatum en
   publicatiedatum zijn ingevuld. Een record komt pas in `jurisprudentie.ts` of `studies*.ts` na akkoord.
3. **Alleen primaire bronnen en alleen wat is gelezen.** Geen ECLI, DOI, PMID, datum, aantal of
   effectgrootte uit een samenvatting van derden. Kon een bron niet worden gelezen, dan staat dat in
   het rapport en geeft het rapport geen oordeel.
4. **Een mislukte ronde is een melding, geen stilte.** Een rode of onvolledige ronde wordt dezelfde dag
   opgepakt, niet de week erna.

## Ritme

| Moment | Wat | Wie |
| --- | --- | --- |
| Maandag 05:00 UTC | Workflow `Actualiteitsronde` (Legal en Health): scan, beoordeling, concept-PR, weekmelding | automatisch |
| Maandag voor 09:00 | **Controle van de run** (zie "Maandagcontrole") | Roberto of de sessie van die dag |
| Maandag tot woensdag | Review van de concept-PR, beslissing bij CONFLICT, merge | Roberto |
| Na de merge | Live-verificatie: pagina bereikbaar, sitemap, "laatst bijgewerkt" en NIEUW-label kloppen | Hermes of de sessie |
| 1e van de maand 05:00 UTC | Workflow `Maandblog`: concept-PR met de nieuwe editie | automatisch |
| Week voor de maand | Onderwerp voor de volgende editie als concept klaar | sessie |

## Status van een ronde (sinds 20 oktober 2026)

Een groene run zegt alleen dat de stappen zijn gelopen. De rondes van 14 en 19 oktober 2026 liepen groen terwijl de
beoordeling de volledige brontekst niet kon ophalen en daardoor niets kon opnemen. Daarom heeft elke ronde nu een
inhoudelijke status (`scripts/actualiteit/ronde-status.mjs`), te zien in de weekmelding, de concept-PR, de Telegram-melding
en de samenvatting van de run:

| Status | Betekent | Run | Vervolgstap |
| --- | --- | --- | --- |
| Scan geslaagd | De scan is gelopen; er is niets nieuws, of de signalen zijn (nog) niet beoordeeld | groen | Bij niet beoordeeld: workflow zonder "alleen scan" starten of handmatige ronde |
| Broncontrole onvolledig | De beoordeling is gelopen, maar niet elke bron is volledig opgehaald of gelezen | **rood** | Niet publiceren; ontbrekende bronnen zelf lezen of de beoordeling opnieuw starten |
| Beoordeling volledig afgerond | Alle bronnen volledig gelezen, niets om te reviewen | groen | Geen |
| Wacht op menselijke beslissing | Beoordeling volledig; een concept-PR of beslispunt wacht op Roberto | groen | De directe PR-link in de melding openen, lezen, mergen |
| Gepubliceerd en live bevestigd | Gemerged, productie-deployment gemeld en de echte site vergeleken met de repository | groen | Geen |
| Publicatie niet bevestigd | Gemerged, maar de deployment of de live controle klopt niet | **rood** | Vercel controleren, zo nodig redeploy, zelf de site bekijken |
| Ronde mislukt | De scan of de beoordeling zelf is mislukt | **rood** | API-tegoed, run en logs; workflow opnieuw starten |

**Hoe "broncontrole" wordt vastgesteld.** Vóór de beoordeling haalt `scripts/actualiteit/haal-bronnen.py` de officiële
bronteksten van alle nieuwe signalen lokaal op (Legal: de volledige XML van data.rechtspraak.nl; Health: het PubMed-abstract en,
als de publicatie vrij toegankelijk is, de volledige tekst via Europe PMC), met SHA-256 per bron. Dat gebeurt in een eigen
stap met een vaste lijst van hosts en zonder sleutels; de beoordeling zelf blijft afgeschermd en leest alleen lokale
bestanden. De beoordeling schrijft `broncontrole.json` (per opgenomen, kandidaat of na lezing afgewezen uitspraak: gelezen op
welk niveau). De ronde is "broncontrole onvolledig" als een bron niet kon worden opgehaald, als `broncontrole.json` ontbreekt,
als een bron niet op het vereiste niveau is gelezen (Legal: volledige tekst; Health: abstract) of als de beoordeling een ECLI of
PMID in `src/` heeft toegevoegd die niet als gelezen is gemeld. **Beperking:** het script ziet niet of het model de tekst
werkelijk heeft gelezen; het controleert dat de bron lokaal beschikbaar was en dat de meldingen sluitend zijn.

**Publicatiecontrole.** `.github/workflows/publicatiecontrole.yml` draait na elke merge naar `main` van een PR met
"Actualiteitsronde" in de titel: wacht tot de productie-deployment van die commit is gemeld (waarschuwt na vijf minuten, faalt
na twintig), vergelijkt daarna de echte productiesite met de repository (`scripts/actualiteit/live-check.mjs`: toetsdatum en
aantal records en recordpagina's plus sitemap bij Legal; publicatieversie, laatst bijgewerkt en totaal bij Health) en meldt het
resultaat in de weekmelding en op Telegram. Handmatig starten kan ook (Actions, Publicatiecontrole, Run workflow).

**Les van 19 oktober 2026 (Health).** Na de merge van PR 88 startte de Git-deployment pas ruim twee minuten later (merge 18:16:43 UTC,
deployment 18:18:40, en de CI-run op `main` kreeg ook pas om 18:18:35 een start: dus waarschijnlijk een vertraagd
GitHub-push-event, niet een fout in Vercel); ondertussen werd handmatig een tweede productie-deployment van dezelfde commit
gestart. Wacht dus tot de publicatiecontrole iets meldt voordat u handmatig deployt; start alleen een redeploy als de
publicatiecontrole na twintig minuten "Publicatie niet bevestigd" meldt.

## Waar je ziet wat er te reviewen is

Alles wat op review van Roberto wacht, heeft het GitHub-label **`te-reviewen`**. De workflows zetten het
automatisch op elke concept-PR (`bot/actualiteit-*` en `bot/blog-*`); een sessie zet het op andere PR's met
een concept of beslispunt. Daarnaast:

1. **Telegram en e-mail (aanbevolen).** Na elke ronde en na elke maandblog stuurt de laatste workflowstap
   een bericht via de n8n-workflow "REZA Rolberichten": uitkomst, concept-PR, een lijst "Wacht op jou" met
   links, en bij een mislukte beoordeling de actie (API-tegoed controleren). Urgent (iets mis, of er wacht
   iets) komt direct op Telegram; "niets nieuws en niets wacht" komt alleen per e-mail. Dubbele meldingen
   worden door n8n tegengehouden (`notice_key`).
2. **Eén lijst in GitHub:** <https://github.com/pulls?q=is%3Aopen+is%3Apr+label%3Ate-reviewen+user%3Artyyn68dsf-rgb>
   (toont beide repositories; als favoriet op het bureaublad te zetten).
3. **Het weekmelding-issue** blijft de volledige vastlegging (scan, kosten, rapport).

**Eenmalig instellen (door Roberto):** in beide repositories het GitHub-geheim `REZA_ROLBERICHT_KEY` zetten
op de waarde van de header `X-REZA-Key` van het webhook (n8n-credential "REZA AI Solutions Webhook Auth").
Zonder dat geheim blijft de workflow gewoon draaien en staat er in de run alleen de waarschuwing
"REZA_ROLBERICHT_KEY ontbreekt". Het meldscript is `scripts/actualiteit/meld-telegram.mjs`; met
`node scripts/actualiteit/meld-telegram.mjs --dry-run` ziet u de payload zonder iets te versturen.
Alleen de rol `roberto` heeft in n8n een ontvanger; een andere rol vraagt een besluit en een regel in de workflow.

## Maandagcontrole (5 minuten)

0a. Staat de **status** van de ronde (weekmelding of Telegram) op "Wacht op menselijke beslissing" of "Beoordeling volledig afgerond"? Staat hij op "Broncontrole onvolledig" of "Ronde mislukt", dan is de ronde rood en is de inhoud niet betrouwbaar compleet: volg de vervolgstap in de melding. Een groene run alleen is geen bewijs.
0. Kwam er vanochtend een Telegram-bericht? Zo niet (en staat het geheim wel), dan is de run niet tot de laatste stap gekomen.
1. Weekmelding-issue ("Actualiteitsronde: weekmeldingen" in Legal, hetzelfde in Health): staat er een
   reactie van vandaag, en staat er **"niet volledig afgerond"** of **"API-kosten $0.00"**? Dan is de
   beoordeling niet gelopen.
2. Staat de run op **rood**? Open de run, kijk bij "Beoordeling (Claude)" en "Rood bij onvolledige ronde".
3. Staat er een open concept-PR (`bot/actualiteit-*`) van een eerdere week? Die blokkeert niets, maar wacht
   op review; de bibliotheek of bank blijft dan op de oude datum staan.
4. Is `LIBRARY_LAST_UPDATED` (Health) of `laatsteControleronde()` (Legal) van deze week? Zo niet, dan weet
   de bezoeker niet dat er is gekeken.

## Als de automatisering niet werkt

**Oorzaak vinden.** Een beoordelingsstap die in seconden eindigt en $0,00 kost, is nooit bij het model
gekomen. Controleer in deze volgorde:

1. Het API-tegoed en de bestedingslimiet van het account achter het GitHub-geheim `ANTHROPIC_API_KEY`
   (en `ANTHROPIC_WORKSPACE_ID`). Opwaarderen gebeurt in het API-account, niet in GitHub.
2. Of het geheim bestaat en niet is verlopen (Instellingen, Secrets and variables, Actions).
3. De logregels van de stap "Beoordeling (Claude)" in de run.

**Opnieuw starten.** Na herstel: Actions, "Actualiteitsronde", "Run workflow" op `main`. Het scanvenster loopt
vanaf de laatste geslaagde geplande ronde, dus een gemiste week wordt ingehaald. Het budgetplafond per ronde
staat in `MAX_BUDGET_USD` (nu 8 dollar).

**Terugvaloptie: handmatige ronde in een Claude-sessie.** Gebruik de stappen hieronder. Dit is een
volwaardige toets, mits het rapport zegt wat wel en niet kon worden gelezen.

## Stappen van een toets (automatisch of handmatig)

1. **Scan.** Legal: rechtspraak.nl (ECLI, open data), EUR-Lex, Staatsblad, HvJ EU, controledata ouder dan
   90 dagen. Health: PubMed, alleen systematische reviews, meta-analyses, richtlijnen en position stands
   binnen de vijf pijlers. Ontdubbel tegen `main`, open `bot/actualiteit-*`-branches en eerdere rapporten.
2. **Beoordeel** elk signaal op de zeven gate-velden: primaire bron, datum, actuele status, kernclaims,
   beperkingen en nuance, datum laatste verificatie, reviewer. Geef elk onderwerp een uitkomststatus:
   NEW EVIDENCE, MATERIAL CHANGE, CONFLICT of CHECKED, NO MATERIAL CHANGE.
3. **Rapport** in `docs/actualiteit/JJJJ-MM-DD-<bank>.md`, ook bij niets nieuws. Vermeld wat niet kon
   worden gelezen en waarom. Een signaal dat alleen op titel is gezien, krijgt geen oordeel.
4. **Wijziging als concept.** Nieuw record, nieuwe blog of correctie komt op een eigen branch, nooit
   rechtstreeks op `main`. Blogs: `concept` (Legal) of `draft` (Health).
5. **Controles.** `npm test`, `npx tsc --noEmit` en `npx eslint` op de gewijzigde bestanden. Verandert het
   aantal tests, dan ook `scripts/verify-test-inventory.mjs` (Health) bijwerken. Verandert het aantal
   records, dan de vaste tellingen in de testbestanden.
6. **PR** met de kop "Actualiteitsronde <bank> <datum>, VEREIST JURIDISCHE/MEDISCHE REVIEW".
7. **Review en merge** door Roberto. Bij een CONFLICT beslist Roberto (of een door hem aangewezen
   deskundige) hoe het bestaande record wordt aangepast; de sessie lost een inhoudelijk conflict niet zelf op.
8. **Live-verificatie** na de deployment: pagina's bereikbaar, nieuw record of artikel in de sitemap,
   `laatst bijgewerkt` en NIEUW-label springen mee.

## Publicatie van een blog

- **Legal:** in `blogConcepten` blijft het artikel `status: "concept"` met `reviserenDoor: null`. Roberto
  vult na lezing `reviserenDoor`, `revisieDatum`, `gepubliceerdOp`, `laatstBijgewerktOp` en zet
  `status: "gereviewd"`. Dan zit het in `blogPosts`. Tel de concepten in `blog.test.ts` mee.
- **Health:** `status: "draft"` wordt `"published"` met een volledig `review`-blok (reviewer,
  `gereviewdOp`, `evidenceGeverifieerd`, `vertalingenGeverifieerd`, beperkingen, disclaimer),
  `gepubliceerdOp` en `laatstBijgewerktOp`. Pas de tellingen in `blog-publication-gate.test.ts` aan.
- Een reviewer en reviewdatum worden nooit vooraf ingevuld voor een lezing die nog niet heeft plaatsgevonden.

## Wat nooit gebeurt

- Een datum, aantal, ECLI, DOI, PMID of effectgrootte overnemen zonder de primaire bron te hebben gelezen.
- Een record wijzigen zonder de datum van laatste verificatie bij te werken.
- Een conflict tussen bronnen stilletjes oplossen.
- Publiceren op een moment dat Roberto het niet heeft gezien.
- Een test overslaan of de verwachte telling verhogen zonder de bijbehorende wijziging.

## Yin Yang Health (vastgelegd op 28 november 2026)

Yin Yang Health is de personal training van Roberto en David ([yinyanghealth.nl](https://yinyanghealth.nl), eigen repository
`davidotten96/yinyang-health`). REZA Health & Performance blijft het funnelkanaal (groepslessen, blog, onderzoek) en verwijst
voor personal training door naar Yin Yang Health. De site van Yin Yang onderbouwt gezondheidsclaims met bronnen (PubMed,
Voedingscentrum). Voor die claims gelden dezelfde regels als voor de Health-evidence library:

- **Eén plek voor bronnen.** Claims en bronnen staan in `src/content/site.ts` van de Yin Yang-repository. Elke bron heeft een
  primaire link (PMID of officiële pagina) en een kanttekening. Een claim zonder gelezen bron komt er niet op.
- **Signalen.** De Hermes-radar (`reza-operations`, rubrieken fitness en gezondheid) schrijft dagelijks
  `docs/regie/radar/<datum>-yinyang-radar.md` met alleen de signalen voor Yin Yang. Raakt een signaal een claim op de site
  (nieuwe review, andere conclusie, ingetrokken artikel), dan komt het in de eerstvolgende maandagtoets.
- **Maandagtoets.** De Health-ronde bekijkt ook de Yin Yang-bronnen: is elke bron nog actueel, klopt de samenvatting op de
  site nog met het abstract? Uitkomststatus per bron zoals hierboven. Er is nog geen automatische workflow in de
  Yin Yang-repository; tot die er is, doet de sessie van die dag dit handmatig en zet het rapport in
  `docs/actualiteit/JJJJ-MM-DD-yinyang.md` van de Health-repository.
- **Wijzigen.** Een gewijzigde claim of bron komt als concept-PR in de Yin Yang-repository. Roberto en David keuren goed;
  niets gaat live zonder dat zij het hebben gezien.
- **Scheiding.** Geen Yin Yang-claims of -cijfers in Legal- of Solutions-content, en naar buiten toe niets van Open Air
  Fitness in Yin Yang-content.

## Wat er op 11 oktober 2026 is geleerd

- De Legal-ronde van 5 oktober liep rood zonder dat het iemand opviel; de bank bleef twee weken stilstaan.
  Daarom de maandagcontrole hierboven.
- De Health-ronde liep goed, maar de concept-PR bleef open staan, waardoor de bibliotheek op 28 september bleef.
  Een open `bot/actualiteit-*`-PR is dus ook een achterstand.
- De jurisprudentiebank accepteert alleen `ECLI:NL:`. EU-stukken (HvJ, conclusies) zonder ECLI passen er nu
  niet in. Beslissing bij Roberto, zie `docs/actualiteit/2026-10-11-legal-jurisprudentie.md`.
- Een sessie in een afgeschermde omgeving kan rechtspraak.nl, EUR-Lex en PubMed soms niet bereiken. Meld dat
  in het rapport; verzin niets en lees niets op titel als oordeel.
- Bij het mergen van een Health-ronde `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` op de
  mergedatum zetten, anders krijgt het nieuwe record geen NIEUW-label.
