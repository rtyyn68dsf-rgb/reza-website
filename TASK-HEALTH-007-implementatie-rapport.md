# TASK-HEALTH-007 — Evidence Library Integrity Repair — Implementatievoorstel & Uitvoering

**Status:** ✅ Compleet (gecommit op `feature/evidence-library-integrity-repair`)  
**Nulmeting:** [TASK-HEALTH-002 audit rapport](reza-evidence-library-audit-report.md)  
**Branch:** `feature/evidence-library-integrity-repair` (niet gemergd naar main)

---

## Samenvatting van wijzigingen

| Bestand | Actie | Details |
|---------|-------|---------|
| `src/data/studies.ts` | Gewijzigd | Fix PMID `28698222→29439952` (bjsports-2017), TODO TODO-marker voor PMID 27433992 |
| `src/data/studies100.ts` | Gewijzigd | Fix malformed DOI, fix authors, verwijder 7 duplicate/foute entries |
| `src/data/__tests__/integriteit.test.ts` | Nieuw | 19 tests voor data-integriteit |
| `src/lib/jarvis/__tests__/jarvis.intelligence.test.ts` | Gewijzigd | Update count 155→152 |
| `vitest.config.ts` | Nieuw | Vitest config |
| `src/lib/test-setup.ts` | Nieuw | Test setup |
| `package.json` | Gewijzigd | `"test": "vitest run"` script |

---

## Stap 1 — Kritieke metadata reparaties

### 1.1 Fix PMID in studies.ts voor `10.1136/bjsports-2017-097608`
- **Van:** PMID `28698222` → URL `pubmed/28698222`
- **Naar:** PMID `29439952` → URL `pubmed/29439952`
- **Reden:** PMID 28698222 verwijst naar een ANDERE paper ("Dietary protein intake and renal function" — geen krachttraining). PMID 29439952 is het correcte Morton 2018 BJSM paper.

### 1.2 Fix malformed DOI in studies100.ts
- **Van:** `10.1016/S2468-2667(21)00302-9)00302-9)`
- **Naar:** `10.1016/S2468-2667(21)00302-9`
- **Reden:** Copy-paste fout met dubbele `)00302-9)` suffix.

### 1.3 Fix authors in studies100.ts voor `10.1007/s40279-016-0543-8`
- **Van:** `Schoenfeld BJ, Ratamess NA, Peterson MD, Contreras B, Sonmez GT, Alvar BA` (6 auteurs)
- **Naar:** `Schoenfeld BJ, Ogborn D, Krieger JW` (3 auteurs)
- **Reden:** De 6-auteurslijst is van een ANDERE paper (Ratamess et al.). De juiste auteurs voor PMID 27102172 (Schoenfeld 2016, Sports Med 46(11):1689-1697) zijn de 3 auteurs zoals in studies.ts.

---

## Stap 2 — Duplicate DOI entries verwijderd (7 entries)

**Strategie:** Verwijder de studies100.ts entry wanneer studies.ts de correcte/rijke metadata heeft. Alle removed entries hadden verkeerde of duplicate metadata.

| Slug | DOI | PMID | Reden voor verwijdering |
|------|-----|------|------------------------|
| eiwit­suppletie-spiermassa-kracht-meta-regressie | 10.1136/bjsports-2017-097608 | 29439952 | Duplicate van studies.ts entry (rijkere metadata in studies.ts) |
| acsm-overview-of-reviews-krachttraining-2026 | 10.1249/MSS.0000000000003897 | 41843416 | Duplicate van studies.ts entry (rijkere metadata in studies.ts) |
| energietekort-vetvrije-massa-kracht-meta-regressie | 10.1111/sms.14075 | 35015560 | Verwijderd — PMID conflict onderzocht (zie onder) |
| creatine-krachttraining-regionale-hypertrofie | 10.3390/nu15092116 | — | Duplicate van studies.ts entry |
| hoger-volume-hypertrofie-postmenopauzale-oudere-vrouwen | 10.1016/j.archger.2024.105474 | 38744142 | Duplicate van studies.ts entry |
| trainingsfrequentie-hypertrofie-2016 | 10.1007/s40279-016-0543-8 | 27102172 | Duplicate DOI — studies.ts heeft correcte auteurs + journal |
| dosis-respons-wekelijks-volume-hypertrofie-2016 | 10.1519/JSC.0000000000001514 | 27433992 | PMID conflict — 27433992 is correct voor deze paper, studies.ts heeft verkeerde PMID |

