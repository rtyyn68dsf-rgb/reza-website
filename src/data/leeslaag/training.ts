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
      nl: "Position stand, geen nieuwe meta-analyse; aanbevelingen gebaseerd op bestaande reviews. Vervangt deels het ACSM-standpunt van 2009.",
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
      nl: "Hoe dicht bij spierfalen moet u trainen voor spiergroei?",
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
};