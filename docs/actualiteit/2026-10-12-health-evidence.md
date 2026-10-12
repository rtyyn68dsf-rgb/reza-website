# Actualiteitenronde: REZA Health, evidence library (handmatige ronde 12 oktober 2026)

**Rondedatum:** maandag 12 oktober 2026 (handmatig; de geplande ronde van 05:00 UTC wordt overgenomen)
**Reviewer:** Claude (AI) · **eindredactie:** Roberto Djaló
**Status:** rapport. In `src/data/studies*.ts` is **niets gewijzigd**.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Wat deze ronde wel en niet kon

PubMed en doi.org zijn vanuit de sessie niet bereikbaar (netwerkbeleid). Een datumgefilterde scan sinds 5 oktober was daarom
niet mogelijk. Er is geen nieuw onderzoek beoordeeld en er is niets op titel afgewezen of opgenomen. De scan van maandag
19 oktober (die loopt vanaf de laatste geslaagde geplande ronde) dekt het venster 5 tot en met 18 oktober, zodra het API-tegoed
is hersteld. De ronde van 5 oktober ([PR #77](https://github.com/rtyyn68dsf-rgb/reza-website/pull/77)) is op 12 oktober gemerged, zie paragraaf 2.

## 2. PR #77 (koudwaterdompeling): besloten en gemerged op 12 oktober

Uitkomst per onderwerp:

| Onderwerp | Status |
| --- | --- |
| Koudwaterdompeling, umbrella review (PMID 42816732) | NEW EVIDENCE, rating C, gemerged met PR #77 |
| Spiervermogen na koudwaterdompeling (Choo 2022, PMID 36862831) | CONFLICT besloten door Roberto Djaló (12-10): samenvatting genuanceerd naar "vermogen: wisselend", gemerged met PR #77 |
| Cafeïne en herstel (PMID 42823978) | kandidaat, niet opgenomen |
| Lopez 2021 (PMID 33433148) | te controleren op corrigendum (PMID 35029596) |

PR #77 is op uitdrukkelijk verzoek van de eindredactie gemerged. Niet gedaan: de abstractcijfers van PMID 42816732 zijn in deze sessie niet opnieuw tegen PubMed gelegd (niet bereikbaar); ze stammen uit de lezing in de geplande run van 5 oktober. Dat blijft een controlepunt voor de medische review.

## 3. Novemberartikel: klaargezet, niet gepubliceerd

`zwaar-of-licht-krachttraining-spiergroei` (NL en EN) staat op `status: "review"` met het akkoord van de eindredactie
(Roberto Djaló, 12 oktober 2026) en `geplandVoor: 2026-11-02`. Het is niet publiek, geeft een 404 en staat niet in de sitemap.

Twee vinkjes staan bewust nog op `false`, omdat de sessie ze niet kon uitvoeren:

1. `evidenceGeverifieerd`: de abstracts van PMID 28834797, 35015560, 33671664, 42709703 en 33497853 naast de artikeltekst leggen.
2. `vertalingenGeverifieerd`: de Engelse tekst naast de Nederlandse leggen.

Publiceren op 2 november: beide controles uitvoeren, ze op `true` zetten, `status` op `"published"` en `gepubliceerdOp` en
`laatstBijgewerktOp` invullen (`gereviewdOp` is 2026-10-12 en mag niet na `gepubliceerdOp` liggen), en de poorttest
(`blog-publication-gate.test.ts`) en de testinventaris aanpassen.