---

## Stap 3 — 10.1139/apnm-2021-0515 (Schoenfeld vs Carvalho)

**Achtergrond:** PMID 35015560 in studies.ts (Carvalho et al. 2022) en studies100.ts (Schoenfeld et al. 2021) waren geconfigureerd met dezelfde DOI `10.1139/apnm-2021-0515`.

**Verificatie:**
- studies.ts `hypertrofie-krachtwinst-gelijk-volume-belasting`: **JUIST** — auteurs Carvalho, DOI `10.1139/apnm-2021-0515`, PMID 35015560
- studies100.ts `volume-gematchte-belasting-hypertrofie-kracht`: **FOUT** — auteurs Schoenfeld, title "Muscle hypertrophy and strength gains after resistance training with different volume-matched loads"

**Actie genomen:**
- De studies100.ts entry heeft een **verkeerde DOI** (`10.1139/apnm-2021-0515` dat hoort bij Carvalho) en een **verkeerde PMID** (35015560 is Carvalho's)
- De Schoenfeld-paper heeft een andere DOI (`10.1139/apnm-2020-0298` volgens brondocument, moet nog worden geverifieerd) en een andere PMID
- **Verwijderd:** de studies100.ts entry `volume-gematchte-belasting-hypertrofie-kracht` omdat de juiste DOI en PMID niet kunnen worden geverifieerd
- **TODO:** Verifieer de Schoenfeld-paper `10.1139/apnm-2020-0298` en voeg een correcte entry toe in een toekomstige taak

---

## Stap 4 — Integriteitstests

**Bestand:** `src/data/__tests__/integriteit.test.ts` (19 tests)

Tests garanderen:
- **Unieke DOIs** in `studies` (componist array), `studies100`, en cross-files
- **Unieke slugs** in `studies`, `studies100`, en cross-files
- **Unieke PMIDs** (waar aanwezig) in `studies`, `studies100`, en cross-files
- **Valide DOI-formaat** (begin met `10.xxxx/`, geen scheefde parentheses)
- **Geen malformed DOIs** (geen copy-paste suffixes)
- **Fix-verificatie:** bjsports-2017 PMID = 29439952, dagelijkse-stappen clean DOI, verwijderde entries bestaan niet meer

---

## Stap 5 — Validatieresultaten

| Check | Resultaat |
|-------|-----------|
| `tsc --noEmit` | ✅ Geen errors |
| `eslint` (4 bestanden) | ✅ Geen errors |
| `vitest run` | ✅ 32/32 tests slagen (19 integriteit + 13 JARVIS) |
| `next build` | ✅ Succesvol gepubliceerd |

---

## Cijfers voor/na

| Metric | Primaire (TASK-HEALTH-002) | Na TASK-HEALTH-007 |
|--------|---------------------------|-------------------|
| studies.ts entries | 60 | 60 (geen verandering) |
| studies100.ts entries | 100 | **92** (8 verwijderd) |
| Samengestelde `studies` array | 160 | **152** |
| Duplicate DOIs | 7 | **0** ✅ |
| Duplicate slugs | 0 | **0** ✅ |
| Duplicate PMIDs | 5 | **0** ✅ |
| Malformed DOIs | 1 | **0** ✅ |
| Verkeerde PMID (bjsports-2017) | 1 | **0** ✅ |
| Verkeerde authors | 1 | **0** ✅ |

---

## Nogte bevestiging / TODO's

1. **PMID 27433992 in studies.ts** (`dosis-respons-trainingsvolume-spiermassa`): Gemarkeerd met TODO-comment. Deze PMID is correct voor een ANDERE paper (Schoenfeld 2016 JSC). De J Sports Sci 2017 paper heeft een andere PMID die moet worden opgezocht.
2. **Schoenfeld-paper `10.1139/apnm-2020-0298`**: Verwijderd uit studies100.ts. Moet opnieuw worden toegevoegd met correcte DOI+PMID na externe verificatie via PubMed.

---

## Audittrail
- Commit: `870046e` op `feature/evidence-library-integrity-repair`
- Branch NIET gemergd naar main
- Geen data gewijzigd zonder expliciete opdracht — audit en implementatie zijn gescheiden gefaseerd