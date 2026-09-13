# OpenCode Health Leeslaag — Batch 2 Handoff 14-09-2026

## Samenvatting

Batch 2 van 15 training-records toegevoegd aan `src/data/leeslaag/training.ts` op branch `opencode/health-leeslaag-batch2-20260914` vanaf actuele `origin/main` (d6bc7c8934dc37f19238d92d4d9dbb22f1c6ea1c).

## Commit-gegevens

- **Branch**: `opencode/health-leeslaag-batch2-20260914`
- **Commit-SHA**: `c854a90`
- **Basis-SHA**: `d6bc7c8934dc37f19238d92d4d9dbb22f1c6ea1c` (origin/main)
- **Gewijzigd bestand**: `src/data/leeslaag/training.ts` (+330 regels)

## 15 toegevoegde training-records

| # | Slug | PlainTitle (nl) | Bron |
|---|------|-----------------|------|
| 1 | gelijktijdige-duur-en-krachttraining | Cardio en krachttraining combineren: effect op spiergroei en kracht | Schumann et al. 2022, Sports Med, 10.1007/s40279-021-01587-7 |
| 2 | krachttraining-bij-vrouwen | Krachttraining bij vrouwen: kracht en spiergroei | Hagstrom et al. 2020, Sports Med, 10.1007/s40279-019-01247-x |
| 3 | moderatoren-krachtwinst-hypertrofie | Welke factoren bepalen krachttrainingsresultaat? | Polito et al. 2021, J Sports Sci, 10.1080/02640414.2021.1924978 |
| 4 | moderatoren-krachttraining-jonge-vrouwen | Moderatoren van krachttraining bij gezonde jonge vrouwen | Molinari et al. 2024, J Strength Cond Res, 10.1519/JSC.0000000000004666 |
| 5 | supersets-versus-traditionele-krachttraining | Supersets versus traditionele sets: tijdsefficiëntie en resultaten | Zhang et al. 2025, Sports Med, 10.1007/s40279-025-02176-8 |
| 6 | oefeninterventies-blessurepreventie | Effectiviteit van oefenprogramma's tegen sportblessures | Lauersen et al. 2014, Br J Sports Med, 10.1136/bjsports-2013-092538 |
| 7 | krachttraining-dosisafhankelijke-blessurepreventie | Krachttraining als dosisafhankelijke blessurepreventie | Lauersen et al. 2018, Br J Sports Med, 10.1136/bjsports-2018-099078 |
| 8 | volume-nordic-hamstring-oefening | Hoeveel Nordic hamstring oefening voor kracht en spierarchitectuur? | Cuthbert et al. 2020, Sports Med, 10.1007/s40279-019-01178-7 |
| 9 | excentrische-training-hamstringblessures | Excentrische training tegen hamstringblessures: compliance is cruciaal | Goode et al. 2015, Br J Sports Med, 10.1136/bjsports-2014-093466 |
| 10 | dosering-statisch-rekken-lenigheid | Optimale dosering statisch rekken voor bewegingsuitslag | Ingram et al. 2025, Sports Med, 10.1007/s40279-024-02143-9 |
| 11 | langdurig-statisch-rekken-spierstijfheid | Langdurig statisch rekken verlaagt spierstijfheid | Takeuchi et al. 2023, Scand J Med Sci Sports, 10.1111/sms.14402 |
| 12 | foam-rolling-in-combinatie-met-rekken | Foam rolling gecombineerd met rekken: geen extra lenigheidswinst | Konrad et al. 2021, J Sports Sci Med, 10.52082/jssm.2021.535 |
| 13 | statisch-stretchen-prestatie-metabolisch | Statisch strekken vóór inspanning: effect op kracht en explosieve prestatie | Simic et al. 2013, Scand J Med Sci Sports, 10.1111/j.1600-0838.2012.01444.x |
| 14 | warming-up-en-prestatie-meta-analyse | Warming-up verbetert fysieke prestatie in 79% van criteria | Fradkin et al. 2010, J Strength Cond Res, 10.1519/JSC.0b013e3181c643a0 |
| 15 | strechen-en-blessurepreventie | Stretchen voorkomt geen sportblessures | Thacker et al. 2004, Med Sci Sports Exerc, 10.1249/01.mss.0000117134.83018.f7 |

Alle velden (plainTitle, verdict, forWhom, scale, caveat) in NL en EN, gebaseerd op abstracts van primaire publicaties. Geen gezondheidsclaims, geen verzonnen cijfers.

## Testresultaten

| Check | Resultaat |
|-------|-----------|
| `npx tsc --noEmit` | ✓ passed |
| `npm run lint` | ✓ passed (2 pre-existing warnings) |
| `npm run test` | ✓ 28 files / 199 tests passed |
| `npm run build` | ✓ passed (371 static pages) |
| `git diff --check` | ✓ no issues |

## Stand van zaken na batch 2

### Training (totaal 81 studies)
- **Met leeslaag**: 30 (37,0%) — 15 batch 1 + 15 batch 2
- **Zonder leeslaag**: 51 (63,0%)

### Voeding (totaal 31 studies)
- **Met leeslaag**: 0 (0%)
- **Zonder leeslaag**: 31 (100%)

### Overige pijlers (mentaal, prestatie, herstel)
- **Met leeslaag**: 0
- **Totaal studies bibliotheek**: 164

## Resterende training-records (51)

Volgende batches: studies100.ts training studies (49) + studies-reza-pr2.ts training studies (2 overgebleven: oefening-botdichtheid-postmenopauzale-vrouwen, progressieve-krachttraining-ouderen-fysiek-functioneren)

## Opmerkingen uit handoff / PR-opmerkingen

| Opmerking | Status |
|-----------|--------|
| Nieuwe branch vanaf actuele origin/main | ✓ Opgelost (d6bc7c8) |
| Alleen leeslaag data wijzigen, geen UI/tests/actualiteit | ✓ Opgelost |
| Geen gezondheidsclaims, geen verzonnen cijfers | ✓ Opgelost |
| Regressietest: bestaande records niet verdwenen | ✓ Opgelost (199 tests passen, integriteit.test.ts) |
| Regressietest: nieuwe records hebben alle 5 velden in beide talen | ✓ Opgelost (typescript strict type checking) |
| Commit en push, geen merge naar main | ✓ Opgelost |
| Handoff document met basis-SHA, eind-SHA, slugs, bronnen, testtellingen | ✓ Dit document |

## Blokkerende zaken

Geen. Alle kwaliteitstests groen, branch klaar voor review.