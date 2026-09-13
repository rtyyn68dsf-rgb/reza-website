/**
 * Leeslaag — pijler "training". Zie index.ts en
 * docs/opdracht-evidence-leeslaag.md voor de regels. Sleutel = de `slug`
 * van de studie in studies.ts / studies100.ts / studies-reza-pr2.ts.
 */
import type { LeeslaagMap } from "./index";

export const leeslaagTraining: LeeslaagMap = {
  "acsm-position-stand-krachttraining": {
    plainTitle: {
      nl: "ACSM-standpunt over krachttraining voor spierfunctie en groei",
      en: "ACSM position stand on resistance training for muscle function and growth",
    },
    verdict: {
      nl: "Krachttraining verbeterde kracht, spiergroei, vermogen, uithouding, contractiesnelheid, loopsnelheid, balans en fysieke functie. Voor kracht: zwaardere belasting (≥80% 1RM), volledige bewegingsuitslag, 2-3 sets, begin van sessie, ≥2x/week. Voor hypertrofie: hoger volume (≥10 sets/week) en excentrische overbelasting. Trainen tot falen, materiaaltype, periodisering beïnvloedden resultaten niet consistent.",
      en: "Resistance training improved strength, hypertrophy, power, endurance, contraction velocity, gait speed, balance, and physical function. For strength: heavier loads (≥80% 1RM), full range of motion, 2-3 sets, start of session, ≥2x/week. For hypertrophy: higher volume (≥10 sets/week) and eccentric overload. Training to failure, equipment type, periodization did not consistently affect outcomes.",
    },
    forWhom: {
      nl: "Gezonde volwassenen ≥18 jaar, alle trainingsstatussen, beide geslachten.",
      en: "Healthy adults ≥18 years, all training statuses, both sexes.",
    },
    scale: {
      nl: "Overzicht van 137 systematische reviews met >30.000 deelnemers.",
      en: "Overview of 137 systematic reviews with >30,000 participants.",
    },
    caveat: {
      nl: "Position stand, geen nieuwe meta-analyse; aanbevelingen gebaseerd op bestaande reviews. Deels vervangt ACSM-standpunt van 2009.",
      en: "Position stand, not a new meta-analysis; recommendations based on existing reviews. Partly supersedes 2009 ACSM position stand.",
    },
  },
  "dosis-respons-trainingsvolume-spiermassa": {
    plainTitle: {
      nl: "Hoeveel wekelijkse sets leveren de meeste spiergroei op",
      en: "How many weekly sets produce the most muscle growth",
    },
    verdict: {
      nl: "Meer wekelijkse sets per spiergroep gaven meer spiergroei. Elk extra set voegde 0,37% groei toe. Verschil tussen hoger en lager volume was 3,9%. Trend naar meer groei bij 10+ sets per week (P=0,074). Analyse omvatte 34 behandelgroepen uit 15 studies.",
      en: "More weekly sets per muscle group produced more muscle growth. Each additional set added 0.37% growth. Difference between higher and lower volume was 3.9%. Trend toward more growth at 10+ sets/week (P=0.074). Analysis included 34 treatment groups from 15 studies.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, gemengde trainingsstatus.",
      en: "Healthy adults, mixed training status.",
    },
    scale: {
      nl: "15 studies, 34 behandelgroepen.",
      en: "15 studies, 34 treatment groups.",
    },
    caveat: {
      nl: "Merendeel ongetrainde deelnemers; heterogeniteit in protocollen; trend voor 10+ sets niet significant.",
      en: "Mostly untrained participants; protocol heterogeneity; trend for 10+ sets not significant.",
    },
  },
  "dosis-respons-krachttraining-volume-frequentie": {
    plainTitle: {
      nl: "Dosis-respons van wekelijkse sets en frequentie op spiergroei en kracht",
      en: "Dose-response of weekly sets and frequency on muscle growth and strength",
    },
    verdict: {
      nl: "Volume en frequentie hebben unieke dosis-responsrelaties met hypertrofie en kracht. Volume toonde afnemende meeropbrengst voor beide; kracht had duidelijker afvlakking. Frequentie had effect op kracht (met afnemende opbrengst), maar niet consistent op hypertrofie. Analyse van 67 studies, 2058 deelnemers (gemiddelde leeftijd 25 jaar, 79% mannen).",
      en: "Volume and frequency have unique dose-response relationships with hypertrophy and strength. Volume showed diminishing returns for both; strength had more pronounced flattening. Frequency affected strength (with diminishing returns) but not consistently hypertrophy. Analysis of 67 studies, 2058 participants (mean age 25 years, 79% men).",
    },
    forWhom: {
      nl: "Gezonde volwassenen, gemiddelde leeftijd 25 jaar, 79% mannen, 21% vrouwen, merendeels ongetraind tot recreatief getraind.",
      en: "Healthy adults, mean age 25 years, 79% men, 21% women, mostly untrained to recreationally trained.",
    },
    scale: {
      nl: "67 studies, 2058 deelnemers.",
      en: "67 studies, 2058 participants.",
    },
    caveat: {
      nl: "Merendeel ongetrainde, jonge deelnemers; 'fractionele' setquantificatie methode gebruikt; geen zeer getrainde personen.",
      en: "Mostly untrained, young participants; 'fractional' set quantification method used; no highly trained individuals.",
    },
  },
  "trainingsfrequentie-spierhypertrofie": {
    plainTitle: {
      nl: "Hoe vaak per week een spier trainen voor maximale groei",
      en: "How often per week to train a muscle for maximum growth",
    },
    verdict: {
      nl: "Hogere frequentie (2-3x/week) gaf meer spiergroei dan lagere (1x/week) met effectgrootte 0,49 vs 0,30. Bij volume-gematchte studies kon geen betrouwbaar verschil worden aangetoond. 10 studies geanalyseerd. Training twee keer per week superieur aan een keer; drie keer per week onzeker of beter.",
      en: "Higher frequency (2-3x/week) produced more hypertrophy than lower (1x/week) with effect size 0.49 vs 0.30. In volume-equated studies no reliable difference was found. 10 studies analyzed. Training twice weekly superior to once; three times weekly uncertain if better.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, gemengde leeftijd en trainingsstatus.",
      en: "Healthy adults, mixed age and training status.",
    },
    scale: {
      nl: "10 studies.",
      en: "10 studies.",
    },
    caveat: {
      nl: "Slechts 10 studies; volume-gematchte analyses onvoldoende data; of 3x beter is dan 2x onbekend.",
      en: "Only 10 studies; volume-equated analyses insufficient data; whether 3x better than 2x unknown.",
    },
  },
  "trainingsfrequentie-optimum-hypertrofie": {
    plainTitle: {
      nl: "Frequentie maakt weinig uit voor spiergroei bij gelijk volume",
      en: "Frequency matters little for muscle growth when volume is matched",
    },
    verdict: {
      nl: "Bij gelijk volume geen significant verschil in spiergroei tussen frequenties. Ook niet voor getrainde personen, boven- of onderlichaam. Meta-regressie van niet-volume-gematchte studies toonde wel een modest effect van hogere frequentie. 25 studies geïncludeerd.",
      en: "With matched volume no significant difference in hypertrophy between frequencies. Also not for trained individuals, upper or lower body. Meta-regression of non-volume-equated studies showed a modest effect of higher frequency. 25 studies included.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, zowel ongetraind als getraind.",
      en: "Healthy adults, both untrained and trained.",
    },
    scale: {
      nl: "25 studies.",
      en: "25 studies.",
    },
    caveat: {
      nl: "Effect van frequentie verdwijnt bijna volledig bij gelijk volume; meerderheid studies ongetraind.",
      en: "Frequency effect nearly disappears with matched volume; majority of studies untrained.",
    },
  },
  "trainen-tot-spierfalen-kracht-hypertrofie": {
    plainTitle: {
      nl: "Trainen tot spierfalen nodig voor kracht en spiergroei?",
      en: "Is training to failure needed for strength and hypertrophy?",
    },
    verdict: {
      nl: "Geen significant verschil tussen trainen tot falen en niet tot falen voor kracht (ES -0,09) of hypertrofie (ES 0,22). Bij niet-gelijk volume was niet-falen beter voor kracht (ES -0,32). Bij getrainde personen was falen wel beter voor hypertrofie (ES 0,15). 15 studies, alle jonge volwassenen.",
      en: "No significant difference between training to failure vs not for strength (ES -0.09) or hypertrophy (ES 0.22). With non-equated volume non-failure better for strength (ES -0.32). In trained individuals failure better for hypertrophy (ES 0.15). 15 studies, all young adults.",
    },
    forWhom: {
      nl: "Jonge volwassenen, gemengde trainingsstatus.",
      en: "Young adults, mixed training status.",
    },
    scale: {
      nl: "15 studies.",
      en: "15 studies.",
    },
    caveat: {
      nl: "Alle deelnemers jonge volwassenen; weinig getrainde personen; generaliseerbaarheid naar ouderen onbekend.",
      en: "All participants young adults; few trained individuals; generalizability to older adults unknown.",
    },
  },
  "afstand-tot-spierfalen-hypertrofie": {
    plainTitle: {
      nl: "Hoe dicht bij spierfalen moet je trainen voor spiergroei?",
      en: "How close to failure must you train for muscle growth?",
    },
    verdict: {
      nl: "Triviaal voordeel voor trainen tot setfalen vs niet-falen voor hypertrofie (ES 0,19, p=0,045), maar niet voor momentaire spierfalen (ES 0,12, p=0,343). Hogere snelheidsverliesdrempels (>25%) niet beter dan matige (20-25%) (ES 0,08, p=0,529). 15 studies, gezonde volwassenen.",
      en: "Trivial advantage for training to set failure vs non-failure for hypertrophy (ES 0.19, p=0.045), but not for momentary failure (ES 0.12, p=0.343). Higher velocity loss thresholds (>25%) not better than moderate (20-25%) (ES 0.08, p=0.529). 15 studies, healthy adults.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, alle leeftijden en trainingservaring.",
      en: "Healthy adults, all ages and training experience.",
    },
    scale: {
      nl: "15 studies.",
      en: "15 studies.",
    },
    caveat: {
      nl: "Geen consensusdefinitie van 'falen'; lage statistische kracht in subgroepen; RIR-schattingen onzeker.",
      en: "No consensus definition of 'failure'; low statistical power in subgroups; RIR estimates uncertain.",
    },
  },
  "dosis-respons-afstand-tot-falen": {
    plainTitle: {
      nl: "Dosis-respons van afstand tot falen op kracht en spiergroei",
      en: "Dose-response of proximity to failure on strength and muscle growth",
    },
    verdict: {
      nl: "Krachtswinst was gelijk over een breed bereik van RIR. Spiergroei nam toe naarmate sets dichter bij falen werden beëindigd. Beste modellen toonden afnemende meeropbrengst. Analyse van meerdere meta-regressies, gecorrigeerd voor belasting, volume-equating, interventieduur en trainingsstatus.",
      en: "Strength gains were similar across a wide range of RIR. Muscle hypertrophy increased as sets were terminated closer to failure. Best-fit models showed diminishing returns. Analysis of multiple meta-regressions, adjusted for load, volume-equating, intervention duration, and training status.",
    },
    forWhom: {
      nl: "Volwassenen die krachttraining doen, gemengde trainingsstatus.",
      en: "Adults undergoing resistance training, mixed training status.",
    },
    scale: {
      nl: "Meerdere studies in meta-regressieanalyse.",
      en: "Multiple studies in meta-regression analysis.",
    },
    caveat: {
      nl: "RIR-waarden geschat op basis van studieomschrijvingen; onzekerheid in schatting; geen risk-of-bias-beoordeling.",
      en: "RIR values estimated from study descriptions; uncertainty in estimation; no risk-of-bias assessment.",
    },
  },
  "trainen-tot-falen-kracht-hypertrofie-vermogen": {
    plainTitle: {
      nl: "Tweede meta-analyse: trainen tot falen versus niet voor kracht, groei, vermogen",
      en: "Second meta-analysis: training to failure vs not for strength, growth, power",
    },
    verdict: {
      nl: "Geen verschil in maximale kracht (SMD -0,08, p=0,642). Hypertrofie: falen beter (SMD 0,75, p=0,005), maar bij gelijk volume geen verschil. Vermogen: geen verschil (SMD -0,20, p=0,239), maar bij niet-gelijk volume was niet-falen beter (SMD -0,61, p=0,025). 13 studies, volwassenen, interventie ≥6 weken.",
      en: "No difference in maximal strength (SMD -0.08, p=0.642). Hypertrophy: failure better (SMD 0.75, p=0.005), but no difference with equated volume. Power: no difference (SMD -0.20, p=0.239), but with non-equated volume non-failure better (SMD -0.61, p=0.025). 13 studies, adults, intervention ≥6 weeks.",
    },
    forWhom: {
      nl: "Volwassenen, gemengde trainingsstatus.",
      en: "Adults, mixed training status.",
    },
    scale: {
      nl: "13 studies.",
      en: "13 studies.",
    },
    caveat: {
      nl: "Resultaat hypertrofie (falen beter) verdween bij gelijk volume; kleine steekproef; heterogeniteit.",
      en: "Hypertrophy result (failure better) disappeared with equated volume; small sample; heterogeneity.",
    },
  },
  "hypertrofie-krachtwinst-gelijk-volume-belasting": {
    plainTitle: {
      nl: "Lichte en zware gewichten geven gelijke spiergroei bij gelijk volume",
      en: "Light and heavy weights give equal muscle growth at matched volume",
    },
    verdict: {
      nl: "Bij gelijk volume-load (sets × reps × gewicht) geen verschil in hypertrofie tussen zeer lage, lage, matige en hoge belasting. Voor 1RM-kracht was hoge belasting superieur aan lage en matige; matige beter dan lage. Zeer lage en lage belasting vergelijkbaar.",
      en: "With matched volume load no hypertrophy difference between very low, low, moderate, and high loads. For 1RM strength high load superior to low and moderate; moderate better than low. Very low and low loads similar.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, diverse belastingzones.",
      en: "Healthy adults, various load zones.",
    },
    scale: {
      nl: "Meerdere studies in meta-analyse.",
      en: "Multiple studies in meta-analysis.",
    },
    caveat: {
      nl: "Alleen studies die tot falen trainden; merendeel ongetraind; korte interventies.",
      en: "Only studies training to failure; mostly untrained; short interventions.",
    },
  },
  "herhalingsduur-spierhypertrofie": {
    plainTitle: {
      nl: "Herhalingstempo maakt weinig uit voor spiergroei",
      en: "Repetition tempo matters little for muscle growth",
    },
    verdict: {
      nl: "Hypertrofie-uitkomsten vergelijkbaar bij herhalingsduur van 0,5 tot 8 seconden. Zeer langzame tempo's (>10s) mogelijk minder effectief, maar onvoldoende data. 8 studies geanalyseerd, alle trainden tot falen.",
      en: "Hypertrophy outcomes similar with repetition durations of 0.5 to 8 seconds. Very slow tempos (>10s) possibly less effective, but insufficient data. 8 studies analyzed, all trained to failure.",
    },
    forWhom: {
      nl: "Gezonde volwassenen die tot falen trainden.",
      en: "Healthy adults who trained to failure.",
    },
    scale: {
      nl: "8 studies.",
      en: "8 studies.",
    },
    caveat: {
      nl: "Alle studies tot falen; geen data over niet-falen training; zeer langzame tempo's onvoldoende onderzocht.",
      en: "All studies to failure; no data on non-failure training; very slow tempos insufficiently studied.",
    },
  },
  "periodisering-gelijk-trainingsvolume": {
    plainTitle: {
      nl: "Periodisering geeft extra krachtwinst, geen extra spiergroei bij gelijk volume",
      en: "Periodization gives extra strength gain, no extra muscle growth at matched volume",
    },
    verdict: {
      nl: "Periodisering was beter voor 1RM-kracht (ES 0,31, p=0,02) dan niet-geperiodiseerde training. Geen verschil in hypertrofie (ES 0,13, p=0,27). Ongepaundeerde periodisering beter dan lineaire voor kracht (ES 0,31, p=0,04). 35 studies geïncludeerd.",
      en: "Periodization better for 1RM strength (ES 0.31, p=0.02) than non-periodized training. No hypertrophy difference (ES 0.13, p=0.27). Undulating better than linear for strength (ES 0.31, p=0.04). 35 studies included.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, diverse trainingsstatussen.",
      en: "Healthy adults, various training statuses.",
    },
    scale: {
      nl: "35 studies.",
      en: "35 studies.",
    },
    caveat: {
      nl: "Enkel kracht en hypertrofie gemeten; weinig studies voor andere periodiseringsmodellen; kwaliteit studies niet formeel beoordeeld.",
      en: "Only strength and hypertrophy measured; few studies for other periodization models; study quality not formally assessed.",
    },
  },
  "split-versus-fullbody-training": {
    plainTitle: {
      nl: "Split- of full-bodytraining: verschil in kracht en spiergroei?",
      en: "Split or full-body training: difference in strength and muscle growth?",
    },
    verdict: {
      nl: "Geen significant verschil in kracht (bench press MD 1,19, p=0,34; onderlichaam MD 2,47, p=0,29) of hypertrofie (ellextensoren MD 0,30, p=0,84; ellflexoren MD 0,17, p=0,91; vastus lateralis MD -0,08, p=0,93; LBM MD -0,07, p=0,92) tussen split en full-body bij gelijk volume. 14 studies, 392 deelnemers.",
      en: "No significant difference in strength (bench press MD 1.19, p=0.34; lower body MD 2.47, p=0.29) or hypertrophy (elbow extensors MD 0.30, p=0.84; elbow flexors MD 0.17, p=0.91; vastus lateralis MD -0.08, p=0.93; LBM MD -0.07, p=0.92) between split and full-body at matched volume. 14 studies, 392 participants.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, zowel ongetraind als getraind.",
      en: "Healthy adults, both untrained and trained.",
    },
    scale: {
      nl: "14 studies, 392 deelnemers.",
      en: "14 studies, 392 participants.",
    },
    caveat: {
      nl: "Andere trainingsvariabelen (zoals frequentie) niet gelijk tussen groepen; merendeel studies 4-12 weken.",
      en: "Other training variables (e.g., frequency) not matched between groups; most studies 4-12 weeks.",
    },
  },
  "velocity-loss-thresholds-krachttraining": {
    plainTitle: {
      nl: "Snelheidsverliesdrempels: effect op kracht, hypertrofie, sprong, sprint",
      en: "Velocity loss thresholds: effect on strength, hypertrophy, jump, sprint",
    },
    verdict: {
      nl: "Snelheidsverliesdrempel beïnvloedt niet kracht en spieruithouding. Hogere drempels superieur voor hypertrofie, lagere voor sprong, sprint en snelheid bij submaximale belasting. Gekwalificeerde relatie tussen VL en acute vermoeidheid. Oefening, belasting en individuele kenmerken modelleren effecten.",
      en: "Velocity loss threshold does not affect strength and muscle endurance. Higher thresholds superior for hypertrophy, lower for jump, sprint, and velocity against submaximal loads. Graded relationship between VL and acute fatigue. Exercise, load, and individual traits modulate effects.",
    },
    forWhom: {
      nl: "Volwassenen, geen sporters, gemengde trainingsstatus.",
      en: "Adults, no athletes, mixed training status.",
    },
    scale: {
      nl: "Meerdere studies in systematische review en meta-analyse.",
      en: "Multiple studies in systematic review and meta-analysis.",
    },
    caveat: {
      nl: "Heterogeniteit in oefening, belasting, trainingsduur; niet alle studies steunen conclusies; trainingsstatus en oefenkeuze modereren effecten.",
      en: "Heterogeneity in exercise, load, training duration; not all studies support conclusions; training status and exercise choice moderate effects.",
    },
  },
  "excentrisch-versus-concentrisch-hypertrofie": {
    plainTitle: {
      nl: "Excentrische versus concentrische spieracties voor hypertrofie",
      en: "Eccentric versus concentric muscle actions for hypertrophy",
    },
    verdict: {
      nl: "Geen statistisch significant verschil in hypertrofie tussen excentrische en concentrische acties (ES 0,285, 95% BI -0,131 tot 0,701, p=0,179). Subgroep: excentrisch beter voor bovenlichaamspieren (p=0,018), interventies ≤8 weken (p=0,046), spierdikte-metingen (p=0,035), isokinetische contracties (p=0,025). 26 studies, 682 deelnemers.",
      en: "No statistically significant hypertrophy difference between eccentric and concentric actions (ES 0.285, 95% CI -0.131 to 0.701, p=0.179). Subgroup: eccentric better for upper limb muscles (p=0.018), interventions ≤8 weeks (p=0.046), muscle thickness measures (p=0.035), isokinetic contractions (p=0.025). 26 studies, 682 participants.",
    },
    forWhom: {
      nl: "Schijnbaar gezonde volwassenen, 18-59 jaar en ≥60 jaar.",
      en: "Apparently healthy adults, 18-59 years and ≥60 years.",
    },
    scale: {
      nl: "26 studies, 682 deelnemers in meta-analyse.",
      en: "26 studies, 682 participants in meta-analysis.",
    },
    caveat: {
      nl: "Zeer lage bewijskwaliteit (GRADE); hoge heterogeniteit (I² 84,4%); alleen gerandomiseerde/gecontroleerde trials; geen data over krachtuitkomsten in abstract.",
      en: "Very low evidence quality (GRADE); high heterogeneity (I² 84.4%); only randomized/controlled trials; no strength outcome data in abstract.",
    },
  },
  "gelijktijdige-duur-en-krachttraining": {
    plainTitle: {
      nl: "Cardio en krachttraining combineren: effect op spiergroei en kracht",
      en: "Combining cardio and strength training: effect on muscle growth and strength",
    },
    verdict: {
      nl: "Gelijktijdige cardio- en krachttraining belemmerde spierhypertrofie en maximale kracht niet ten opzichte van krachttraining alleen (SMD hypertrofie -0,01, p=0,919; SMD maximale kracht -0,06, p=0,446). Explosieve kracht was wel iets lager (SMD -0,28, p=0,007), met name als cardio en kracht in dezelfde sessie plaatsvonden. 43 studies, 1090 deelnemers.",
      en: "Concurrent aerobic and strength training did not compromise muscle hypertrophy or maximal strength vs strength alone (SMD hypertrophy -0.01, p=0.919; SMD maximal strength -0.06, p=0.446). Explosive strength was slightly lower (SMD -0.28, p=0.007), especially when cardio and strength were in the same session. 43 studies, 1090 participants.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, alle leeftijden, beide geslachten, ongetraind en actief.",
      en: "Healthy adults, all ages, both sexes, untrained and active.",
    },
    scale: {
      nl: "43 studies, 1090 deelnemers.",
      en: "43 studies, 1090 participants.",
    },
    caveat: {
      nl: "Merendeel studies kortere interventies; explosieve krachtvermindering alleen bij dezelfde sessie; geen data over zeer getrainde sporters.",
      en: "Mostly shorter interventions; explosive strength reduction only with same session; no data on highly trained athletes.",
    },
  },
  "krachttraining-bij-vrouwen": {
    plainTitle: {
      nl: "Krachttraining bij vrouwen: kracht en spiergroei",
      en: "Strength training in women: strength and muscle growth",
    },
    verdict: {
      nl: "Vrouwen boikten grote krachtwinst: bovenlichaam Hedges' g 1,70 (na trim-and-fill 1,07), onderlichaam 1,40 (na trim-and-fill 0,52). Spierhypertrofie medium effect g=0,52. Trainingsfrequentie en -volume modereerden kracht, niet hypertrofie. 24 studies geïncludeerd.",
      en: "Women showed large strength gains: upper body Hedges' g 1.70 (after trim-and-fill 1.07), lower body 1.40 (after trim-and-fill 0.52). Hypertrophy medium effect g=0.52. Training frequency and volume moderated strength, not hypertrophy. 24 studies included.",
    },
    forWhom: {
      nl: "Volwassen vrouwen, gemengde trainingsstatus.",
      en: "Adult women, mixed training status.",
    },
    scale: {
      nl: "24 studies.",
      en: "24 studies.",
    },
    caveat: {
      nl: "Publicatiebias gecorrigeerd met trim-and-fill; meerderheid ongetraind; geen data over perimenopauzale vrouwen.",
      en: "Publication bias corrected with trim-and-fill; majority untrained; no data on perimenopausal women.",
    },
  },
  "moderatoren-krachtwinst-hypertrofie": {
    plainTitle: {
      nl: "Welke factoren bepalen krachttrainingsresultaat?",
      en: "Which factors determine strength training results?",
    },
    verdict: {
      nl: "Effectgroottes voor kracht en spiermassa significant voor alle moderatoren bij ongetrainde jongeren (YG) en ouderen (OG), behalve spiermassa in YG bij <3 sets/oefening. Krachtswinst groter in niet-geperiodiseerde vs geperiodiseerde training (YG ES 1,72 vs 1,05; OG 1,40 vs 0,74). Bij ouderen: niet-falen beter dan falen (ES 1,35 vs 0,96), 3 sets beter dan >3 (1,30 vs 0,90), ≥3 dagen/week beter (1,70 vs 0,78), ≥12 weken beter (1,48 vs 0,92). Spiermassa in OG beter bij ≥3 dagen/week (0,50 vs 0,25).",
      en: "Effect sizes for strength and muscle mass significant for all moderators in untrained young (YG) and older (OG) adults, except muscle mass in YG with <3 sets/exercise. Strength gains greater in non-periodized vs periodized (YG ES 1.72 vs 1.05; OG 1.40 vs 0.74). In older adults: non-failure better than failure (ES 1.35 vs 0.96), 3 sets better than >3 (1.30 vs 0.90), ≥3 days/week better (1.70 vs 0.78), ≥12 weeks better (1.48 vs 0.92). Muscle mass in OG better at ≥3 days/week (0.50 vs 0.25).",
    },
    forWhom: {
      nl: "Ongetrainde jongere en oudere volwassenen.",
      en: "Untrained younger and older adults.",
    },
    scale: {
      nl: "Meerdere RCT's in meta-analyse.",
      en: "Multiple RCTs in meta-analysis.",
    },
    caveat: {
      nl: "Alleen RCT's; spiermassa in jongeren niet gemodereerd; heterogeniteit in protocollen.",
      en: "Only RCTs; muscle mass not moderated in younger adults; protocol heterogeneity.",
    },
  },
  "moderatoren-krachttraining-jonge-vrouwen": {
    plainTitle: {
      nl: "Moderatoren van krachttraining bij gezonde jonge vrouwen",
      en: "Moderators of strength training in healthy young women",
    },
    verdict: {
      nl: "Krachttraining verbeterde vetvrije massa/hypertrofie (SMD 0,4) en spierkracht (SMD 1,2) significant. Meer sessies associeerde met meer hypertrofie (β=0,01, p=0,009). Hogere wekelijkse volume trend naar meer kracht (β=0,01, p=0,053). Spiervermogen verbeterde ongeacht voorschrift. 40 studies, n=1312.",
      en: "Resistance training significantly improved lean mass/hypertrophy (SMD 0.4) and strength (SMD 1.2). More sessions associated with more hypertrophy (β=0.01, p=0.009). Higher weekly volume trend toward more strength (β=0.01, p=0.053). Muscle power improved regardless of prescription. 40 studies, n=1312.",
    },
    forWhom: {
      nl: "Gezonde jonge vrouwen 18-35 jaar.",
      en: "Healthy young women 18-35 years.",
    },
    scale: {
      nl: "40 studies, 1312 deelnemers.",
      en: "40 studies, 1312 participants.",
    },
    caveat: {
      nl: "Alleen jonge vrouwen 18-35; merendeel studies kleine steekproeven; hormonale anticonceptie niet altijd gecontroleerd.",
      en: "Only young women 18-35; mostly small samples; hormonal contraception not always controlled.",
    },
  },
  "supersets-versus-traditionele-krachttraining": {
    plainTitle: {
      nl: "Supersets versus traditionele sets: tijdsefficiëntie en resultaten",
      en: "Supersets vs traditional sets: time efficiency and results",
    },
    verdict: {
      nl: "Supersets gaven vergelijkbare chronische aanpassingen in maximaal kracht (SMD 0,10, p=0,36), krachuithouding (SMD 0,07, p=0,81) en hypertrofie (SMD -0,05, p=0,87) als traditionele sets. Sessieduur korter, trainings-efficiëntie hoger (SMD 1,74, p=0,01). Agonist-antagonist supersets behielden volume beter. 19 studies, 313 deelnemers.",
      en: "Supersets produced comparable chronic adaptations in maximal strength (SMD 0.10, p=0.36), strength endurance (SMD 0.07, p=0.81) and hypertrophy (SMD -0.05, p=0.87) as traditional sets. Session duration shorter, training efficiency higher (SMD 1.74, p=0.01). Agonist-antagonist supersets preserved volume better. 19 studies, 313 participants.",
    },
    forWhom: {
      nl: "Volwassenen, gemengde trainingsstatus.",
      en: "Adults, mixed training status.",
    },
    scale: {
      nl: "19 studies, 313 deelnemers.",
      en: "19 studies, 313 participants.",
    },
    caveat: {
      nl: "Slechts 3 studies maakten chronische uitkomsten; meeste studies acute effecten; kleine steekproeven per subgroep.",
      en: "Only 3 studies measured chronic outcomes; most studies acute effects; small subgroup samples.",
    },
  },
  "oefeninterventies-blessurepreventie": {
    plainTitle: {
      nl: "Effectiviteit van oefenprogramma's tegen sportblessures",
      en: "Effectiveness of exercise programmes to prevent sports injuries",
    },
    verdict: {
      nl: "Oefenprogramma's verlaagden sportblessurerisico. Krachttraining meest effectief (RR 0,315), proprioceptie (RR 0,550), meervoudige interventies (RR 0,655). Rekken geen effect (RR 0,963). Acute blessures RR 0,647, overbelasting RR 0,527. 25 trials, 26.610 deelnemers, 3464 blessures.",
      en: "Exercise programmes reduced sports injury risk. Strength training most effective (RR 0.315), proprioception (RR 0.550), multiple interventions (RR 0.655). Stretching no effect (RR 0.963). Acute injuries RR 0.647, overuse RR 0.527. 25 trials, 26,610 participants, 3464 injuries.",
    },
    forWhom: {
      nl: "Sportbeoefenaars, diverse leeftijden en sportsoorten.",
      en: "Athletes, various ages and sports.",
    },
    scale: {
      nl: "25 RCT's, 26.610 deelnemers, 3464 blessures.",
      en: "25 RCTs, 26,610 participants, 3464 injuries.",
    },
    caveat: {
      nl: "Heterogene effectschatting; rekken alleen 3 studies; krachttraining 4 studies; cluster-gecorrigeerde analyses.",
      en: "Heterogeneous effect estimate; stretching only 3 studies; strength training 4 studies; cluster-adjusted analyses.",
    },
  },
  "krachttraining-dosisafhankelijke-blessurepreventie": {
    plainTitle: {
      nl: "Krachttraining als dosisafhankelijke blessurepreventie",
      en: "Strength training as dose-dependent injury prevention",
    },
    verdict: {
      nl: "Krachttraining verminderde acute en overbelastingsblessures (RR 0,338). 10% meer wekelijkse volume verminderde blessure risico met >4 procentpunten. Intensiteit ook significant geassocieerd. 6 studies, 7738 deelnemers (12-40 jaar), 177 blessures.",
      en: "Strength training reduced acute and overuse injuries (RR 0.338). 10% more weekly volume reduced injury risk by >4 percentage points. Intensity also significantly associated. 6 studies, 7738 participants (12-40 years), 177 injuries.",
    },
    forWhom: {
      nl: "Sportbeoefenaars 12-40 jaar.",
      en: "Athletes 12-40 years.",
    },
    scale: {
      nl: "6 studies, 7738 deelnemers, 177 blessures.",
      en: "6 studies, 7738 participants, 177 injuries.",
    },
    caveat: {
      nl: "Slechts 6 studies; cluster-gecorrigeerde intentie-te-behandelen analyse; interventieduur niet significant in meta-regressie.",
      en: "Only 6 studies; cluster-adjusted intention-to-treat analysis; intervention duration not significant in meta-regression.",
    },
  },
  "volume-nordic-hamstring-oefening": {
    plainTitle: {
      nl: "Hoeveel Nordic hamstring oefening voor kracht en spierarchitectuur?",
      en: "How much Nordic hamstring exercise for strength and muscle architecture?",
    },
    verdict: {
      nl: "Zowel hoge als lage volume Nordic hamstring oefening gaf zeer grote verbeteringen in excentrische hamstringkracht (g=2,12 vs g=2,28) en biceps femoris fascicle lengte na ≥6 weken. Meta-analyse toonde significante toename in excentrische kracht (SMD 0,68 isokinetisch, 1,11 NHE-test) en fascicle lengte (SMD 0,97). 13 studies, n=589.",
      en: "Both high and low volume Nordic hamstring exercise produced very large improvements in eccentric hamstring strength (g=2.12 vs g=2.28) and biceps femoris fascicle length after ≥6 weeks. Meta-analysis showed significant increase in eccentric strength (SMD 0.68 isokinetic, 1.11 NHE test) and fascicle length (SMD 0.97). 13 studies, n=589.",
    },
    forWhom: {
      nl: "Recreatief actieve tot atleten (voetbal, handbal, basketbal), 10-30 jaar, 82% mannen.",
      en: "Recreationally active to athletes (soccer, handball, basketball), 10-30 years, 82% men.",
    },
    scale: {
      nl: "13 studies, 589 deelnemers.",
      en: "13 studies, 589 participants.",
    },
    caveat: {
      nl: "Heterogeniteit in spierarchitectuur (I² 88%); volume-definities verschillen; compliance in praktijk vaak laag.",
      en: "High heterogeneity in muscle architecture (I² 88%); volume definitions differ; compliance often low in practice.",
    },
  },
  "excentrische-training-hamstringblessures": {
    plainTitle: {
      nl: "Excentrische training tegen hamstringblessures: compliance is cruciaal",
      en: "Eccentric training for hamstring injuries: compliance is crucial",
    },
    verdict: {
      nl: "Intentie-te-behandelen analyse: excentrische training verminderde hamstringblessures niet significant (RR 0,59, 95% BI 0,24-1,44). Maar deelnemers die wel compliant waren hadden significant minder blessures (RR 0,35, 95% BI 0,23-0,55). 4 studies geïncludeerd uit 349.",
      en: "Intention-to-treat analysis: eccentric training did not significantly reduce hamstring injuries (RR 0.59, 95% CI 0.24-1.44). But compliant participants had significant reduction (RR 0.35, 95% CI 0.23-0.55). 4 studies included from 349.",
    },
    forWhom: {
      nl: "Sportbeoefenaars met risico op hamstringblessures.",
      en: "Athletes at risk of hamstring injuries.",
    },
    scale: {
      nl: "4 studies in meta-analyse.",
      en: "4 studies in meta-analysis.",
    },
    caveat: {
      nl: "Zeer weinig studies (4); brede betrouwbaarheidsintervallen bij intentie-te-behandelen; compliance cruciaal voor effect.",
      en: "Very few studies (4); wide CIs in intention-to-treat; compliance crucial for effect.",
    },
  },
  "dosering-statisch-rekken-lenigheid": {
    plainTitle: {
      nl: "Optimale dosering statisch rekken voor bewegingsuitslag",
      en: "Optimal dosing of static stretching for flexibility",
    },
    verdict: {
      nl: "Statisch rekken verbeterde lenigheid: acuut moderat effect (Hedges' g 0,63), chronisch groot effect (g 0,96). Maximale verbetering bij 4 min per sessie (acuut) en 10 min per week (chronisch). Geen extra baat boven deze volumes. Intensiteit, frequentie, leeftijd, geslacht, trainingsstatus modereerden niet. 189 studies, 6654 deelnemers.",
      en: "Static stretching improved flexibility: acute moderate effect (Hedges' g 0.63), chronic large effect (g 0.96). Maximum improvement at 4 min per session (acute) and 10 min per week (chronic). No additional benefit above these volumes. Intensity, frequency, age, sex, training status did not moderate. 189 studies, 6654 participants.",
    },
    forWhom: {
      nl: "Volwassenen ≥18 jaar, alle lenigheidsniveaus.",
      en: "Adults ≥18 years, all flexibility levels.",
    },
    scale: {
      nl: "189 studies, 6654 deelnemers.",
      en: "189 studies, 6654 participants.",
    },
    caveat: {
      nl: "Lenigheid ≠ spierstijfheid; geen effect op fascicle lengte; alleen passive controlecondities.",
      en: "Flexibility ≠ muscle stiffness; no effect on fascicle length; only passive control conditions.",
    },
  },
  "langdurig-statisch-rekken-spierstijfheid": {
    plainTitle: {
      nl: "Langdurig statisch rekken verlaagt spierstijfheid",
      en: "Long-term static stretching reduces muscle stiffness",
    },
    verdict: {
      nl: "Langdurig statisch rekken (3-12 weken) verlaagde spierstijfheid matig (effect size -0,749, p<0,001, I² 56%). Geen verschil tussen geslachten (p=0,131) of meetmethode (p=0,813). Totale rekduur correleerde niet met stijfheidsverandering (p=0,881). 10 studies in meta-analyse.",
      en: "Long-term static stretching (3-12 weeks) reduced muscle stiffness moderately (effect size -0.749, p<0.001, I² 56%). No difference between sexes (p=0.131) or measurement method (p=0.813). Total stretch duration did not correlate with stiffness change (p=0.881). 10 studies in meta-analysis.",
    },
    forWhom: {
      nl: "Gezonde deelnemers, merendeels jong.",
      en: "Healthy participants, mostly young.",
    },
    scale: {
      nl: "10 studies in meta-analyse.",
      en: "10 studies in meta-analysis.",
    },
    caveat: {
      nl: "Andere meta-analyse (Takeuchi 2023a) vond geen significante verandering in spier-pees-eenheid stijfheid; meetmethoden verschillen (ultrasound vs torque-hoek).",
      en: "Another meta-analysis (Takeuchi 2023a) found no significant change in muscle-tendon unit stiffness; measurement methods differ (ultrasound vs torque-angle).",
    },
  },
  "foam-rolling-in-combinatie-met-rekken": {
    plainTitle: {
      nl: "Foam rolling gecombineerd met rekken: geen extra lenigheidswinst",
      en: "Foam rolling combined with stretching: no extra flexibility gain",
    },
    verdict: {
      nl: "Gecombineerde foam rolling en rekken gaf geen grotere lenigheidswinst dan rekken of foam rolling alleen. Mogelijke verzadigingseffect: lenigheid neemt niet verder toe boven een bepaalde drempel. Geen significant voordeel voor prestatieparameters. Foam rolling (30-120s) of rekken voldoende voor warming-up.",
      en: "Combined foam rolling and stretching gave no greater flexibility gain than stretching or foam rolling alone. Possible ceiling effect: flexibility does not increase further beyond a threshold. No significant advantage for performance parameters. Foam rolling (30-120s) or stretching sufficient for warm-up.",
    },
    forWhom: {
      nl: "Gezonde deelnemers, warming-up context.",
      en: "Healthy participants, warm-up context.",
    },
    scale: {
      nl: "Meerdere studies in systematische review en meta-analyse.",
      en: "Multiple studies in systematic review and meta-analysis.",
    },
    caveat: {
      nl: "Alleen acute effecten gemeten; chronische adaptatie niet; verzadigingseffect mogelijke verklaring.",
      en: "Only acute effects measured; chronic adaptation not; ceiling effect possible explanation.",
    },
  },
  "statisch-stretchen-prestatie-metabolisch": {
    plainTitle: {
      nl: "Statisch strekken vóór inspanning: effect op kracht en explosieve prestatie",
      en: "Static stretching before exercise: effect on strength and explosive performance",
    },
    verdict: {
      nl: "Pre-exercise statisch strekken verlaagde maximaal kracht (-5,4%), vermogen (-1,9%) en explosieve prestatie (-2,0%). Effecten niet gerelateerd aan leeftijd, geslacht of fitnessniveau; wel sterker bij isometrische tests en langere strekduur. Kleinste negatieve effecten bij ≤45 seconden per spiergroep. 104 studies, 61 datapunten kracht, 12 vermogen, 57 explosieve prestatie.",
      en: "Pre-exercise static stretching reduced maximal strength (-5.4%), power (-1.9%) and explosive performance (-2.0%). Effects not related to age, gender or fitness level; stronger for isometric tests and longer stretch duration. Smallest negative effects at ≤45 seconds per muscle group. 104 studies, 61 strength data points, 12 power, 57 explosive performance.",
    },
    forWhom: {
      nl: "Volwassenen, alle leeftijden en fitnessniveaus.",
      en: "Adults, all ages and fitness levels.",
    },
    scale: {
      nl: "104 studies, 130 datapunten.",
      en: "104 studies, 130 data points.",
    },
    caveat: {
      nl: "Alleen acute effecten; geen data over chronische strektraining; artikelen tot dec 2010.",
      en: "Only acute effects; no data on chronic stretching training; articles up to Dec 2010.",
    },
  },
  "warming-up-en-prestatie-meta-analyse": {
    plainTitle: {
      nl: "Warming-up verbetert fysieke prestatie in 79% van criteria",
      en: "Warm-up improves physical performance in 79% of criteria",
    },
    verdict: {
      nl: "Warming-up verbeterde prestatie in 79% van de bekeken criteria. 3% geen verandering, 17% negatief effect. Adequate warming-up leverde prestatieverbetering op, weinig bewijs voor nadelig effect. 32 studies van hoge kwaliteit (gemiddelde PEDro 7,6).",
      en: "Warm-up improved performance in 79% of criteria examined. 3% no change, 17% negative effect. Adequate warm-up produced performance improvement, little evidence for detrimental effect. 32 high-quality studies (mean PEDro 7.6).",
    },
    forWhom: {
      nl: "Menselijke deelnemers in fysieke activiteiten, warming-up zonder strekken.",
      en: "Human participants in physical activities, warm-up without stretching.",
    },
    scale: {
      nl: "32 studies, hoge kwaliteit.",
      en: "32 studies, high quality.",
    },
    caveat: {
      nl: "Weinig goed gecontroleerde RCT's; strekken expliciet uitgesloten uit warming-up; meta-analytische schatting beperkt.",
      en: "Few well-conducted RCTs; stretching explicitly excluded from warm-up; meta-analytic estimate limited.",
    },
  },
  "stretchen-en-blessurepreventie": {
    plainTitle: {
      nl: "Stretchen voorkomt geen sportblessures",
      en: "Stretching does not prevent sports injuries",
    },
    verdict: {
      nl: "Stretchen was niet significant geassocieerd met reductie in totale blessures (OR 0,93, 95% BI 0,78-1,11). Vergelijkbare resultaten in subgroepanalyses. 6 studies uit 361 geïdentificeerde artikelen meetenden.",
      en: "Stretching was not significantly associated with reduction in total injuries (OR 0.93, 95% CI 0.78-1.11). Similar findings in subgroup analyses. 6 studies from 361 identified articles met criteria.",
    },
    forWhom: {
      nl: "Competitive of recreatieve atleten, strekken voor of na oefening.",
      en: "Competitive or recreational athletes, stretching before or after exercise.",
    },
    scale: {
      nl: "6 studies in meta-analyse, 361 artikelen gescreend.",
      en: "6 studies in meta-analysis, 361 articles screened.",
    },
    caveat: {
      nl: "Kwaliteit studies laag tot matig; meta-analyse beperkt tot RCT's en cohortstudies; onvoldoende bewijs om strekken aan te bevelen of af te raden.",
      en: "Study quality low to moderate; meta-analysis limited to RCTs and cohort studies; insufficient evidence to endorse or discontinue stretching.",
    },
  },
};