# Actualiteitenronde — REZA Health, evidence library

**Rondedatum:** 12 november 2026 (handmatige inhaalronde in een Claude-sessie, opdracht Roberto)
**Scanvenster:** 2 t/m 9 november 2026
**Reviewer:** Claude · **eindredactie:** Roberto Djaló
**Status:** concept, ter review. De geplande ronde van 9 november is mislukt (API-tegoed); de rondes van 26 oktober en 2 november waren gelukt maar nog niet gereviewd (PR #94 en #99). Deze ronde haalt de week van 2 november in en verwerkt beide klaarstaande rondes.
**Scanbereik:** PubMed via `scripts/actualiteit/scan.py`, alleen systematische reviews, meta-analyses, richtlijnen, consensus- en position statements binnen de vijf pijlers. Ontdubbeld tegen `main`, open actualiteit-branches en eerdere rapporten.
**Bronnen:** van alle 31 PMID's is het PubMed-record lokaal opgehaald (`haal-bronnen.py`: 31 gelezen, 0 mislukt); van een deel ook de volledige tekst via Europe PMC.
**Resultaat:** 31 records, alle 31 beoordeeld: **0 opgenomen, 1 kandidaat, 30 niet opgenomen** (5 na lezing van het abstract, 25 op titel en onderwerp). Geen CONFLICT.

> Medische disclaimer: de evidence library is voorlichting. Ze vervangt geen diagnose, behandeling of persoonlijk medisch advies. Bij klachten, medicatie of een aandoening beslist de huisarts of behandelaar.

---

## Kandidaat (besluit Roberto)

| PMID | Onderwerp | Waarom kandidaat en niet opgenomen |
| --- | --- | --- |
| PMID 42977938 | Diao 2026, krachttraining en wandelen met bloedstroombeperking (BFR) voor de benen bij 50-plussers (25 RCT's, 819 deelnemers; BMC Geriatrics, DOI 10.1186/s12877-026-08087-1) | Abstract en de GRADE-tabel in de volledige tekst gelezen. Lichte training met BFR gaf meer kracht dan niets doen (kniestrekkers SMD 1,23; 95% BI 0,49 tot 1,98) en geen aantoonbaar verschil met zware krachttraining; wandelen met BFR deed het beter dan gewoon wandelen. De bibliotheek heeft alleen een BFR-record uit 2017 over revalidatie (`bloedstroombeperking-klinische-revalidatie`), dus dit zou een aanvulling zijn voor de doelgroep. Niet opgenomen: **alle uitkomsten hebben volgens GRADE een zeer lage zekerheid**, de vergelijkingen rusten op 46 tot 286 deelnemers, de heterogeniteit is groot (I² tot 92%) en het verschil met lichte training zonder BFR was voor kniestrekkers niet significant (SMD 0,89; −0,09 tot 1,87). De auteurs noemen zelf zorgen over veiligheid bij kwetsbare mensen en bij hart- en vaatziekten; ernstige bijwerkingen zijn niet gemeld. Als Roberto een record wil: rating D, met de boodschap "optie als zwaar trainen niet kan, onder begeleiding". |

## Abstract gelezen, niet opgenomen

| PMID | Onderwerp | Reden |
| --- | --- | --- |
| PMID 42980314 | Yang 2026, training en voeding bij (pre)sarcopenie bij ouderen (NMA, 57 RCT's, 6.017 deelnemers) | Combinatie van training en voeding scoorde het hoogst voor knijpkracht (MD 4,29 kg) en spiermassa-index; training alleen het meest consistent voor fysiek functioneren. Zekerheid volgens CINeMA beperkt. Patiëntengroep; bevestigt `krachttrainingsvoorschrift-sarcopenie-ouderen` en `wei-eiwit-met-of-zonder-krachttraining-sarcopenie`. |
| PMID 42991260 | Qian 2026, krachttraining bij kwetsbare en pre-kwetsbare 60-plussers (9 RCT's, 566 deelnemers) | Kniestrekkers sterker (SMD 1,30; lage zekerheid); knijpkracht en loopsnelheid mogelijk beter (zeer lage zekerheid); TUG, SPPB en kwetsbaarheidsscore onzeker. Bevestigt `progressieve-krachttraining-ouderen-fysiek-functioneren`. |
| PMID 42978903 | Cheng 2026, oefentherapie en balans bij thuiswonende ouderen met chronische aandoeningen (14 RCT's, 857 deelnemers) | Kleine verbetering op één been staan en TUG; effect op vallen en valangst niet aangetoond. Patiëntengroep. |
| PMID 42991639 | Zhou 2026, training en BDNF bij vrouwen na de overgang (12 studies, 351 deelnemers) | Bloedwaarde als uitkomst, I² 81%, ook niet-gerandomiseerde studies. Niet te vertalen naar een advies. |
| PMID 42968164 | Boberska 2026, combinaties van gedragsveranderingstechnieken na borstkanker (meta-review, 32 reviews) | Patiëntengroep. Inhoudelijk interessant voor coaching (doelen stellen, voordoen, zelf bijhouden, problemen oplossen kwamen het vaakst voor in werkzame combinaties), maar het is een telling van studies en geen effectschatting. |

## Op titel en onderwerp afgewezen (geen inhoudelijk oordeel)

- Klinische patiëntengroepen, revalidatie of behandeling: PMID 42969067, 42969373, 42972395, 42972440, 42973264, 42973539, 42973833, 42973849, 42973952, 42975689, 42978761, 42983392, 42983642, 42989252, 42992367, 43002254, 43003416.
- Studenten, kinderen of topsporters: PMID 42979354, 42984557, 42990743, 43000402.
- Geen effectsynthese of buiten de pijlers: PMID 42977993 (evidence map hypoxie), 42983737 (naamgeving myopathie), 42995551 (werkstress brandweer), 42996491 (prevalentie sarcopenie Midden-Oosten).

## Geen wijziging nodig

- Sarcopenie en krachttraining bij ouderen: CHECKED — NO MATERIAL CHANGE (PMID 42980314, 42991260).
- `placebo-effect-cafeine-sportprestatie-2026` (ronde 26 oktober): op 12 november opnieuw vergeleken met het PubMed-abstract (17 studies, d = 0,49; 95% BI 0,28 tot 0,69; 9 hoog en 8 onduidelijk risico op vertekening; GRADE laag). Klopt; `lastUpdated` daarom 12-11-2026, zodat het record het label NIEUW draagt.

## Verwerkt uit eerdere rondes

- Ronde 26 oktober (PR #94): record `placebo-effect-cafeine-sportprestatie-2026` (rating C). Open beslispunten uit dat rapport blijven staan: rating C of D, en de kandidaat over het mediterrane voedingspatroon en sarcopenie (PMID 42902420).
- Ronde 2 november (PR #99): geen wijziging, alleen het rapport.

## Versie

172 records (171 + het cafeïnerecord). `LIBRARY_LAST_UPDATED` 2026-11-12, `EVIDENCE_PUBLICATION_VERSION` 2026.11.12. Er is geen reviewer, reviewdatum of akkoord namens Roberto ingevuld.
