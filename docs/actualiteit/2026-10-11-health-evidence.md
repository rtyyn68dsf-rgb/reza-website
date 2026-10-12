# Actualiteitenronde: REZA Health, evidence library (toets 11 oktober 2026)

**Rondedatum:** zondag 11 oktober 2026 (handmatige toets, buiten de geplande workflow)
**Reviewer:** Claude (AI) · **eindredactie:** Roberto Djaló
**Status:** rapport. In `src/data/studies*.ts` is **niets gewijzigd**. Het enige nieuwe inhoudelijke werk van deze toets is het novemberconcept in `src/data/blog.ts` (status `draft`, niet publiek).

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Waarom de bibliotheek nog op 28 september staat

De ronde van maandag 5 oktober is gelopen ([run 37306102230](https://github.com/rtyyn68dsf-rgb/reza-website/actions/runs/37306102230), geslaagd) en heeft een concept-PR geopend: **[PR #77, "Actualiteitsronde health 2026-10-05"](https://github.com/rtyyn68dsf-rgb/reza-website/pull/77)**, status draft. Zolang die niet is gemerged, blijft de site op 168 records en `LIBRARY_LAST_UPDATED = 2026-09-28`. Dat is precies wat bezoekers zien als "laatste publicatie 28 september".

PR #77 bevat één nieuw record (169 records), één CONFLICT-melding en één kandidaat:

| Onderwerp | Bron | Uitkomst in PR #77 |
| --- | --- | --- |
| Koudwaterdompeling na inspanning: herstel en trainingsadaptatie (umbrella review, 15 meta-analyses, 161 studies) | Berjisian e.a., Sports Medicine - Open 2026;12(1):145, DOI 10.1186/s40798-026-01116-8, PMID 42816732 | NEW EVIDENCE, toegevoegd, rating C |
| Spiervermogen na koudwaterdompeling | bestaand record `koudwaterdompeling-herstel-fysieke-prestatie-herzien` (Choo 2022, PMID 36862831) | ⚠️ CONFLICT, niet opgelost |
| Cafeïne en herstel na inspanning (Zhang 2026, PMID 42823978) | | kandidaat, niet opgenomen |

## 2. Wat ik zelf heb kunnen nagaan

PubMed en doi.org zijn vanuit deze omgeving niet rechtstreeks bereikbaar (netwerkbeleid), alleen een zoekopdracht. Daarom:

- **Bevestigd:** het artikel van Berjisian e.a. bestaat, staat in het artikeloverzicht van *Sports Medicine - Open* met titel "Strategic Application of Post-exercise Cold-Water Immersion to Enhance Performance Recovery and Adaptation: An Umbrella Review of 15 Published Systematic Reviews with Meta-analysis", datum 30 september 2026, artikelnummer 145. Dat sluit aan op het record in PR #77.
- **Niet bevestigd:** de abstractcijfers in het record (161 studies, 24 tot 48 uur, 10 tot 15 minuten bij 10 tot 15 °C enzovoort). Het abstract kwam niet terug. De vakinhoudelijke review van PR #77 blijft dus nodig; ik heb de inhoud niet tegengelezen.
- **Context uit dezelfde zoekopdracht (alleen titels gezien, niet gelezen, geen oordeel):** PMID 42667675 (narratieve review, "recovery-adaptation paradox"), PMID 42473449 (meta-analyse, tijdsverloop van krachtherstel na koudwaterdompeling), PMID 41845491 (netwerk-meta-analyse, protocolkeuze per type inspanning). Ze wijzen niet tegen PR #77 in, maar de laatste twee kunnen overlappen met bestaande records. Voor de ronde van 12 oktober.

## 3. Mijn advies bij PR #77

1. **Eerst het CONFLICT beslissen.** De drie opties in het rapport van de PR zijn: Choo laten staan, de samenvatting van Choo nuanceren naar "vermogen: wisselend, mogelijk na 24 uur", of het nieuwe record houden tot de volledige tekst is gelezen. Mijn voorkeur is de tweede: de bron is een umbrella review die Choo zelf waarschijnlijk meeneemt, beide hebben lage zekerheid, en de tegenspraak betreft vermogen, niet kracht. Dat is wel een inhoudelijk oordeel; het is aan jou of een door jou aangewezen deskundige.
2. **Bij het mergen `LIBRARY_LAST_UPDATED` en `EVIDENCE_PUBLICATION_VERSION` in `src/data/studies.ts` op de mergedatum zetten.** Het PR-rapport meldt zelf dat het nieuwe record anders geen NIEUW-label krijgt; `LAATSTE_RONDE` is van `LIBRARY_LAST_UPDATED` afgeleid. Dat is het zichtbare signaal voor "wij zijn bij".
3. De bibliotheektelling in de vijf testbestanden staat in de PR al op 169.

## 4. Een bevinding buiten de ronde: mogelijk gecorrigeerd abstract bij Lopez 2021

Het record `belasting-effecten-hypertrofie-krachttoename-netwerk-meta-analyse` (Lopez e.a., Med Sci Sports Exerc 2021;53(6):1206-1216, PMID 33433148, rating A) noemt in `population` 28 studies, 747 deelnemers, gemiddelde leeftijd 23,4 jaar, 75% ongetraind. Er bestaat een corrigendum bij dit artikel (MSSE 2022;54(2):370, [PMID 35029596](https://pubmed.ncbi.nlm.nih.gov/35029596/)). Wat er is gecorrigeerd, kon ik niet lezen. **Actie:** het record naast het gecorrigeerde abstract leggen en zo nodig de getallen aanpassen. Daarom is dit record bewust niet gebruikt in het novemberartikel.

## 5. Novemberblog (concept, niet publiek)

**Slug:** `zwaar-of-licht-krachttraining-spiergroei` · **NL:** "Moet u zwaar tillen om spier op te bouwen?" · **EN:** "Do you have to lift heavy to build muscle?" · **Categorie:** Training · **Gepland voor:** 2 november 2026 · **Status:** `draft` (zichtbaar als "niet publiek" in de code, 404 op de site, niet in de sitemap).

**Waarom dit onderwerp:** het is een vraag die deze doelgroep (40 tot 70 jaar, vaak met een schouder, knie of rug die zwaar tillen lastig maakt) vrijwel altijd heeft. De bibliotheek heeft er vijf records over en geen van de zes gepubliceerde artikelen behandelt het. Het sluit aan op *trainen tot falen* en *minimale effectieve dosis* zonder ze te herhalen.

**Gebruikte records (evidenceSlugs):** `lage-versus-hoge-belasting-kracht-hypertrofie-2017` (A), `hypertrofie-krachtwinst-gelijk-volume-belasting` (B), `belastingsadvies-herhalingscontinuum-herbeoordeling` (B, narratief overzicht, zo benoemd in de tekst), `repetitietempo-en-spiergroei-2026` (B), `trainen-tot-spierfalen-kracht-hypertrofie` (B, alleen als verwijzing). Lopez 2021 is bewust niet gebruikt (paragraaf 4).

**Wat in de tekst staat en waar het vandaan komt:**

- "Eenentwintig studies, volwassenen zonder bekende aandoeningen, alle sets tot spierfalen, minstens zes weken": bevestigd via de PubMed-vermelding van Schoenfeld e.a. 2017 (PMID 28834797) in een zoekresultaat. De uitkomst "spiergroei vergelijkbaar, kracht meer bij zwaar" komt uit het bibliotheekrecord; de volledige abstractzin was afgekapt en is niet apart tegengelezen.
- Carvalho 2022 (gelijk volume) en Schoenfeld 2021 (overzicht, 8 tot 12 herhalingen niet uniek optimaal): uit de bibliotheekrecords.
- Tempo (veertien studies, ongeveer 3,5 tegenover 1 seconde, triviaal verschil): uit het record `repetitietempo-en-spiergroei-2026`, dat in de ronde van 14-09-2026 tegen PubMed is gecontroleerd. De getallen 0,09 en het geloofwaardigheidsinterval staan bewust niet in de lopende tekst.

**Bewust weggelaten:** gewichtsgrenzen in procenten van het maximum (de grens ≤60% of ≥60% verschilt tussen record en zoekresultaat), effectgroottes, advies over een persoonlijk gewicht of aantal herhalingen, en alles over veiligheid van zwaar tillen.

**Voor de review vóór publicatie (zoals de poort eist):**
1. Abstracts van PMID 28834797, 35015560, 33671664, 42709703 en 33497853 tegen PubMed leggen (dat kon hier niet).
2. Kloppen "spiergroei vergelijkbaar" (2017 en 2022) en de formulering over het overzicht van 2021 met de abstracts?
3. Dan `status: "published"`, `review` (reviewer, `gereviewdOp`, `evidenceGeverifieerd`, `vertalingenGeverifieerd`, beperkingen, medische disclaimer), `gepubliceerdOp` en `laatstBijgewerktOp` invullen, en de test `blog-publication-gate.test.ts` aanpassen (zeven records, nul drafts, zeven gepubliceerd).
4. De OG-afbeelding is het bestaande `/og/reza-og-nl.png`.

## 6. Wat niet kon: nieuwe evidence sinds 4 oktober

Een datumgefilterde PubMed-scan (Entrez-datum vanaf 5 oktober) kon vanuit deze omgeving niet worden uitgevoerd. De geplande ronde van maandag 12 oktober 05:00 UTC dekt dat venster. Zinvol om dan ook een van de drie genoemde koudwaterdompeling-stukken (paragraaf 2) en de Zhang-kandidaat uit PR #77 mee te nemen.
