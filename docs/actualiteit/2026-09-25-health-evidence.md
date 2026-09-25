# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** 25 september 2026
**Scanvenster:** 2026-09-24 t/m 2026-09-24
**Reviewer:** Claude (Opus 5.5); eindredactie Roberto Djaló
**Status:** concept. **Niet publiceren vóór vakinhoudelijke review** door Roberto Djaló (of een door hem aangewezen deskundige).
**Scanbereik:** PubMed via `scripts/actualiteit/scan.py` (GitHub Actions). Alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers (training, voeding, herstel, mentaal, prestatie). Ontdubbeld tegen de bibliotheek en eerdere rapporten.
**Resultaat scan:** 6 records, alle 6 nieuw (training 1, voeding 0, herstel 3, mentaal 1, prestatie 1). Alle titels en abstracts zijn gelezen. **Niets toegevoegd.**

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## Opgenomen

Geen. Geen van de zes publicaties voegt met voldoende zekerheid iets toe aan wat de bibliotheek al bevat.

---

## Kandidaten

### Tai Chi en cardiometabole risicofactoren bij vrouwen van 45 jaar en ouder — CANDIDATE (NEW EVIDENCE, onvolledig)

1. **Primaire bron:** Ma et al. *Frontiers in Cardiovascular Medicine* 2026. DOI [10.3389/fcvm.2026.1933311](https://doi.org/10.3389/fcvm.2026.1933311) · PMID [42780494](https://pubmed.ncbi.nlm.nih.gov/42780494/) · PROSPERO CRD420251146060
2. **Publicatiedatum:** 2026 (PubMed-invoer 24-09-2026; exacte publicatiedatum vóór opname controleren)
3. **Actuele status:** gepubliceerd, systematische review met meta-analyse
4. **Kernclaim (abstract):** 18 RCT's met gestructureerde Tai Chi-programma's bij vrouwen van 45 jaar en ouder. Tai Chi ging samen met significante dalingen van systolische en diastolische bloeddruk, LDL-C, triglyceriden en totaal cholesterol; geen duidelijk effect op HDL-C of nuchtere glucose.
5. **Beperkingen en nuance:** heterogeniteit substantieel voor de meeste significante uitkomsten; voorspellingsintervallen kruisen meestal de nul; subgroepanalyses (uitgangsgezondheid, vergelijkingsgroep, duur) zijn verkennend; de auteurs noemen zekerheid en generaliseerbaarheid beperkt. **Het abstract noemt geen effectgroottes en geen GRADE-niveaus**, zodat `summary`, `verdict` en `scale` niet met getallen uit de bron te vullen zijn.
6. **Datum laatste verificatie:** 25-09-2026 (alleen abstract)
7. **Reviewer:** Claude (Opus 5.5)

**Waarom niet opgenomen:** de bibliotheek heeft al records over training en rustbloeddruk (`training-rustbloeddruk-netwerk-meta-analyse-2023`, PMID 37491419, rating A; `training-versus-bloeddrukmedicatie-netwerk-meta-analyse`, PMID 30563873, rating B). Tai Chi als aparte vorm en de afbakening op vrouwen rond en na de overgang zijn wel nieuw. Omdat de effectgroottes en GRADE-uitkomsten alleen in de volledige tekst staan, heb ik bij twijfel niet opgenomen. **Voorlopige REZA-rating bij opname:** C (18 RCT's, maar substantiële heterogeniteit en voorspellingsintervallen over de nul). Opnemen kan pas na lezing van de volledige tekst.

---

## Gelezen, niet opgenomen

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| PMID 42781442 | Li 2026, sarcopenie en sarcopene obesitas en hypertensie (meta-analyse, 9 studies) | Alleen observationele associaties, I² 95,51% en 86,85%; de auteurs sluiten causale conclusies uit. Geeft geen aangrijpingspunt voor training of voeding naast de bestaande sarcopenie-records. |
| PMID 42780258 | Zhou 2026, interventies bij cognitieve stoornissen na een beroerte | Klinische patiëntpopulatie (revalidatie na beroerte, hersenstimulatie); valt onder behandeling, niet onder educatie. |
| PMID 42780863 | Zhang 2026, vibrotactiele stimulatie voor armrevalidatie na een beroerte | Klinische patiëntpopulatie; kleine studies en heterogene protocollen. |
| PMID 42780409 | Xie 2026, niet-medicamenteuze aanpak van slaapproblemen bij MCI of beginnende dementie (evidence summary) | Klinische populatie en zorgprotocol voor professionals; buiten de doelgroep van de bibliotheek. |
| PMID 42780342 | Zhang 2026, soorten beweging en agressief gedrag bij kinderen en adolescenten (NMA) | Buiten de doelgroep (40–70 jaar). |

---

## Geen wijziging nodig

- `training-rustbloeddruk-netwerk-meta-analyse-2023` en `training-versus-bloeddrukmedicatie-netwerk-meta-analyse`: CHECKED — NO MATERIAL CHANGE. De Tai Chi-review (PMID 42780494) spreekt de richting niet tegen: ook daar dalen de systolische en diastolische bloeddruk.
- Sarcopenie-records (o.a. `krachttrainingsvoorschrift-sarcopenie-ouderen`): CHECKED — NO MATERIAL CHANGE. PMID 42781442 gaat over een associatie met hypertensie, niet over het effect van interventies.

Geen CONFLICT gevonden.

## Versie

Geen wijziging in `src/`. `LIBRARY_LAST_UPDATED` en het aantal records blijven gelijk.
