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
