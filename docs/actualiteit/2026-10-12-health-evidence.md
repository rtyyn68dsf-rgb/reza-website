# Actualiteitenronde: REZA Health, evidence library (handmatige ronde 12 oktober 2026)

**Rondedatum:** maandag 12 oktober 2026 (handmatig; de geplande ronde van 05:00 UTC wordt overgenomen)
**Reviewer:** Claude (AI) · **eindredactie:** Roberto Djaló
**Status:** rapport. In `src/data/studies*.ts` is **niets gewijzigd**.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies.

## 1. Wat deze ronde wel en niet kon

PubMed en doi.org zijn vanuit de sessie niet bereikbaar (netwerkbeleid). Een datumgefilterde scan sinds 5 oktober was daarom
niet mogelijk. Er is geen nieuw onderzoek beoordeeld en er is niets op titel afgewezen of opgenomen. De scan van maandag
19 oktober (die loopt vanaf de laatste geslaagde geplande ronde) dekt het venster 5 tot en met 18 oktober, zodra het API-tegoed
is hersteld. Tot die tijd geldt de stand van [PR #77](https://github.com/rtyyn68dsf-rgb/reza-website/pull/77) van 5 oktober.

## 2. Open: PR #77 (koudwaterdompeling) en het CONFLICT

Uitkomst per onderwerp, ongewijzigd ten opzichte van het rapport van 11 oktober:

| Onderwerp | Status |
| --- | --- |
| Koudwaterdompeling, umbrella review (PMID 42816732) | NEW EVIDENCE in PR #77, rating C, wacht op medische review |
| Spiervermogen na koudwaterdompeling (Choo 2022, PMID 36862831) | CONFLICT, niet opgelost; beslissing eindredactie nodig |
| Cafeïne en herstel (PMID 42823978) | kandidaat, niet opgenomen |
| Lopez 2021 (PMID 33433148) | te controleren op corrigendum (PMID 35029596) |

PR #77 wordt niet gemerged zolang het CONFLICT niet is beslist en de abstractcijfers niet tegen PubMed zijn gelegd.

## 3. Novemberartikel: klaargezet, niet gepubliceerd

`zwaar-of-licht-krachttraining-spiergroei` (NL en EN) staat op `status: "review"` met het akkoord van de eindredactie
(Roberto Djaló, 12 oktober 2026) en `geplandVoor: 2026-11-02`. Het is niet publiek, geeft een 404 en staat niet in de sitemap.

Twee vinkjes staan bewust nog op `false`, omdat de sessie ze niet kon uitvoeren:

1. `evidenceGeverifieerd`: de abstracts van PMID 28834797, 35015560, 33671664, 42709703 en 33497853 naast de artikeltekst leggen.
2. `vertalingenGeverifieerd`: de Engelse tekst naast de Nederlandse leggen.

Publiceren op 2 november: beide controles uitvoeren, ze op `true` zetten, `status` op `"published"` en `gepubliceerdOp` en
`laatstBijgewerktOp` invullen (`gereviewdOp` is 2026-10-12 en mag niet na `gepubliceerdOp` liggen), en de poorttest
(`blog-publication-gate.test.ts`) en de testinventaris aanpassen.
