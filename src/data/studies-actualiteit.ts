import type { Study } from "@/data/studies";

/**
 * Actualiteitenronde van de evidence library.
 *
 * Werkwijze (docs/actualiteitenronde.md): elke maandag wordt de
 * bibliotheek getoetst aan nieuw gepubliceerd of nieuw geïndexeerd
 * onderzoek. Alleen publicaties die de bestaande kennis daadwerkelijk
 * aanvullen of tegenspreken komen erin; een studie die herhaalt wat er
 * al staat, wordt niet toegevoegd.
 *
 * Herkomstregels voor dit bestand:
 * 1. Elk bibliografisch veld (auteurs, jaar, tijdschrift, vindplaats,
 *    DOI, PMID) is opgehaald bij PubMed via de E-utilities en niet
 *    overgetypt uit een samenvatting van derden.
 * 2. Elk getal in `summary`, `verdict`, `scale` en `caveat` staat
 *    letterlijk in het abstract van de primaire bron. Staat het daar
 *    niet, dan staat het hier niet.
 * 3. `practice` is REZA's eigen praktijkvertaling en bevat geen
 *    gezondheidsclaims en geen beloftes over begeleiding.
 * 4. De leeslaag staat hier inline in plaats van in src/data/leeslaag/,
 *    omdat die bestanden per pijler door een eigen agent worden gevuld;
 *    twee schrijvers in één bestand is de enige fout die deze opzet
 *    moet voorkomen.
 *
 * Ronde 14-09-2026 — drie publicaties, alle drie op 8 of 9 september
 * 2026 in PubMed opgenomen:
 * - PMID 42712402 (creatine naast krachttraining bij 60-plussers)
 * - PMID 42709703 (repetitietempo en spiergroei; tijdschriftuitgave
 *   december 2025, pas op 8 september 2026 geïndexeerd)
 * - PMID 42709647 (eiwitinname en knijpkracht na de overgang)
 *
 * Inhaalronde 23-09-2026 (ronde van 21-09 niet uitgevoerd), PubMed
 * Entrez-datum 14 t/m 23 september 2026, twee publicaties:
 * - PMID 42764178 (Cochrane-update valpreventie, 110 RCT's)
 * - PMID 42771253 (training en botgezondheid onderarm bij vrouwen)
 * Rapport: docs/actualiteit/2026-09-23-health-evidence.md.
 *
 * Ronde 28-09-2026 (GitHub Actions), scanvenster 21 t/m 27 september
 * 2026, één publicatie:
 * - PMID 42797082 (koolhydraat-mondspoelen en prestatie, 90 trials)
 * Rapport: docs/actualiteit/2026-09-28-health-evidence.md.
 *
 * Ronde 05-10-2026 (GitHub Actions), scanvenster 28 september t/m
 * 4 oktober 2026, één publicatie:
 * - PMID 42816732 (koudwaterdompeling na inspanning, umbrella review
 *   van 15 meta-analyses; eerste record over langetermijnadaptatie)
 * Rapport: docs/actualiteit/2026-10-05-health-evidence.md.
 *
 * Ronde 14-10-2026 (GitHub Actions), scanvenster 5 t/m 13 oktober
 * 2026, één publicatie:
 * - PMID 42867412 (ISSN position stand diëten voor gewichtsverlies;
 *   opvolger van de position stand uit 2017 die al in de bibliotheek staat)
 * Rapport: docs/actualiteit/2026-10-14-health-evidence.md.
 *
 * Ronde 19-10-2026 (GitHub Actions), scanvenster 5 t/m 18 oktober
 * 2026, één publicatie:
 * - PMID 42871766 (training en ontstekingsmarkers bij ouderen en
 *   chronisch zieken, umbrella review van 21 reviews; eerste record over
 *   dit onderwerp)
 * Rapport: docs/actualiteit/2026-10-19-health-evidence.md.
 *
 * Ronde 26-10-2026 (GitHub Actions), scanvenster 19 t/m 25 oktober
 * 2026, één publicatie:
 * - PMID 42897966 (placebo-effect van cafeïne op sportprestatie,
 *   17 studies; nuance bij het bestaande cafeïne-record)
 * Rapport: docs/actualiteit/2026-10-26-health-evidence.md.
 *
 * Ronde 15-11-2026 (handmatig in een Claude-sessie, een dag voor de
 * geplande ronde), scanvenster 9 t/m 15 november 2026, één publicatie:
 * - PMID 43016835 (beweging in de vrije tijd, onderweg en op het werk
 *   en sterfte, umbrella review van 12 reviews; eerste record over
 *   beweging op het werk)
 * Rapport: docs/actualiteit/2026-11-15-health-evidence.md.
 *
 * Ronde 17-12-2026 (handmatig in een Claude-sessie, op verzoek van Roberto:
 * "relevante onderzoeken van dit jaar"), acht publicaties uit 2026, PubMed-
 * abstracts gelezen via E-utilities; bij Yao & Niu de volledige tekst bij
 * Frontiers (nog geen PMID op 17-12-2026, alleen DOI):
 * - DOI 10.3389/fnut.2026.1936501 (creatine, krachttraining en sit-to-stand)
 * - PMID 43092893 (creatine, umbrella review van 45 reviews)
 * - PMID 41963141 (krachttraining bij vrouwen over de levensloop)
 * - PMID 42410632 (niet tot falen versus tot falen)
 * - PMID 41951916 (geavanceerde methoden, netwerk-meta-analyse)
 * - PMID 41810896 (Cochrane-review HIIT bij inactieve volwassenen)
 * - PMID 41543030 (laagintensieve duurtraining bij werkende volwassenen)
 * - PMID 41981687 (slaapkwaliteit 50-plus, netwerk-meta-analyse)
 * Bijbehorende blog: "Wat er in 2026 veranderde in fitness".
 *
 * Ronde 02-12-2026 (handmatig in een Claude-sessie; de geplande ronde van
 * 30-11 liep rood), scanvenster 30 november t/m 2 december 2026, voortbouwend
 * op de rondes van 27 en 30 november (PR #117), één publicatie:
 * - PMID 43119536 (hogere eiwitinname en vetvrije massa tijdens afvallen,
 *   meta-analyse van 33 RCT's)
 * Rapport: docs/actualiteit/2026-12-02-health-evidence.md.
 *
 * Ronde 14-12-2026 (handmatig in een Claude-sessie; de geplande rondes sinds
 * 9-11 liepen rood), scanvenster 2 t/m 14 december 2026, vier publicaties:
 * - PMID 43155272 (setvolume per training, kracht en spiergroei; aanvulling
 *   op de meta-regressies over wekelijks volume van dezelfde groep)
 * - PMID 43173202 (tijdstip van trainen bij overgewicht; eerste record over
 *   ochtend of avond en nuchter trainen)
 * - PMID 43162628 (vitamine D met of zonder calcium en spiermassa, kracht en
 *   functie, 54 RCT's; eerste record over vitamine D)
 * - PMID 43168740 (buiten bewegen en depressieve klachten, 23 RCT's)
 * Rapport: docs/actualiteit/2026-12-14-health-evidence.md.
 *
 * Ronde 21-12-2026 (handmatig in een Claude-sessie), scanvenster 14 t/m
 * 21 december 2026, drie publicaties, alle drie in volledige tekst gelezen:
 * - PMID 43194899 (rust tussen sets en maximale kracht, 21 trials; eerste
 *   record over rusttijd en kracht, naast het bestaande over spiergroei)
 * - PMID 43195105 (training naast minder eten vanaf 45 jaar, 37 RCT's;
 *   voegt beenkracht toe aan de bestaande records)
 * - PMID 43194927 (isometrisch versus dynamisch trainen en bloeddruk,
 *   umbrella review; nuanceert training-rustbloeddruk-netwerk-meta-analyse-2023,
 *   dat in dezelfde ronde is herzien, zie studies100.ts)
 * Rapport: docs/actualiteit/2026-12-21-health-evidence.md.
 */
export const studiesActualiteit: Study[] = [
  {
    slug: "setvolume-per-training-kracht-spiergroei-2026",
    pillar: "training",
    rating: "B",
    authors: "Remmert JF, Pelland JC, Robinson ZP, Hinson SR, Zourdos MC",
    year: 2026,
    journal: "Sports Medicine",
    doi: "10.1007/s40279-026-02590-6",
    pmid: "43155272",
    url: "https://pubmed.ncbi.nlm.nih.gov/43155272/",
    studyType: {
      nl: "Systematische review met meta-regressies",
      en: "Systematic review with meta-regressions",
    },
    topic: {
      nl: "Setvolume per training en de toename van kracht en spiermassa: wanneer houdt extra sets op iets toe te voegen?",
      en: "Per-session set volume and gains in strength and muscle size: when do extra sets stop adding anything?",
    },
    summary: {
      nl: "Meer sets per training voor een spiergroep hangt samen met meer krachttoename en meer spiergroei, maar met afnemende meeropbrengst. Het punt waarop extra sets geen aantoonbaar groter resultaat meer gaven, lag rond 2 directe sets per training voor kracht en rond 11 sets per training voor spiergroei (waarbij indirecte sets als een halve set tellen). Voor kracht vlakt de opbrengst sterker af dan voor spiergroei.",
      en: "More sets per session for a muscle group are associated with greater strength gains and more muscle growth, but with diminishing returns. The point beyond which extra sets no longer produced a detectably larger result was around 2 direct sets per session for strength and around 11 sets per session for hypertrophy (counting indirect sets as half a set). Returns diminish more strongly for strength than for hypertrophy.",
    },
    practice: {
      nl: "Een bruikbare vuistregel voor wie weinig tijd heeft: zet het weekvolume niet in één lange training, maar verdeel het over twee of meer korte trainingen. Voor kracht zijn een paar zware sets per oefening per training genoeg; voor spiergroei loont meer volume, maar ook daar wordt elke extra set per training minder waard.",
      en: "A useful rule of thumb for people short on time: do not put the weekly volume into one long session, but spread it over two or more short sessions. For strength, a few heavy sets per exercise per session are enough; for hypertrophy more volume pays off, but there too each extra set per session is worth less.",
    },
    limitation: {
      nl: "Er zijn weinig gegevens over zeer hoge aantallen sets per training, dus het is onbekend of nog meer sets helpen of juist schaden. Dat een indirecte set als een halve set telt, is een aanname en niet empirisch vastgesteld; een andere waarde verschuift de drempels. De drempels zijn daarom indicaties, geen voorschriften. Het abstract noemt geen totaal aantal studies of deelnemers.",
      en: "There are few data on very high per-session set volumes, so it is unknown whether even more sets help or harm. Counting an indirect set as half a set is an assumption, not empirically derived; a different value would shift the thresholds. The thresholds are therefore indications, not prescriptions. The abstract does not report the total number of studies or participants.",
    },
    plainTitle: {
      nl: "Hoeveel sets per training zijn zinvol voor kracht en spiergroei?",
      en: "How many sets per session are worthwhile for strength and muscle growth?",
    },
    verdict: {
      nl: "Meer sets per training helpen, maar steeds minder: voor kracht ligt het omslagpunt rond 2 directe sets, voor spiergroei rond 11 sets per spiergroep per training.",
      en: "More sets per session help, but less and less: for strength the turning point is around 2 direct sets, for hypertrophy around 11 sets per muscle group per session.",
    },
    forWhom: {
      nl: "Volwassenen die aan krachttraining doen; de analyses zijn gecorrigeerd voor trainingsstatus en duur van de studie.",
      en: "Adults doing resistance training; the analyses were adjusted for training status and study duration.",
    },
    scale: {
      nl: "Een reeks meta-regressies over gepubliceerde trainingsstudies; het abstract noemt het aantal studies en deelnemers niet.",
      en: "A series of meta-regressions across published training studies; the abstract does not state the number of studies or participants.",
    },
    caveat: {
      nl: "De drempels hangen af van hoe indirecte sets worden meegeteld, en er zijn weinig studies met zeer veel sets per training.",
      en: "The thresholds depend on how indirect sets are counted, and few studies used very high set numbers per session.",
    },
    lastUpdated: "2026-12-14",
    relatedStudies: [
      "dosis-respons-krachttraining-volume-frequentie",
      "dosis-respons-trainingsvolume-spiermassa",
      "trainingsfrequentie-spierhypertrofie",
    ],
  },
  {
    slug: "tijdstip-van-trainen-overgewicht-2026",
    pillar: "training",
    rating: "B",
    authors: "Zhang Z, Jiang Y, Guan R, Geng W",
    year: 2026,
    journal: "International Journal of Obesity",
    doi: "10.1038/s41366-026-02281-2",
    pmid: "43173202",
    url: "https://pubmed.ncbi.nlm.nih.gov/43173202/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Maakt het uit wanneer u traint? Ochtend of avond, nuchter of na het eten, bij overgewicht",
      en: "Does it matter when you exercise? Morning or evening, fasted or fed, in people with overweight",
    },
    summary: {
      nl: "In 21 trials met samen 737 deelnemers met overgewicht of obesitas verschilde trainen in de ochtend niet wezenlijk van trainen in de middag of avond voor lichaamssamenstelling en de meeste metabole uitkomsten. Nuchter trainen verlaagde triglyceriden iets meer dan trainen na het eten (Hedges' g 0,29; 95% BI 0,01 tot 0,56), maar die bevinding hield geen stand in de gevoeligheidsanalyses en de zekerheid was laag. Volgens de auteurs is er onvoldoende bewijs om een bepaald tijdstip aan te bevelen.",
      en: "Across 21 trials totalling 737 participants with overweight or obesity, morning exercise did not differ meaningfully from afternoon or evening exercise for body composition and most metabolic outcomes. Fasted exercise lowered triglycerides slightly more than fed exercise (Hedges' g 0.29, 95% CI 0.01 to 0.56), but this finding was not robust in sensitivity analyses and certainty was low. According to the authors, the evidence is insufficient to recommend a specific time of day.",
    },
    practice: {
      nl: "Het beste moment om te trainen is het moment dat u volhoudt. Voor wie werk, gezin en een eigen bedrijf combineert, is dat een geruststelling: plan de training waar uw week ruimte laat, en stop geen energie in het zoeken naar het ideale tijdstip.",
      en: "The best time to train is the time you can sustain. For anyone combining work, family and running a business, that is reassuring: schedule training where your week has room, and spend no energy searching for the ideal hour.",
    },
    limitation: {
      nl: "Kleine studies (737 deelnemers in totaal) en zowel gerandomiseerde als niet-gerandomiseerde opzetten. De verschillen in subgroepen (ochtend voor cholesterol, avond voor diastolische bloeddruk) zijn verkennend. De zekerheid van het bewijs liep uiteen van hoog tot zeer laag.",
      en: "Small studies (737 participants in total) and both randomised and non-randomised designs. The subgroup differences (morning for cholesterol, evening for diastolic blood pressure) are exploratory. Certainty of evidence ranged from high to very low.",
    },
    plainTitle: {
      nl: "Is trainen in de ochtend beter dan in de avond?",
      en: "Is training in the morning better than in the evening?",
    },
    verdict: {
      nl: "Nee, niet aantoonbaar: ochtend en middag of avond verschilden niet wezenlijk, en het voordeel van nuchter trainen voor triglyceriden was niet robuust.",
      en: "Not demonstrably: morning and afternoon or evening did not differ meaningfully, and the benefit of fasted exercise for triglycerides was not robust.",
    },
    forWhom: {
      nl: "Volwassenen met overgewicht of obesitas.",
      en: "Adults with overweight or obesity.",
    },
    scale: {
      nl: "21 trials met samen 737 deelnemers.",
      en: "21 trials totalling 737 participants.",
    },
    caveat: {
      nl: "Verkennende subgroepen gaven kleine verschillen: aerobe training in de ochtend voor totaal- en LDL-cholesterol, in de avond voor de diastolische bloeddruk. Dat is te onzeker voor een advies.",
      en: "Exploratory subgroups showed small differences: morning aerobic exercise for total and LDL cholesterol, evening for diastolic blood pressure. That is too uncertain for advice.",
    },
    lastUpdated: "2026-12-14",
    relatedStudies: [
      "intermitterend-vasten-krachttraining-lichaamssamenstelling",
    ],
  },
  {
    slug: "vitamine-d-spiermassa-kracht-functie-2026",
    pillar: "voeding",
    rating: "A",
    authors: "Yu W, Jin K, Zhang Y, Wang H, Cai J",
    year: 2026,
    journal: "Frontiers in Nutrition 13:1986255",
    doi: "10.3389/fnut.2026.1986255",
    pmid: "43162628",
    url: "https://pubmed.ncbi.nlm.nih.gov/43162628/",
    studyType: {
      nl: "Systematische review met bayesiaanse netwerk-meta-analyse van gerandomiseerde studies",
      en: "Systematic review with Bayesian network meta-analysis of randomised trials",
    },
    topic: {
      nl: "Vitamine D in verschillende doseringen, met of zonder calcium, en spiermassa, spierkracht en fysiek functioneren",
      en: "Dose-stratified vitamin D, with or without calcium, and muscle mass, strength and physical performance",
    },
    summary: {
      nl: "In 54 gerandomiseerde studies met samen 10.107 deelnemers verbeterde vitamine D, met of zonder calcium en in geen van de doseringsgroepen (van 500 IE of minder tot meer dan 2.000 IE per dag), de spiermassa, de beenkracht of het fysiek functioneren (zoals loopsnelheid en opstaan uit een stoel). Alleen voor knijpkracht gaf meer dan 2.000 IE per dag plus calcium een kleine verbetering ten opzichte van placebo (1,36 kg; 95% CrI 0,02 tot 2,69), onder de klinisch relevante grens en niet robuust in de gevoeligheidsanalyses.",
      en: "Across 54 randomised trials totalling 10,107 participants, vitamin D, with or without calcium and in none of the dose groups (from 500 IU or less to more than 2,000 IU per day), improved muscle mass, leg strength or physical performance (such as gait speed and rising from a chair). Only for handgrip strength did more than 2,000 IU per day plus calcium give a small improvement over placebo (1.36 kg, 95% CrI 0.02 to 2.69), below the minimal clinically important difference and not robust in sensitivity analyses.",
    },
    practice: {
      nl: "Vitamine D is geen middel om sterker te worden of spiermassa op te bouwen. Krachttraining en voldoende eiwit blijven daarvoor de basis. Of iemand vitamine D nodig heeft om andere redenen, is een vraag voor de huisarts en valt buiten onze begeleiding.",
      en: "Vitamin D is not a way to get stronger or build muscle. Strength training and adequate protein remain the foundation for that. Whether someone needs vitamin D for other reasons is a question for their GP and falls outside our coaching.",
    },
    limitation: {
      nl: "De review is opgezet rond sarcopenie; het abstract beschrijft de deelnemers niet nader, dus de uitkomst geldt vooral voor de onderzochte groepen en niet per se voor mensen met een vastgesteld tekort. Of specifieke groepen of doseringsschema's wel baat hebben, is nog niet onderzocht met voldoende goede studies.",
      en: "The review was framed around sarcopenia; the abstract does not describe participants further, so the result applies mainly to the groups studied and not necessarily to people with a diagnosed deficiency. Whether specific populations or dosing strategies benefit has not yet been studied in enough high-quality trials.",
    },
    plainTitle: {
      nl: "Word je sterker van vitamine D?",
      en: "Does vitamin D make you stronger?",
    },
    verdict: {
      nl: "Nee: in 54 gerandomiseerde studies gaf vitamine D, ook met calcium, geen klinisch relevante winst in spiermassa, kracht of fysiek functioneren.",
      en: "No: across 54 randomised trials, vitamin D, also with calcium, gave no clinically meaningful gain in muscle mass, strength or physical performance.",
    },
    forWhom: {
      nl: "Volwassenen in gerandomiseerde studies naar vitamine D en spiergezondheid, in het kader van sarcopenie.",
      en: "Adults in randomised trials of vitamin D and muscle health, framed around sarcopenia.",
    },
    scale: {
      nl: "54 gerandomiseerde studies met samen 10.107 deelnemers.",
      en: "54 randomised trials totalling 10,107 participants.",
    },
    caveat: {
      nl: "Het enige positieve signaal, knijpkracht bij meer dan 2.000 IE per dag plus calcium, was klein (1,36 kg) en verdween na het weglaten van studies met een hoog risico op vertekening.",
      en: "The only positive signal, handgrip strength with more than 2,000 IU per day plus calcium, was small (1.36 kg) and disappeared after excluding studies at high risk of bias.",
    },
    lastUpdated: "2026-12-14",
    relatedStudies: [
      "krachttrainingsvoorschrift-sarcopenie-ouderen",
      "wei-eiwit-met-of-zonder-krachttraining-sarcopenie",
    ],
  },
  {
    slug: "buiten-bewegen-depressieve-klachten-2026",
    pillar: "mentaal",
    rating: "B",
    authors: "Zhu Y, Peng Z, Zhang X, Zeng S",
    year: 2026,
    journal: "Frontiers in Public Health 14:2002006",
    doi: "10.3389/fpubh.2026.2002006",
    pmid: "43168740",
    url: "https://pubmed.ncbi.nlm.nih.gov/43168740/",
    studyType: {
      nl: "Systematische review met meta-analyse van gerandomiseerde studies",
      en: "Systematic review with meta-analysis of randomised trials",
    },
    topic: {
      nl: "Bewegen in de buitenlucht en depressieve klachten, over de hele levensloop",
      en: "Outdoor physical activity and depressive symptoms across the lifespan",
    },
    summary: {
      nl: "In 23 gerandomiseerde studies met samen 2.394 deelnemers verminderde bewegen in een echte buitenomgeving depressieve klachten aan het eind van de interventie (Hedges' g −0,69; 95% BI −0,96 tot −0,41). De studies verschilden sterk (I² = 90,4%) en het 95%-voorspellingsinterval omvatte nul. Het extra effect van de buitenomgeving zelf (g −0,89) verschilde niet significant van het totale effect (g −0,65). Leeftijd, mate van klachten bij de start en duur van de interventie veranderden het effect niet. De zekerheid van het bewijs was laag.",
      en: "Across 23 randomised trials totalling 2,394 participants, physical activity in a real outdoor setting reduced depressive symptoms at the end of the intervention (Hedges' g −0.69, 95% CI −0.96 to −0.41). The trials varied greatly (I² = 90.4%) and the 95% prediction interval crossed zero. The added effect of the outdoor environment itself (g −0.89) did not differ significantly from the total effect (g −0.65). Age, baseline depression status and intervention duration did not moderate the effect. Certainty of evidence was low.",
    },
    practice: {
      nl: "Bewegen werkt op de stemming, en buiten bewegen is een laagdrempelige manier om dat te doen. Of de buitenlucht zelf iets toevoegt bovenop de beweging, is nog niet aangetoond. Bij depressieve klachten blijft de huisarts of een behandelaar het eerste aanspreekpunt; training is een aanvulling, geen behandeling.",
      en: "Exercise affects mood, and exercising outdoors is an accessible way to do it. Whether the outdoor setting itself adds anything on top of the exercise has not been shown. For depressive symptoms, a GP or therapist remains the first point of contact; training is a complement, not a treatment.",
    },
    limitation: {
      nl: "Zeer grote verschillen tussen studies (I² = 90,4%), een voorspellingsinterval dat nul omvat en een lage zekerheid van bewijs. Het effect bleef wel bestaan na het weglaten van studies met een hoog risico op vertekening en van interventies korter dan 7 dagen (g −0,64). Er zijn studies met goed vergelijkbare actieve controlegroepen nodig.",
      en: "Very large differences between trials (I² = 90.4%), a prediction interval that crosses zero, and low certainty of evidence. The effect did persist after excluding high-risk-of-bias studies and interventions shorter than 7 days (g −0.64). Trials with well-matched active control groups are needed.",
    },
    plainTitle: {
      nl: "Helpt buiten bewegen tegen sombere gevoelens?",
      en: "Does exercising outdoors help with low mood?",
    },
    verdict: {
      nl: "Waarschijnlijk wel: buiten bewegen verminderde depressieve klachten (g −0,69), maar de studies verschillen sterk en de zekerheid is laag.",
      en: "Probably: outdoor activity reduced depressive symptoms (g −0.69), but the trials vary greatly and certainty is low.",
    },
    forWhom: {
      nl: "Mensen van alle leeftijden, met en zonder depressieve klachten bij de start.",
      en: "People of all ages, with and without depressive symptoms at baseline.",
    },
    scale: {
      nl: "23 gerandomiseerde studies met samen 2.394 deelnemers.",
      en: "23 randomised trials totalling 2,394 participants.",
    },
    caveat: {
      nl: "Dat de buitenomgeving meer doet dan de beweging zelf, is een belofte, geen bewezen feit: het verschil was niet significant.",
      en: "That the outdoor environment does more than the exercise itself is a promising signal, not an established fact: the difference was not significant.",
    },
    lastUpdated: "2026-12-14",
    relatedStudies: [
      "krachttraining-en-depressieve-klachten",
    ],
  },
  {
    slug: "fysieke-activiteit-paradox-werk-vrije-tijd-umbrella-2026",
    pillar: "training",
    rating: "C",
    authors: "Lin H, Zhao H",
    year: 2026,
    journal: "Frontiers in Public Health 14:1934173",
    doi: "10.3389/fpubh.2026.1934173",
    pmid: "43016835",
    url: "https://pubmed.ncbi.nlm.nih.gov/43016835/",
    studyType: {
      nl: "Umbrella review van systematische reviews en meta-analyses",
      en: "Umbrella review of systematic reviews and meta-analyses",
    },
    topic: {
      nl: "De 'physical activity paradox': beweging in de vrije tijd, onderweg en op het werk, en sterfte",
      en: "The physical activity paradox and all-cause mortality: an umbrella review of systematic reviews and meta-analyses",
    },
    summary: {
      nl: "Deze umbrella review bundelt 12 systematische reviews met meer dan 300 cohortstudies en meer dan 32 miljoen deelnemers. Ze vergelijkt drie soorten beweging: in de vrije tijd, onderweg (lopen en fietsen als vervoer) en op het werk. Beweging in de vrije tijd hing samen met een duidelijk lager sterfterisico (HR/RR 0,50 tot 0,81; GRADE matig), actief vervoer met een matig lager risico (RR 0,77 tot 0,92; GRADE matig). Lichamelijk zwaar werk liet na correctie voor vrijetijdsbeweging geen bescherming zien en eerder een licht hoger risico (HR 1,12; 95% BI 1,05 tot 1,19; GRADE laag). Dat laatste rust op één cluster van sterk overlappende studies en moet nog onafhankelijk worden bevestigd.",
      en: "This umbrella review pools 12 systematic reviews covering more than 300 cohort studies and more than 32 million participants. It compares three domains of physical activity: leisure time, transport (walking and cycling to get somewhere) and work. Leisure-time activity was associated with a clearly lower mortality risk (HR/RR 0.50 to 0.81; GRADE moderate), active transport with a moderately lower risk (RR 0.77 to 0.92; GRADE moderate). Occupational physical activity showed no protection after adjustment for leisure-time activity, and rather a slightly higher risk (HR 1.12; 95% CI 1.05 to 1.19; GRADE low). That last finding comes from a single cluster of heavily overlapping studies and still needs independent replication.",
    },
    practice: {
      nl: "Een aanvulling op het dosis-responsrecord over beweging buiten het werk: wie lichamelijk zwaar werk doet, telt dat bij REZA niet mee als training. Bij de intake vragen we naar het soort werk en plannen we training en herstel daar los van, zodat de belasting op het werk en in de training elkaar niet ongemerkt opstapelen. Het werk zelf presenteren we niet als gezondheidsrisico; daarvoor is het bewijs te zwak.",
      en: "An addition to the dose-response record on activity outside work: if someone has a physically demanding job, REZA does not count it as training. At intake we ask about the type of work and plan training and recovery separately, so that the load at work and in training do not pile up unnoticed. We do not present the work itself as a health risk; the evidence is too weak for that.",
    },
    limitation: {
      nl: "Alleen observationeel onderzoek; oorzaak en gevolg zijn niet vastgesteld. De reviews gebruikten verschillende maten, afkappunten en correcties, zodat de getallen per soort beweging niet rechtstreeks vergelijkbaar zijn. Het signaal over zwaar werk komt vooral uit één grote analyse met individuele deelnemersgegevens; volgens de volledige tekst gold het voor mannen en niet voor vrouwen, berust het op zelfgerapporteerd werk en is vertekening door inkomen en opleiding niet uit te sluiten. Grote Chinese cohorten vonden bij werk juist een beschermend verband, maar die vallen buiten de vooraf vastgelegde analyse. De auteurs melden dat zij generatieve AI hebben gebruikt bij het ordenen van literatuur en het taalgebruik.",
      en: "Observational evidence only; cause and effect have not been established. The reviews used different metrics, cut-points and adjustments, so the estimates per domain are not directly comparable. The occupational signal comes mainly from one large individual participant data analysis; according to the full text it applied to men and not to women, relies on self-reported work activity, and confounding by income and education cannot be ruled out. Large Chinese cohorts found a protective association for work activity, but these fall outside the prespecified analysis. The authors state that they used generative AI for organising literature and language polishing.",
    },
    plainTitle: {
      nl: "Telt zwaar werk als training?",
      en: "Does a physical job count as training?",
    },
    verdict: {
      nl: "Waarschijnlijk niet: beweging in de vrije tijd hangt samen met een lager sterfterisico (HR/RR 0,50 tot 0,81), zwaar werk niet (HR 1,12). Het bewijs over werk is zwak.",
      en: "Probably not: leisure-time activity is associated with lower mortality risk (HR/RR 0.50 to 0.81), a physical job is not (HR 1.12). The evidence on work is weak.",
    },
    forWhom: {
      nl: "Volwassenen in grote bevolkingscohorten, vooral uit westerse landen. Het abstract noemt geen aparte uitkomsten voor 40- tot 70-jarigen. Het signaal over zwaar werk gold volgens de volledige tekst vooral voor mannen.",
      en: "Adults in large population cohorts, mostly from Western countries. The abstract reports no separate outcomes for people aged 40 to 70. According to the full text, the occupational signal applied mainly to men.",
    },
    scale: {
      nl: "12 systematische reviews, meer dan 300 cohortstudies en meer dan 32 miljoen deelnemers.",
      en: "12 systematic reviews, more than 300 cohort studies and more than 32 million participants.",
    },
    caveat: {
      nl: "Dit zijn verbanden, geen bewezen effecten. Het verband met zwaar werk heeft volgens GRADE een lage zekerheid en komt uit één cluster van studies met 89% overlap. Het zegt niet dat werk ongezond is, wel dat werk vrijetijdsbeweging niet vervangt.",
      en: "These are associations, not proven effects. The association with physical work is of low certainty according to GRADE and comes from one cluster of studies with 89% overlap. It does not show that work is unhealthy, only that work does not replace leisure-time activity.",
    },
    lastUpdated: "2026-11-15",
    relatedStudies: [
      "fysieke-activiteit-hart-vaatziekten-kanker-mortaliteit-dosis-respons",
      "who-richtlijnen-fysieke-activiteit-2020",
    ],
  },
  {
    slug: "placebo-effect-cafeine-sportprestatie-2026",
    pillar: "prestatie",
    rating: "C",
    authors:
      "Hurst P, Hanssen J, Marticorena F, Schiphof-Godart L, Souza HLR, Marocolo M, Saunders B",
    year: 2026,
    journal: "Journal of the International Society of Sports Nutrition 23(1):2747142",
    doi: "10.1080/15502783.2026.2747142",
    pmid: "42897966",
    url: "https://pubmed.ncbi.nlm.nih.gov/42897966/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review and meta-analysis",
    },
    topic: {
      nl: "Het placebo-effect van cafeïne op sportprestatie",
      en: "Placebo effects of caffeine on sport performance: a systematic review and meta-analysis",
    },
    summary: {
      nl: "17 studies bij gezonde volwassenen kregen een middel dat als cafeïne werd aangekondigd, maar geen cafeïne bevatte. Vergeleken met hun eigen uitgangsmeting presteerden de deelnemers beter, met een klein tot matig effect (d = 0,49; 95% BI 0,28 tot 0,69). Het effect was groter als de onderzoekers zelf niet wisten dat het om een placebo ging, en in studies met meer mannen. Negen studies hadden een hoog risico op vertekening en acht een onduidelijk risico. Volgens GRADE is de kwaliteit van het bewijs laag.",
      en: "17 studies in healthy adults gave participants a substance described as caffeine that contained no caffeine. Compared with their own baseline, participants performed better, with a small-to-moderate effect (d = 0.49; 95% CI 0.28 to 0.69). The effect was larger when researchers themselves were blinded to the placebo, and in studies with more males. Nine studies were at high risk of bias and eight at unclear risk. According to GRADE, the overall quality of evidence was low.",
    },
    practice: {
      nl: "Een nuance bij het cafeïne-record in de bibliotheek: een deel van het prestatievoordeel dat mensen bij cafeïne ervaren, kan uit de verwachting komen en niet uit de stof zelf. REZA presenteert cafeïne daarom niet als noodzakelijk onderdeel van een training; de basis blijven training, slaap en voeding.",
      en: "A nuance to the caffeine record in the library: part of the performance benefit people experience from caffeine may come from expectation rather than from the substance itself. REZA therefore does not present caffeine as a necessary part of a session; the foundation remains training, sleep and nutrition.",
    },
    limitation: {
      nl: "In geen enkele studie was het risico op vertekening laag; de toewijzing was vaak niet verborgen en in bijna de helft van de studies waren de onderzoekers niet geblindeerd. Alle studies vergeleken met een uitgangsmeting en niet met een groep zonder behandeling, zodat gewenning aan de test niet uit te sluiten is. De deelnemers waren overwegend jonge, getrainde mannen. De studie vergelijkt placebo niet rechtstreeks met echte cafeïne.",
      en: "No study was at low risk of bias; allocation was often not concealed and researchers were not blinded in nearly half of the studies. All studies compared against a baseline measurement rather than a no-treatment group, so familiarisation with the test cannot be ruled out. Participants were mostly young, trained men. The review does not compare placebo directly with real caffeine.",
    },
    plainTitle: {
      nl: "Hoeveel van het cafeïne-effect zit tussen de oren?",
      en: "How much of the caffeine effect is in the mind?",
    },
    verdict: {
      nl: "Mogelijk een deel: een nep-cafeïnepil gaf gemiddeld een klein tot matig betere prestatie (d = 0,49), maar het bewijs is van lage kwaliteit.",
      en: "Possibly part of it: a fake caffeine pill gave a small-to-moderate performance gain on average (d = 0.49), but the evidence is of low quality.",
    },
    forWhom: {
      nl: "Gezonde volwassenen, vooral jonge, getrainde mannen. Er zijn geen aparte uitkomsten voor 40- tot 70-jarigen.",
      en: "Healthy adults, mostly young, trained men. There are no separate outcomes for people aged 40 to 70.",
    },
    scale: {
      nl: "17 studies.",
      en: "17 studies.",
    },
    caveat: {
      nl: "Het effect is gemeten ten opzichte van een uitgangsmeting, niet ten opzichte van echte cafeïne. Het zegt dus niet dat cafeïne niet werkt, wel dat verwachting een deel van het effect kan verklaren. Negen van de 17 studies hadden een hoog risico op vertekening.",
      en: "The effect was measured against a baseline, not against real caffeine. It does not show that caffeine does not work, only that expectation may explain part of the effect. Nine of the 17 studies were at high risk of bias.",
    },
    lastUpdated: "2026-11-12",
    relatedStudies: ["cafeine-en-sportprestatie-umbrella-review"],
  },
  {
    slug: "training-ontstekingsmarkers-ouderen-umbrella-2026",
    pillar: "training",
    rating: "C",
    authors: "Chai G, Xue J, Xie B",
    year: 2026,
    journal: "Frontiers in Immunology 17:1931607",
    doi: "10.3389/fimmu.2026.1931607",
    pmid: "42871766",
    url: "https://pubmed.ncbi.nlm.nih.gov/42871766/",
    studyType: {
      nl: "Umbrella review van systematische reviews en meta-analyses",
      en: "Umbrella review of systematic reviews and meta-analyses",
    },
    topic: {
      nl: "Training en lichamelijke activiteit en ontstekingsmarkers in het bloed bij ouderen en volwassenen met een chronische ziekte",
      en: "Effects of exercise and physical activity on circulating inflammaging- and immunosenescence-related biomarkers in older adults and adults with chronic diseases: an umbrella review",
    },
    summary: {
      nl: "Deze umbrella review bundelt 21 reviews over training of lichamelijke activiteit en ontstekingsmarkers in het bloed bij ouderen en volwassenen met een chronische ziekte; 14 daarvan pasten volledig bij de onderzoeksvraag en bepaalden de conclusies. Training ging samen met kleine dalingen van TNF-alfa (puntschattingen −1,42 tot −0,05; in twee van de vijf reviews een significant effect) en CRP (−0,65 tot −0,47; twee van de drie). Voor IL-6 was het beeld wisselend (−0,81 tot +0,09; twee van de vijf). De verschillen tussen studies waren vaak groot (I² tot 94%). Volgens GRADE was de zekerheid voor elke marker zeer laag. Over markers van veroudering van het afweersysteem is nog vrijwel niets bekend.",
      en: "This umbrella review pools 21 reviews on exercise or physical activity and circulating inflammatory biomarkers in older adults and adults with chronic diseases; 14 fully matched the research question and drove the conclusions. Exercise was associated with small reductions in TNF-alpha (point estimates −1.42 to −0.05; two of five confidence intervals excluding the null) and CRP (−0.65 to −0.47; two of three). IL-6 estimates were inconsistent (−0.81 to +0.09; two of five). Heterogeneity was frequently high (I² up to 94%). GRADE certainty was very low for every biomarker. Effects on immunosenescence markers remain an evidence gap.",
    },
    practice: {
      nl: "De bibliotheek had nog geen bron over training en ontstekingswaarden. Het is een veelgehoord argument dat bewegen 'ontsteking remt'; dit onderzoek laat zien dat het bewijs daarvoor dun is. REZA gebruikt het daarom niet als reden om te trainen. De redenen blijven kracht, conditie en dagelijks functioneren, waarvoor het bewijs veel sterker is. Wie een verhoogde ontstekingswaarde heeft, bespreekt dat met de huisarts.",
      en: "The library had no source yet on exercise and inflammatory markers. A common argument is that exercise 'reduces inflammation'; this research shows the evidence for that is thin. REZA therefore does not use it as a reason to train. The reasons remain strength, fitness and everyday function, for which the evidence is much stronger. Anyone with an elevated inflammatory marker discusses that with their GP.",
    },
    limitation: {
      nl: "De methodologische kwaliteit (AMSTAR-2) was kritiek laag in 11 reviews, laag in negen en matig in één. Een gevoeligheidsanalyse zonder de reviews van kritiek lage kwaliteit verzwakte het signaal. Er is geen nieuwe meta-analyse gedaan; het is een gestructureerde beschrijving van de uitkomsten van de reviews. De onderzochte groepen lopen uiteen, met binnen de reviews over multiple sclerose veel overlap van dezelfde studies.",
      en: "Methodological quality (AMSTAR-2) was critically low in 11 reviews, low in nine and moderate in one. A sensitivity analysis excluding critically low reviews attenuated the signal. No new meta-analysis was performed; this is a structured narrative synthesis of review-level estimates. Populations differ, with high primary-study overlap within the multiple sclerosis reviews.",
    },
    plainTitle: {
      nl: "Verlaagt training de ontstekingswaarden in het bloed bij het ouder worden?",
      en: "Does exercise lower inflammatory markers in the blood as we age?",
    },
    verdict: {
      nl: "Mogelijk een beetje voor TNF-alfa en CRP, wisselend voor IL-6, en de zekerheid is voor elke marker zeer laag.",
      en: "Possibly a little for TNF-alpha and CRP, inconsistent for IL-6, and certainty is very low for every marker.",
    },
    forWhom: {
      nl: "Ouderen en volwassenen met een chronische ziekte. Het abstract noemt geen aparte uitkomsten voor 40- tot 70-jarigen.",
      en: "Older adults and adults with chronic diseases. The abstract reports no separate outcomes for people aged 40 to 70.",
    },
    scale: {
      nl: "21 reviews, waarvan 14 meetelden voor de conclusies.",
      en: "21 reviews, of which 14 contributed to the conclusions.",
    },
    caveat: {
      nl: "De auteurs schrijven zelf dat dit bewijs niet volstaat om training voor te schrijven om ontstekingswaarden te verlagen, en dat het niets verandert aan de beweegadviezen die op klinische en functionele uitkomsten zijn gebaseerd.",
      en: "The authors state that this evidence alone is insufficient to justify prescribing exercise to lower inflammatory biomarkers, and that it does not alter physical-activity recommendations based on clinical and functional outcomes.",
    },
    lastUpdated: "2026-10-19",
    relatedStudies: [
      "progressieve-krachttraining-ouderen-fysiek-functioneren",
      "dosis-respons-fysieke-activiteit-sterfte-ouderen",
    ],
  },
  {
    slug: "issn-position-stand-dieten-gewichtsverlies-2026",
    pillar: "voeding",
    rating: "A",
    authors:
      "Aragon AA, Campbell BI, Schoenfeld BJ, Stout JR, Kalman D, Arciero PJ, Arent SM, Kreider RB, Taylor LW, Bannock L, Wildman REC, Kerksick CM, Antonio J",
    year: 2026,
    journal: "Journal of the International Society of Sports Nutrition 23(1):2740266",
    doi: "10.1080/15502783.2026.2740266",
    pmid: "42867412",
    url: "https://pubmed.ncbi.nlm.nih.gov/42867412/",
    studyType: {
      nl: "Position stand",
      en: "Position stand",
    },
    topic: {
      nl: "Diëten om lichaamsgewicht te verminderen: standpunt van de ISSN",
      en: "International Society of Sports Nutrition position stand: diets for body weight reduction",
    },
    summary: {
      nl: "De International Society of Sports Nutrition zet in 15 punten uiteen wat de literatuur zegt over diëten voor gewichtsverlies bij volwassenen die in het algemeen gezond, lichamelijk actief of sportief zijn. Zeer laagcalorische (<800 kcal per dag) en laagcalorische diëten (800-1200 kcal per dag) geven op korte termijn meer gewichtsverlies, maar geen voordeel op lange termijn ten opzichte van een gematigder tekort, en kunnen meer verlies van spiermassa geven. Intermitterend vasten verschilt niet van continue energiebeperking. De verhouding tussen koolhydraten en vet kan naar voorkeur worden gekozen; ketogene diëten verlagen de vetvrije massa vaak meer. Krachttraining en voldoende eiwit noemt de ISSN onmisbaar om spiermassa te behouden, ongeacht het dieet. Voor de algemene bevolking acht zij 1,2-1,6 g eiwit per kg lichaamsgewicht per dag passend.",
      en: "The International Society of Sports Nutrition sets out in 15 points what the literature says about diets for weight loss in adults who are generally healthy, physically active or athletic. Very-low-energy (<800 kcal/day) and low-energy diets (800-1200 kcal/day) produce greater short-term weight loss, but no long-term advantage over less aggressive energy restriction, and may increase lean mass loss. Intermittent fasting does not differ from continuous energy restriction. The carbohydrate-fat proportion can be chosen by preference; ketogenic diets tend to decrease fat-free mass more. The ISSN calls resistance training and sufficient protein indispensable for preserving lean mass, regardless of diet type. For the general population it considers 1.2-1.6 g protein per kg body weight per day appropriate.",
    },
    practice: {
      nl: "De bibliotheek had de position stand uit 2017; deze opvolger bevestigt de lijn dat geen dieettype universeel beter is en voegt een eiwitadvies per kg lichaamsgewicht voor de algemene bevolking toe. Voor REZA blijft de volgorde dezelfde: een tekort dat vol te houden is, krachttraining doorzetten en voldoende eiwit per dag. Welk dieet iemand daarvoor kiest, hangt af van voorkeur en wat haalbaar is. Bij medicatie of een aandoening hoort een dieet met een groot tekort bij de huisarts of diëtist.",
      en: "The library held the 2017 position stand; this successor confirms that no diet type is universally superior and adds a protein recommendation per kg body weight for the general population. For REZA the order stays the same: a deficit that can be sustained, continued resistance training and sufficient daily protein. Which diet someone uses for that depends on preference and what is feasible. With medication or a medical condition, a diet with a large deficit belongs with the GP or dietitian.",
    },
    limitation: {
      nl: "Een position stand is een kritische analyse van de literatuur door een vakvereniging, geen systematische review met meta-analyse; het abstract noemt geen zoekmethode, aantal studies of effectgroottes. Het stuk gaat over gezonde, actieve en sportieve volwassenen en gebruikt klinisch onderzoek bij overgewicht waar relevant. Uitdroging om snel gewicht te verliezen, medicatie (GLP-1-agonisten) en bariatrische chirurgie vallen erbuiten.",
      en: "A position stand is a critical analysis of the literature by a professional society, not a systematic review with meta-analysis; the abstract reports no search method, number of studies or effect sizes. It covers healthy, active and athletic adults and draws on clinical research in people with overweight where relevant. Dehydration-based weight cutting, pharmacotherapy (GLP-1 receptor agonists) and bariatric surgery are outside its scope.",
    },
    plainTitle: {
      nl: "Welk dieet werkt het best om af te vallen?",
      en: "Which diet works best for losing weight?",
    },
    verdict: {
      nl: "Geen enkel dieettype is duidelijk beter; wat telt is het tekort, met krachttraining en voldoende eiwit (voor de algemene bevolking 1,2-1,6 g per kg lichaamsgewicht per dag) om spiermassa te behouden.",
      en: "No diet type is clearly superior; what counts is the deficit, with resistance training and sufficient protein (for the general population 1.2-1.6 g per kg body weight per day) to preserve lean mass.",
    },
    forWhom: {
      nl: "Volwassenen die in het algemeen gezond, lichamelijk actief of sportief zijn. Het abstract noemt geen aparte aanbevelingen voor 40- tot 70-jarigen.",
      en: "Adults who are generally healthy, physically active or athletic. The abstract gives no separate recommendations for people aged 40 to 70.",
    },
    scale: {
      nl: "Standpunt in 15 punten, goedgekeurd door de onderzoekscommissie van de ISSN; het abstract noemt geen aantal studies.",
      en: "Position in 15 points, approved by the ISSN Research Committee; the abstract reports no number of studies.",
    },
    caveat: {
      nl: "Het gaat om een oordeel van deskundigen over de literatuur, niet om nieuw onderzoek. De hogere eiwitbereiken (1,6-2,2 en 1,9-3,2 g per kg) gelden voor mensen die krachttraining doen, de hoogste voor magere getrainde mensen in een energietekort.",
      en: "This is an expert judgement of the literature, not new research. The higher protein ranges (1.6-2.2 and 1.9-3.2 g per kg) apply to people doing resistance training, the highest to lean trained people in an energy deficit.",
    },
    lastUpdated: "2026-10-14",
    relatedStudies: [
      "issn-position-stand-dieten-lichaamssamenstelling",
      "intermitterend-vasten-krachttraining-lichaamssamenstelling",
      "caloriebeperking-training-vetvrije-skeletspiermassa",
      "krachttraining-kwalitatief-gewichtsverlies",
    ],
  },
  {
    slug: "koudwaterdompeling-herstel-adaptatie-umbrella-2026",
    pillar: "herstel",
    rating: "C",
    authors:
      "Berjisian E, Miraftabi H, Ihsan M, Homer KA, Kendall K, Roberts L, Abbiss C",
    year: 2026,
    journal: "Sports Medicine - Open 12(1):145",
    doi: "10.1186/s40798-026-01116-8",
    pmid: "42816732",
    url: "https://pubmed.ncbi.nlm.nih.gov/42816732/",
    studyType: {
      nl: "Umbrella review van systematische reviews met meta-analyse",
      en: "Umbrella review of systematic reviews with meta-analysis",
    },
    topic: {
      nl: "Koudwaterdompeling na inspanning: herstel van prestatie en trainingsadaptatie",
      en: "Strategic Application of Post-exercise Cold-Water Immersion to Enhance Performance Recovery and Adaptation: An Umbrella Review of 15 Published Systematic Reviews with Meta-analysis",
    },
    summary: {
      nl: "Deze umbrella review bundelt 15 meta-analyses, gepubliceerd tussen 2011 en 2025, met samen 161 unieke studies bij gezonde mensen. Na een koudwaterbad verbeterde het spiervermogen 24 uur na intensieve inspanning en 24 tot 48 uur na excentrische inspanning, en de sprongprestatie na 24 tot 48 uur, al was de sprongprestatie in de eerste uren juist verminderd. Spierpijn nam af tot 96 uur en creatinekinase was tussen 24 en 72 uur lager. Spierkracht verbeterde niet. Bij herhaald gebruik remde koudwaterdompeling de winst in kracht en spiermassa door krachttraining. De auteurs noemen protocollen van 10 tot 15 minuten bij 10 tot 15 of 5 tot 10 °C als meest effectief, maar de zekerheid van het bewijs is laag tot zeer laag en een optimale temperatuur is niet aangetoond.",
      en: "This umbrella review pools 15 meta-analyses published between 2011 and 2025, covering 161 unique studies in healthy people. After cold-water immersion, muscular power improved at 24 h after high-intensity exercise and at 24-48 h after eccentric exercise, and jump performance at 24-48 h, although jump performance was impaired in the first hours. Muscle soreness was reduced up to 96 h and creatine kinase was lower between 24 and 72 h. Muscular strength did not improve. With chronic use, cold-water immersion impaired strength and hypertrophic gains from resistance training. The authors name protocols of 10-15 min at 10-15 or 5-10 °C as most effective, but the certainty of evidence is low to very low and an optimal temperature has not been shown.",
    },
    practice: {
      nl: "De bibliotheek bevatte al drie meta-analyses over koudwaterdompeling en kortetermijnherstel; dit is de eerste bron die het langetermijneffect op krachttraining meeneemt. Voor wie traint om kracht en spiermassa op te bouwen of te behouden, is een koudwaterbad na elke krachtsessie dus geen neutrale gewoonte. REZA ziet het hooguit als middel voor momenten waarop snel herstel voor een volgende inspanning belangrijker is dan de trainingsprikkel, niet als vast onderdeel na elke training.",
      en: "The library already held three meta-analyses on cold-water immersion and short-term recovery; this is the first source that covers the long-term effect on resistance training. For people training to build or maintain strength and muscle, a cold bath after every strength session is therefore not a neutral habit. REZA sees it at most as a tool for moments when quick recovery for the next effort matters more than the training stimulus, not as a fixed part of every session.",
    },
    limitation: {
      nl: "De methodologische kwaliteit van de opgenomen reviews was laag tot kritiek laag en de zekerheid van het bewijs laag tot zeer laag, vooral door inconsistentie en onnauwkeurigheid. Het abstract geeft geen effectgroottes en geen aparte uitkomsten per leeftijdsgroep.",
      en: "Methodological quality of the included reviews was low to critically low and certainty of evidence was low to very low, mainly due to inconsistency and imprecision. The abstract gives no effect sizes and no separate outcomes by age group.",
    },
    plainTitle: {
      nl: "Helpt een koudwaterbad na het sporten, en wat doet het met krachttraining?",
      en: "Does a cold-water bath after exercise help, and what does it do to strength training?",
    },
    verdict: {
      nl: "Deels: minder spierpijn tot 96 uur en beter spiervermogen na 24 uur, maar geen betere spierkracht, en bij herhaald gebruik minder winst in kracht en spiermassa.",
      en: "Partly: less muscle soreness up to 96 h and better muscular power after 24 h, but no better muscular strength, and with chronic use smaller gains in strength and muscle mass.",
    },
    forWhom: {
      nl: "Gezonde mensen, in de onderliggende studies vooral sporters. Het abstract noemt geen aparte uitkomsten voor 40- tot 70-jarigen.",
      en: "Healthy people, mostly athletes in the underlying studies. The abstract reports no separate outcomes for people aged 40 to 70.",
    },
    scale: {
      nl: "15 meta-analyses met samen 161 unieke studies.",
      en: "15 meta-analyses covering 161 unique studies.",
    },
    caveat: {
      nl: "Het bewijs is van lage tot zeer lage zekerheid en de onderliggende reviews zijn van lage kwaliteit. De voordelen hangen af van de uitkomst en het moment van meten; voor duurprestatie was er alleen direct na het bad een verbetering en geen later voordeel. Een latere meta-analyse (Jeon 2026, PMID 42870311) vond voor spierpijn, creatinekinase en myoglobine geen aantoonbaar verschil tussen ongeveer 5, 10 en 15 °C.",
      en: "The evidence is of low to very low certainty and the underlying reviews are of low quality. The benefits depend on the outcome and timing of measurement; endurance performance improved only immediately after immersion, with no later benefit. A later meta-analysis (Jeon 2026, PMID 42870311) found no demonstrable difference between roughly 5, 10 and 15 °C for muscle soreness, creatine kinase and myoglobin.",
    },
    lastUpdated: "2026-10-20",
    relatedStudies: [
      "koudwaterdompeling-versus-passief-herstel-prestatie",
      "koudwaterdompeling-herstel-fysieke-prestatie-herzien",
      "koudwaterdompeling-vergelijking-herstelmethoden",
    ],
  },
  {
    slug: "koolhydraat-mondspoelen-prestatie-2026",
    pillar: "prestatie",
    rating: "B",
    authors:
      "Zalagkitis C, Kraniotaki A, Simitzis N, Dallas K, Moustogiannis A, Chatzinikita E, Paradisis G, Tenta R, Maridaki M, Veskoukis A, Metsios G, Philippou A, Chryssanthopoulos C, Dinas PC",
    year: 2026,
    journal: "Nutrients 18(18):3099",
    doi: "10.3390/nu18183099",
    pmid: "42797082",
    url: "https://pubmed.ncbi.nlm.nih.gov/42797082/",
    studyType: {
      nl: "Systematische review met meta-analyse van gecontroleerde cross-overstudies",
      en: "Systematic review with meta-analysis of controlled crossover trials",
    },
    topic: {
      nl: "Mondspoelen met koolhydraten en inspanningsvermogen en prestatie",
      en: "Effects of Carbohydrate Mouth Rinse on Human Capacity and Performance: A Systematic Review and Meta-Analysis of 90 Controlled Trials",
    },
    summary: {
      nl: "90 gecontroleerde cross-overstudies bij volwassenen van elk gezondheids- en fitheidsniveau, die vóór en tijdens een inspanning de mond spoelden met een koolhydraatoplossing. Spoelen gaf kleine verbeteringen in afgelegde afstand (g = 0,17; 95% BI 0,03 tot 0,30), prestatietijd (g = −0,15; 95% BI −0,25 tot −0,05), snelheid (g = 0,17; 95% BI 0,05 tot 0,30), geleverde arbeid (g = 0,25; 95% BI 0,08 tot 0,41) en maximale vrijwillige spierkracht (g = 0,18; 95% BI 0,02 tot 0,34). Op spieruithoudingsvermogen, maximaal vermogen en VO2max werd geen effect gevonden.",
      en: "90 controlled crossover trials in adults of any health and fitness status who rinsed their mouth with a carbohydrate solution before and during exercise. Rinsing produced small improvements in distance covered (g = 0.17; 95% CI 0.03 to 0.30), performance time (g = −0.15; 95% CI −0.25 to −0.05), speed (g = 0.17; 95% CI 0.05 to 0.30), workload (g = 0.25; 95% CI 0.08 to 0.41) and maximum voluntary contraction (g = 0.18; 95% CI 0.02 to 0.34). No effect was found on muscular endurance, maximum power output or VO2max.",
    },
    practice: {
      nl: "De bibliotheek bevatte al onderzoek naar het innemen van koolhydraten rond duur- en krachttraining; dit vult daar het spoelen zonder doorslikken aan. De winst is klein en hangt af van de uitkomst. Voor REZA is het een detail voor wie de eigen prestatie tijdens een inspanning wil verfijnen, geen onderdeel van de basis van een programma.",
      en: "The library already covered carbohydrate intake around endurance and strength training; this adds rinsing without swallowing. The gain is small and depends on the outcome. For REZA it is a detail for people who want to fine-tune performance during a session, not part of the foundation of a programme.",
    },
    limitation: {
      nl: "Het bewijs geldt vooral voor mannelijke deelnemers. Het gaat om acute effecten binnen één inspanning. Voor maximale vrijwillige spierkracht is het bewijs minder robuust. Het abstract noemt geen GRADE-beoordeling van de zekerheid van het bewijs.",
      en: "The evidence mainly applies to male participants. Effects are acute, within a single exercise session. The evidence for maximum voluntary contraction is less robust. The abstract reports no GRADE assessment of certainty of evidence.",
    },
    plainTitle: {
      nl: "Helpt mondspoelen met koolhydraten tijdens het sporten?",
      en: "Does rinsing your mouth with carbohydrate help during exercise?",
    },
    verdict: {
      nl: "Een beetje: kleine verbeteringen in onder meer afgelegde afstand (g = 0,17) en geleverde arbeid (g = 0,25), maar geen effect op spieruithoudingsvermogen, maximaal vermogen of VO2max.",
      en: "A little: small improvements in, among others, distance covered (g = 0.17) and workload (g = 0.25), but no effect on muscular endurance, maximum power output or VO2max.",
    },
    forWhom: {
      nl: "Volwassenen ouder dan 18 jaar van elk gezondheids- en fitheidsniveau, in de onderzochte studies vooral mannen. Het abstract noemt geen aparte uitkomsten voor 40- tot 70-jarigen.",
      en: "Adults over 18 of any health and fitness status, mostly men in the included studies. The abstract reports no separate outcomes for people aged 40 to 70.",
    },
    scale: {
      nl: "90 gecontroleerde cross-overstudies.",
      en: "90 controlled crossover trials.",
    },
    caveat: {
      nl: "De effecten zijn klein en verschillen per uitkomst. Spoelen is vergeleken met een controleconditie, niet met het werkelijk innemen van koolhydraten; of spoelen innemen kan vervangen, zegt dit onderzoek niet.",
      en: "The effects are small and differ by outcome. Rinsing was compared with a control condition, not with actually ingesting carbohydrate; this research does not say whether rinsing can replace ingestion.",
    },
    lastUpdated: "2026-09-28",
    relatedStudies: [
      "acute-koolhydraatinname-duurprestatie",
      "acute-koolhydraatinname-krachttrainingsprestatie",
    ],
  },
  {
    slug: "valpreventie-multifactoriele-interventies-cochrane-2026",
    pillar: "prestatie",
    rating: "B",
    authors: "Swarnalatha C, Wood L, Newell P, Clark CE, Adedire O, Clemson L, Sherrington C, Lamb SE",
    year: 2026,
    journal: "Cochrane Database of Systematic Reviews 9:CD012221",
    doi: "10.1002/14651858.CD012221.pub3",
    pmid: "42764178",
    url: "https://pubmed.ncbi.nlm.nih.gov/42764178/",
    studyType: {
      nl: "Cochrane systematische review met meta-analyse (update)",
      en: "Cochrane systematic review with meta-analysis (update)",
    },
    topic: {
      nl: "Multifactoriële en meervoudige interventies om vallen te voorkomen bij thuiswonende ouderen",
      en: "Multifactorial and multiple component interventions for preventing falls in older people living in the community",
    },
    summary: {
      nl: "Deze update van een Cochrane-review bundelt 110 gerandomiseerde studies met 48.919 thuiswonende mensen van 60 jaar en ouder. Programma's die per persoon op diens valrisicofactoren worden afgestemd (multifactorieel) verminderen mogelijk het aantal valpartijen (rate ratio 0,76; 95% BI 0,67 tot 0,87) en het risico om herhaaldelijk te vallen (RR 0,87) ten opzichte van gebruikelijke zorg, met lage zekerheid. Op het risico om überhaupt te vallen hadden ze weinig of geen effect. Vergeleken met alleen voorlichting gaven ze geen extra voordeel, en vergeleken met oefenen is het effect onzeker. Programma's met voor iedereen dezelfde onderdelen (meervoudig) hadden weinig of geen effect op het aantal valpartijen.",
      en: "This Cochrane update pools 110 randomised trials with 48,919 community-dwelling people aged 60 and over. Programmes tailored to each person's fall risk factors (multifactorial) may reduce the rate of falls (rate ratio 0.76; 95% CI 0.67 to 0.87) and the risk of recurrent falls (RR 0.87) compared with usual care, with low certainty. They had little or no effect on the risk of falling at all. Compared with falls advice or education they gave no additional benefit, and compared with exercise the effect is uncertain. Programmes giving everyone the same components (multiple component) had little or no effect on the rate of falls.",
    },
    practice: {
      nl: "Een uitgebreid, op maat gemaakt valpreventieprogramma is niet vanzelf beter dan een goed oefenprogramma: ten opzichte van oefenen is het effect onzeker. Voor REZA betekent dit dat training voor kracht en balans de kern blijft; waar iemand medische risicofactoren voor vallen heeft, hoort de beoordeling daarvan bij de huisarts.",
      en: "An extensive, tailored falls prevention programme is not automatically better than a good exercise programme: compared with exercise the effect is uncertain. For REZA this means strength and balance training remains the core; where someone has medical risk factors for falls, assessing those belongs with their GP.",
    },
    limitation: {
      nl: "De zekerheid van het bewijs was voor de meeste vergelijkingen laag, door risico op vertekening en grote verschillen tussen studies (bij het aantal valpartijen I² = 92%). Mensen met een beroerte of de ziekte van Parkinson waren uitgesloten.",
      en: "Certainty of evidence was low for most comparisons, due to risk of bias and large heterogeneity between studies (I² = 92% for rate of falls). People with stroke or Parkinson's disease were excluded.",
    },
    plainTitle: {
      nl: "Helpen valpreventieprogramma's op maat bij thuiswonende ouderen?",
      en: "Do tailored falls prevention programmes help older people living at home?",
    },
    verdict: {
      nl: "Mogelijk iets minder valpartijen (rate ratio 0,76) dan bij gebruikelijke zorg, maar geen extra voordeel ten opzichte van voorlichting, en onzeker ten opzichte van oefenen.",
      en: "Possibly somewhat fewer falls (rate ratio 0.76) than with usual care, but no added benefit over falls advice or education, and uncertain compared with exercise.",
    },
    forWhom: {
      nl: "Thuiswonende mensen van 60 jaar en ouder. Niet onderzocht bij mensen met een beroerte of de ziekte van Parkinson.",
      en: "Community-dwelling people aged 60 and over. Not studied in people with stroke or Parkinson's disease.",
    },
    scale: {
      nl: "110 gerandomiseerde studies met samen 48.919 deelnemers.",
      en: "110 randomised trials with a total of 48,919 participants.",
    },
    caveat: {
      nl: "De meeste uitkomsten hebben een lage zekerheid. Het gaat om groepsgemiddelden; een persoonlijk valrisico wordt door een arts beoordeeld.",
      en: "Most outcomes have low certainty. These are group averages; an individual's fall risk is assessed by a doctor.",
    },
    lastUpdated: "2026-09-23",
    relatedStudies: ["powertraining-valrisico-functionele-capaciteit-ouderen", "progressieve-krachttraining-ouderen-fysiek-functioneren"],
  },
  {
    slug: "training-botgezondheid-onderarm-vrouwen-2026",
    pillar: "training",
    rating: "C",
    authors: "Reverte-Pagola G, Gil-Delgado JL, Wing D, Sañudo B",
    year: 2026,
    journal: "Current Osteoporosis Reports 24(1):40",
    doi: "10.1007/s11914-026-00988-9",
    pmid: "42771253",
    url: "https://pubmed.ncbi.nlm.nih.gov/42771253/",
    studyType: {
      nl: "Systematische review met meta-analyse van gecontroleerde studies",
      en: "Systematic review with meta-analysis of controlled trials",
    },
    topic: {
      nl: "Training en botgezondheid van onderarm en pols bij vrouwen: soort en intensiteit van oefenen",
      en: "Exercise Improves Upper-Limb Bone Health in Women: A Systematic Review and Meta-Analysis of Exercise Type and Intensity",
    },
    summary: {
      nl: "26 gecontroleerde studies met 1.880 vrouwen. Gemiddeld verbeterde oefenen de botuitkomsten van arm en pols (gestandaardiseerd verschil 1,05; 95% BI 0,68 tot 1,43), maar de verschillen tussen studies waren zeer groot (I² = 91%) en het voorspellingsinterval liep van −0,96 tot 3,06: het effect kan per programma en groep sterk verschillen. Gecombineerde en dynamische, gewichtdragende programma's en programma's met hoge of matig hoge intensiteit kwamen er in verkennende analyses gunstig uit. Het effect op het aantal polsbreuken is onbekend.",
      en: "26 controlled trials with 1,880 women. On average, exercise improved upper-limb bone outcomes (standardised mean difference 1.05; 95% CI 0.68 to 1.43), but heterogeneity was very high (I² = 91%) and the prediction interval ranged from −0.96 to 3.06: effects may vary substantially across programmes and populations. Combined and dynamic weight-bearing programmes and high or moderate-to-high intensity programmes looked favourable in exploratory analyses. The effect on wrist fracture incidence is unknown.",
    },
    practice: {
      nl: "Een aanwijzing, geen regel: gevarieerde, gewichtdragende en geleidelijk zwaardere training lijkt ook voor arm- en polsbotten zinvol. Omdat alleen tussenuitkomsten zijn gemeten (botdichtheid, geen breuken), beloven we geen preventie van polsbreuken.",
      en: "A pointer, not a rule: varied, weight-bearing and progressively heavier training appears worthwhile for arm and wrist bones too. Because only surrogate outcomes were measured (bone density, not fractures), REZA does not promise prevention of wrist fractures.",
    },
    limitation: {
      nl: "Zeer lage zekerheid van bewijs (GRADE) voor botdichtheid van de pols gemeten met DXA; zeer grote heterogeniteit; alleen tussenuitkomsten; de indeling naar intensiteit verschilt per type oefening en is niet onderling vergelijkbaar.",
      en: "Very low certainty of evidence (GRADE) for DXA-measured distal radius bone density; very high heterogeneity; surrogate outcomes only; intensity categories are modality-specific and not directly comparable.",
    },
    plainTitle: {
      nl: "Maakt training de botten van onderarm en pols sterker bij vrouwen?",
      en: "Does exercise strengthen forearm and wrist bones in women?",
    },
    verdict: {
      nl: "Mogelijk wel: gemiddeld een positief effect op de botwaarden, maar met zeer lage zekerheid en grote verschillen tussen programma's. Of er minder polsbreuken door komen, is niet onderzocht.",
      en: "Possibly: on average a positive effect on bone measures, but with very low certainty and large differences between programmes. Whether it reduces wrist fractures was not studied.",
    },
    forWhom: {
      nl: "Vrouwen in gecontroleerde trainingsstudies. Het abstract noemt geen specifieke leeftijdsgroep.",
      en: "Women in controlled exercise trials. The abstract does not specify an age group.",
    },
    scale: {
      nl: "26 gecontroleerde studies met samen 1.880 vrouwen.",
      en: "26 controlled trials with a total of 1,880 women.",
    },
    caveat: {
      nl: "Zeer lage zekerheid en grote spreiding. De auteurs noemen hun analyses van soort en intensiteit hypothesevormend.",
      en: "Very low certainty and wide variation. The authors describe their analyses of type and intensity as hypothesis-generating.",
    },
    lastUpdated: "2026-09-23",
    relatedStudies: ["oefening-botdichtheid-postmenopauzale-vrouwen"],
  },
  {
    slug: "creatine-krachttraining-zestigplussers-2026",
    pillar: "voeding",
    rating: "B",
    authors: "Yao L, Yang D, Gao J",
    year: 2026,
    journal: "Frontiers in Nutrition 13:1919884",
    doi: "10.3389/fnut.2026.1919884",
    pmid: "42712402",
    url: "https://pubmed.ncbi.nlm.nih.gov/42712402/",
    studyType: {
      nl: "Systematische review met drieniveau-meta-analyse van gerandomiseerde studies",
      en: "Systematic review with three-level meta-analysis of randomised trials",
    },
    topic: {
      nl: "Creatine naast krachttraining bij 60-plussers: kracht, spiermassa en fysiek functioneren",
      en: "Creatine alongside strength training in adults over 60",
    },
    summary: {
      nl: "Elf gerandomiseerde studies vergeleken krachttraining mét creatine met krachttraining zónder creatine bij volwassenen van 60 jaar en ouder. Creatine gaf een kleine maar duidelijke extra toename in spierkracht (g = 0,31; 95% BI 0,18 tot 0,45), met volgens GRADE een redelijke zekerheid van bewijs. De gebundelde effecten op spiermassa (g = 0,35; 95% BI −0,09 tot 0,78) en op fysiek functioneren (g = 0,47; 95% BI −0,08 tot 1,03; p = 0,086) waren niet statistisch significant, met een lage respectievelijk zeer lage zekerheid.",
      en: "Eleven randomised trials compared strength training with creatine against strength training without it in adults aged 60 and over. Creatine produced a small but clear additional gain in muscle strength (g = 0.31, 95% CI 0.18 to 0.45), with moderate certainty of evidence under GRADE. The pooled effects on muscle mass (g = 0.35, 95% CI −0.09 to 0.78) and physical function (g = 0.47, 95% CI −0.08 to 1.03, p = 0.086) were not statistically significant, at low and very low certainty respectively.",
    },
    practice: {
      nl: "Dit sluit aan bij wat de bibliotheek al liet zien voor jongere sporters, en maakt het beeld voor 60-plussers scherper: de winst zit in de kracht, en die winst is bescheiden. De training zelf blijft het werkzame deel; creatine is hoogstens een aanvulling daarop.",
      en: "This aligns with what the library already showed for younger trainees and sharpens the picture for people over 60: the gain sits in strength, and that gain is modest. The training itself remains the effective part; creatine is at most an addition to it.",
    },
    limitation: {
      nl: "De auteurs schrijven uitdrukkelijk dat de bevindingen niet zonder meer gelden voor kwetsbare, sarcopene of functioneel beperkte ouderen. Dosis, laadfase, duur van de interventie, trainingsfrequentie, trainingsintensiteit, geslacht en meetlocatie verklaarden de verschillen tussen studies niet.",
      en: "The authors state explicitly that the findings should not be extrapolated to frail, sarcopenic or functionally limited older adults. Dose, loading phase, intervention length, training frequency, training intensity, sex and testing site did not explain the variation between studies.",
    },
    plainTitle: {
      nl: "Helpt creatine bij krachttraining na uw zestigste?",
      en: "Does creatine help with strength training after 60?",
    },
    verdict: {
      nl: "Een beetje: de krachttoename valt met creatine iets hoger uit (g = 0,31), maar voor spiermassa en dagelijks functioneren is geen aantoonbaar verschil gevonden.",
      en: "A little: strength gains are somewhat larger with creatine (g = 0.31), but no demonstrable difference was found for muscle mass or everyday physical function.",
    },
    forWhom: {
      nl: "Over het algemeen gezonde volwassenen van 60 jaar en ouder die krachttraining doen. Niet onderzocht bij kwetsbare of sarcopene ouderen.",
      en: "Generally healthy adults aged 60 and over who do strength training. Not studied in frail or sarcopenic older adults.",
    },
    scale: {
      nl: "Elf gerandomiseerde studies, samengebracht in een drieniveau-meta-analyse.",
      en: "Eleven randomised trials, combined in a three-level meta-analysis.",
    },
    caveat: {
      nl: "De extra winst is klein en geldt alleen voor kracht. Voor spiermassa en fysiek functioneren was de zekerheid van het bewijs laag tot zeer laag.",
      en: "The additional gain is small and applies to strength only. For muscle mass and physical function the certainty of evidence was low to very low.",
    },
    lastUpdated: "2026-09-14",
    relatedStudies: [
      "creatine-in-combinatie-met-krachttraining",
      "creatine-lichaamssamenstelling-krachttraining",
      "creatine-vetvrije-massa-kracht-botdichtheid-postmenopauzaal",
    ],
  },
  {
    slug: "repetitietempo-en-spiergroei-2026",
    pillar: "training",
    rating: "B",
    authors:
      "Enes A, Piñero A, Hermann T, Zamanzadeh A, Hennessy T, Montenegro D, Parnell C, Jia A, Weitzman T, Wolf M, Korakakis PA, Swinton PA, Schoenfeld BJ",
    year: 2025,
    journal: "Journal of Strength and Conditioning Research 39(12):1331-1339",
    doi: "10.1519/JSC.0000000000005302",
    pmid: "42709703",
    url: "https://pubmed.ncbi.nlm.nih.gov/42709703/",
    studyType: {
      nl: "Systematische review met bayesiaanse meta-analyse",
      en: "Systematic review with Bayesian meta-analysis",
    },
    topic: {
      nl: "Hoe langzaam moet een herhaling? Repetitietempo en spiergroei",
      en: "How slow should a repetition be? Repetition tempo and hypertrophy",
    },
    summary: {
      nl: "Veertien studies vergeleken een langzamer tempo (1,7 tot 4,5 seconden per herhaling, gemiddeld ongeveer 3,5 seconde) met een sneller tempo (0,3 tot 2 seconden, gemiddeld ongeveer 1 seconde), waarbij alle overige trainingsvariabelen gelijk waren gehouden. Binnen de groepen groeiden beide vergelijkbaar (sneller 0,43; 95% CrI 0,29 tot 0,58 en langzamer 0,34; 95% CrI 0,22 tot 0,47). Het onderlinge verschil was triviaal en viel licht in het voordeel van sneller uit (0,09; 95% CrI −0,04 tot 0,22), met een lage kans dat dat verschil zelfs maar klein is (p = 0,450).",
      en: "Fourteen studies compared a slower tempo (1.7 to 4.5 seconds per repetition, averaging about 3.5 seconds) with a faster one (0.3 to 2 seconds, averaging about 1 second), holding all other training variables constant. Within-group growth was comparable (faster 0.43, 95% CrI 0.29 to 0.58; slower 0.34, 95% CrI 0.22 to 0.47). The pairwise difference was trivial and slightly favoured the faster tempo (0.09, 95% CrI −0.04 to 0.22), with a low probability that the difference is even small (p = 0.450).",
    },
    practice: {
      nl: "Tempo is geen knop waar veel spiergroei achter zit. Rustig en gecontroleerd bewegen blijft in de begeleiding staan om andere redenen; om spiergroei uit te lokken is het voorschrijven van een precies tempo niet nodig.",
      en: "Tempo is not a dial with much hypertrophy behind it. Controlled movement stays in REZA's coaching for other reasons; prescribing a precise tempo is not needed to drive muscle growth.",
    },
    limitation: {
      nl: "Subgroepanalyses naar spieractie (excentrisch of concentrisch), lichaamsregio (boven- of onderlichaam) en trainen tot falen gaven triviale tot kleine effecten, met per analyse wisselende zekerheid. De tijdschriftuitgave dateert van december 2025; de publicatie is op 8 september 2026 in PubMed opgenomen.",
      en: "Subgroup analyses by muscle action (eccentric or concentric), body region (upper or lower) and training to failure produced trivial to small effects, with certainty varying by analysis. The journal issue is dated December 2025; the record was indexed in PubMed on 8 September 2026.",
    },
    plainTitle: {
      nl: "Maakt het uit hoe snel u een herhaling uitvoert?",
      en: "Does it matter how fast you perform a repetition?",
    },
    verdict: {
      nl: "Nauwelijks: sneller en langzamer tillen leverden vergelijkbare spiergroei op, met een triviaal verschil van 0,09 (95% geloofwaardigheidsinterval −0,04 tot 0,22).",
      en: "Barely: faster and slower lifting produced comparable muscle growth, with a trivial difference of 0.09 (95% credible interval −0.04 to 0.22).",
    },
    forWhom: {
      nl: "Gezonde volwassenen die krachttraining doen, in studies waarin alle overige trainingsvariabelen gelijk waren gehouden.",
      en: "Healthy adults who strength train, in studies where all other training variables were held constant.",
    },
    scale: {
      nl: "Veertien studies die tempo's van ongeveer één seconde vergeleken met tempo's van ongeveer 3,5 seconde per herhaling.",
      en: "Fourteen studies comparing tempos of roughly one second with tempos of roughly 3.5 seconds per repetition.",
    },
    caveat: {
      nl: "Onder specifieke omstandigheden kunnen er wél verschillen ontstaan; de zekerheid van de schattingen verschilde per deelanalyse.",
      en: "Differences may still emerge under specific conditions; the certainty of the estimates varied across sub-analyses.",
    },
    lastUpdated: "2026-09-14",
    relatedStudies: ["excentrisch-versus-concentrisch-hypertrofie"],
  },
  {
    slug: "eiwitinname-knijpkracht-postmenopauzale-vrouwen-2026",
    pillar: "voeding",
    rating: "C",
    authors:
      "Pérez-López FR, Fernández-Alonso AM, Losa-Puig H, García-Alfaro P",
    year: 2026,
    journal: "Menopause (vooruitpublicatie)",
    doi: "10.1097/GME.0000000000002870",
    pmid: "42709647",
    url: "https://pubmed.ncbi.nlm.nih.gov/42709647/",
    studyType: {
      nl: "Systematische review met meta-analyse van observationeel onderzoek",
      en: "Systematic review with meta-analysis of observational research",
    },
    topic: {
      nl: "Hogere eiwitinname en knijpkracht bij postmenopauzale vrouwen",
      en: "Higher protein intake and handgrip strength in postmenopausal women",
    },
    summary: {
      nl: "Zeven studies met samen 8.922 postmenopauzale vrouwen lieten zien dat een hogere eiwitinname samenhangt met een hogere knijpkracht (SMD 0,15; 95% BI 0,10 tot 0,20; I² = 6%) vergeleken met een lagere eiwitinname. In dezelfde groep werd ook een lagere body mass index gezien (SMD −0,43; 95% BI −0,68 tot −0,18), al was de heterogeniteit daar hoog (I² = 90%). Voor leeftijd was er geen significant verschil.",
      en: "Seven studies totalling 8,922 postmenopausal women showed that higher protein intake is associated with higher handgrip strength (SMD 0.15, 95% CI 0.10 to 0.20, I² = 6%) compared with lower protein intake. The same group also showed a lower body mass index (SMD −0.43, 95% CI −0.68 to −0.18), although heterogeneity there was high (I² = 90%). No significant difference was found for age.",
    },
    practice: {
      nl: "Knijpkracht wordt vaak gebruikt als eenvoudige maat voor algehele spierkracht. Dit onderzoek verandert niets aan de bestaande afspraken over eiwitinname, maar het ondersteunt ze wel bij een groep waar in de bibliotheek nog weinig over stond.",
      en: "Handgrip strength is often used as a simple proxy for overall muscle strength. This research changes none of the existing agreements about protein intake, but it does support them in a group the library had little on.",
    },
    limitation: {
      nl: "Het gaat om observationeel onderzoek, beoordeeld met de Newcastle-Ottawa-schaal: er is een samenhang gevonden, geen oorzakelijk verband. Het verband is bovendien klein, en bij de body mass index was de heterogeniteit tussen studies hoog.",
      en: "This is observational research, appraised with the Newcastle-Ottawa scale: an association was found, not a causal relationship. The association is also small, and heterogeneity between studies was high for body mass index.",
    },
    plainTitle: {
      nl: "Hangt meer eiwit samen met een sterkere knijpkracht na de overgang?",
      en: "Is more protein associated with stronger grip after menopause?",
    },
    verdict: {
      nl: "Ja, maar het verband is klein: vrouwen met een hogere eiwitinname hadden gemiddeld een iets hogere knijpkracht (SMD 0,15; 95% BI 0,10 tot 0,20).",
      en: "Yes, but the association is small: women with a higher protein intake had slightly higher handgrip strength on average (SMD 0.15, 95% CI 0.10 to 0.20).",
    },
    forWhom: {
      nl: "Postmenopauzale vrouwen.",
      en: "Postmenopausal women.",
    },
    scale: {
      nl: "Zeven studies met samen 8.922 vrouwen.",
      en: "Seven studies totalling 8,922 women.",
    },
    caveat: {
      nl: "Dit is een samenhang en geen bewijs van oorzaak en gevolg: het onderliggende onderzoek is observationeel.",
      en: "This is an association, not proof of cause and effect: the underlying research is observational.",
    },
    lastUpdated: "2026-09-14",
    relatedStudies: [
      "knijpkracht-en-sterfte-bij-ouderen",
      "eiwitinname-behoud-spiermassa-functie",
    ],
  },
  {
    slug: "hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026",
    pillar: "voeding",
    rating: "A",
    authors: "Belfield AE, Korzepa M, Waddell A, Rogers LM, Quinlan JI, Breen L",
    year: 2026,
    journal: "The American Journal of Clinical Nutrition",
    doi: "10.1016/j.ajcnut.2026.101542",
    pmid: "43119536",
    url: "https://pubmed.ncbi.nlm.nih.gov/43119536/",
    studyType: {
      nl: "Systematische review met meta-analyse en meta-regressie van gerandomiseerde studies",
      en: "Systematic review with meta-analysis and meta-regression of randomised trials",
    },
    topic: {
      nl: "Hogere eiwitinname en behoud van vetvrije massa tijdens afvallen bij overgewicht",
      en: "Higher protein intake and preservation of fat-free mass during weight loss with overweight",
    },
    summary: {
      nl: "In 33 gerandomiseerde studies met samen 2.135 deelnemers met overgewicht of obesitas behield een hogere eiwitinname tijdens afvallen door een energietekort iets meer vetvrije massa dan een normale eiwitinname (gemiddeld verschil 0,26 kg; 95% BI 0,04 tot 0,48; I² = 61%) en gaf meer verlies van vetmassa (−0,69 kg; 95% BI −0,95 tot −0,42; I² = 25%). In een verkennende analyse versterkte training het behoud van vetvrije massa bij een hogere eiwitinname (0,49 kg; 95% BI 0,14 tot 0,83). Dat effect was significant bij volwassenen jonger dan 60 jaar (0,60 kg) en niet bij 60-plussers (0,34 kg; 95% BI −0,19 tot 0,87).",
      en: "Across 33 randomised trials totalling 2,135 participants with overweight or obesity, a higher protein intake during energy-restriction weight loss preserved slightly more fat-free mass than a normal protein intake (mean difference 0.26 kg, 95% CI 0.04 to 0.48, I² = 61%) and produced greater fat mass loss (−0.69 kg, 95% CI −0.95 to −0.42, I² = 25%). In an exploratory analysis, exercise augmented fat-free mass preservation with a higher protein intake (0.49 kg, 95% CI 0.14 to 0.83). The effect was significant in adults younger than 60 (0.60 kg) but not in those aged 60 and over (0.34 kg, 95% CI −0.19 to 0.87).",
    },
    practice: {
      nl: "Dit bevestigt wat we al doen tijdens een afvaltraject: voldoende eiwit én krachttraining. Het maakt ook de verwachting eerlijker: het extra behoud van vetvrije massa is gemiddeld een paar honderd gram, kleiner dan eerdere meta-analyses lieten zien. Eiwit is dus een steun, geen wondermiddel; de training blijft het zwaartepunt.",
      en: "This confirms what we already do during a weight-loss phase: enough protein and strength training. It also makes expectations more honest: the extra fat-free mass preserved is a few hundred grams on average, smaller than earlier meta-analyses suggested. Protein is a support, not a miracle; training remains the core.",
    },
    limitation: {
      nl: "Het effect op vetvrije massa is klein en de heterogeniteit tussen studies matig (I² = 61%). Het effect van training is een verkennende analyse. Het verschil in eiwitinname bleek in het model met meerdere factoren geen significante moderator (P = 0,21). Een van de auteurs ontving onderzoeksgeld en vergoedingen van zuivel- en eiwitbedrijven; de andere auteurs melden geen belangenconflict.",
      en: "The effect on fat-free mass is small and heterogeneity between studies moderate (I² = 61%). The exercise effect comes from an exploratory analysis. The difference in protein intake was not a significant moderator in the multivariable model (P = 0.21). One author received research funding and honoraria from dairy and protein companies; the other authors report no conflicts of interest.",
    },
    plainTitle: {
      nl: "Helpt extra eiwit om spiermassa te behouden als u afvalt?",
      en: "Does extra protein help preserve muscle while losing weight?",
    },
    verdict: {
      nl: "Ja, maar het effect is bescheiden: gemiddeld 0,26 kg meer vetvrije massa behouden (95% BI 0,04 tot 0,48), en meer met training erbij.",
      en: "Yes, but the effect is modest: on average 0.26 kg more fat-free mass preserved (95% CI 0.04 to 0.48), and more when combined with exercise.",
    },
    forWhom: {
      nl: "Volwassenen met overgewicht of obesitas die afvallen door een energietekort.",
      en: "Adults with overweight or obesity losing weight through an energy deficit.",
    },
    scale: {
      nl: "33 gerandomiseerde studies met samen 2.135 deelnemers.",
      en: "33 randomised trials totalling 2,135 participants.",
    },
    caveat: {
      nl: "De eiwitinname in de groepen lag gemiddeld rond 0,79 en 1,25 g per kg lichaamsgewicht per dag; het abstract noemt deze waarden in omgekeerde volgorde. Bij 60-plussers was het extra effect met training niet significant.",
      en: "Average protein intakes in the groups were around 0.79 and 1.25 g per kg body weight per day; the abstract lists these values in reverse order. In adults aged 60 and over, the additional effect with exercise was not significant.",
    },
    lastUpdated: "2026-12-02",
    relatedStudies: [
      "caloriebeperking-training-vetvrije-skeletspiermassa",
      "eiwitinname-behoud-spiermassa-functie",
    ],
  },
  {
    slug: "creatine-krachttraining-sit-to-stand-middelbaar-oud-2026",
    pillar: "voeding",
    rating: "C",
    authors: "Yao Y, Niu X",
    year: 2026,
    journal: "Frontiers in Nutrition 13:1936501",
    doi: "10.3389/fnut.2026.1936501",
    // PMID ingevuld bij de ronde van 28-12-2026, na indexering. Cijfers in het abstract zijn gelijk; inhoud en lastUpdated dus ongewijzigd.
    pmid: "43225244",
    url: "https://pubmed.ncbi.nlm.nih.gov/43225244/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Creatine naast krachttraining en opstaan uit een stoel bij volwassenen van middelbare leeftijd en ouder",
      en: "Effects of creatine supplementation combined with resistance training on physical function in middle-aged and older adults: a systematic review and meta-analysis",
    },
    summary: {
      nl: "Acht gerandomiseerde studies (408 deelnemers in de geanalyseerde groepen, gemiddelde leeftijd ongeveer 45 tot 69 jaar) vergeleken krachttraining met creatine met krachttraining met placebo. Vijf studies leverden bruikbare gegevens over sit-to-stand: een gemiddeld effect (Hedges' g = 0,50; 95% BI 0,09 tot 0,91; I2 = 23,3%). Over lopen, balans, vallen, traplopen en pijn was het bewijs beperkt en wisselend.",
      en: "Eight randomised trials (408 participants in the analysed groups, mean age about 45 to 69 years) compared resistance training with creatine against resistance training with placebo. Five trials provided usable sit-to-stand data: a moderate effect (Hedges' g = 0.50; 95% CI 0.09 to 0.91; I2 = 23.3%). Evidence on walking, balance, falls, stair climbing and pain was limited and inconsistent.",
    },
    practice: {
      nl: "Een aanvulling op de creatine-records in de bibliotheek, nu met een functionele maat die dichter bij het dagelijks leven ligt dan spiermassa. De training blijft de basis; creatine is hooguit een kleine aanvulling. De enige toegestane EU-claim (3 g per dag, herhaalde korte intensieve inspanning) wordt hier niet door uitgebreid.",
      en: "An addition to the creatine records in the library, now with a functional measure closer to daily life than muscle mass. Training remains the foundation; creatine is at most a small add-on. The only authorised EU claim (3 g per day, repeated short high-intensity bouts) is not extended by this study.",
    },
    limitation: {
      nl: "Slechts vijf studies in de meta-analyse; alle vijf met 'enige zorgen' over vertekening. Geen beoordeling van publicatiebias mogelijk. Deelnemers uiteenlopend (ook frailty, Parkinson, artrose); de inclusie liep op gemiddelde leeftijd van de studie, sommige studies kunnen jongere deelnemers hebben gehad dan 45. Schatting van enkele spreidingsmaten berust op een aanname.",
      en: "Only five trials in the meta-analysis, all with 'some concerns' about bias. Publication bias could not be assessed. Participants varied (including frailty, Parkinson's, osteoarthritis); inclusion was based on study mean age, so some studies may have included participants younger than 45. Some standard deviations were estimated from an assumed correlation.",
    },
    conflictOfInterest: {
      nl: "Auteurs melden geen commerciële of financiele belangenverstrengeling; financiering via Chinese sportwetenschappelijke onderzoeksfondsen.",
      en: "Authors declare no commercial or financial conflict of interest; funded by Chinese sport-science research grants.",
    },
    plainTitle: { nl: "Helpt creatine u makkelijker uit een stoel omhoog?", en: "Does creatine help you rise from a chair more easily?" },
    verdict: {
      nl: "Mogelijk een beetje: gemiddeld effect op sit-to-stand (g = 0,50), maar met een breed betrouwbaarheidsinterval en weinig studies.",
      en: "Possibly a little: moderate effect on sit-to-stand (g = 0.50), but with a wide confidence interval and few studies.",
    },
    forWhom: {
      nl: "Volwassenen van middelbare leeftijd en ouder die krachttraining doen; gemiddelde leeftijd in de studies ongeveer 45 tot 69 jaar.",
      en: "Middle-aged and older adults doing resistance training; mean age in the trials about 45 to 69 years.",
    },
    scale: { nl: "8 gerandomiseerde studies, 5 in de meta-analyse; 408 deelnemers in de geanalyseerde groepen.", en: "8 randomised trials, 5 in the meta-analysis; 408 participants in the analysed groups." },
    caveat: {
      nl: "Weinig studies met enige zorgen over kwaliteit. Over lopen, balans en vallen valt niets te zeggen. Het zegt niets over creatine zonder krachttraining.",
      en: "Few studies with some concerns about quality. Nothing can be said about walking, balance or falls. It says nothing about creatine without strength training.",
    },
    lastUpdated: "2026-12-17",
    relatedStudies: ["creatine-krachttraining-zestigplussers-2026", "creatine-vetvrije-massa-kracht-botdichtheid-postmenopauzaal"],
  },
  {
    slug: "creatine-umbrella-review-gezondheid-prestatie-2026",
    pillar: "voeding",
    rating: "C",
    authors: "Almeida NR, Santos MAF, Fernandes JR, Brito MA, Costa KF, Soto DAS, Pérez DV, Aedo-Muñoz E, Aidar FJ, Barreto LBM, Nóbrega OT, Brito CJ",
    year: 2026,
    journal: "Nutrients 18(22)",
    doi: "10.3390/nu18223776",
    pmid: "43092893",
    url: "https://pubmed.ncbi.nlm.nih.gov/43092893/",
    studyType: { nl: "Umbrella review van systematische reviews met meta-analyse", en: "Umbrella review of systematic reviews and meta-analyses" },
    topic: {
      nl: "Creatine en gezondheids- en prestatie-uitkomsten: overzicht van 45 reviews",
      en: "Creatine Supplementation Across Health and Performance Outcomes: An Umbrella Review of Systematic Reviews and Meta-Analyses",
    },
    summary: {
      nl: "Een overzicht van 45 systematische reviews met meta-analyse. Creatine liet gunstige effecten zien op sommige maten van kracht, vermogen, vetvrije massa en fysieke functie, consistenter naast krachttraining. Bij uithoudingsvermogen, herstel, ontsteking en mentale gezondheid was het beeld wisselend. Serumcreatinine steeg; de GFR gemeten met Cr-EDTA en urinemarkers voor nierschade veranderden niet significant, maar bewijs over nierveiligheid op lange termijn is beperkt.",
      en: "An overview of 45 systematic reviews with meta-analysis. Creatine showed favourable effects on selected measures of strength, power, lean mass and physical function, more consistent alongside resistance training. For endurance, recovery, inflammation and mental health the picture was mixed. Serum creatinine rose; GFR measured with Cr-EDTA and urinary kidney-injury markers did not change significantly, but long-term renal safety evidence is limited.",
    },
    practice: {
      nl: "Dient als bovenlaag bij de losse creatine-records: de richting is consistent, de zekerheid niet. REZA noemt creatine nooit als vervanger van training en blijft bij de toegestane EU-claim. Bij nieraandoening of medicatie: eerst overleg met arts of apotheker.",
      en: "Serves as an overarching layer above the individual creatine records: the direction is consistent, the certainty is not. REZA never presents creatine as a substitute for training and keeps to the authorised EU claim. With kidney disease or medication: talk to a doctor or pharmacist first.",
    },
    limitation: {
      nl: "Geen enkele review haalde hoge betrouwbaarheid volgens AMSTAR-2 en bijna de helft werd als kritiek laag beoordeeld. 395 unieke studies leverden 1001 inclusies op: overeenstemming tussen reviews is geen onafhankelijke herhaling. Vooral gezonde of sportieve populaties.",
      en: "No review achieved high confidence on AMSTAR-2 and nearly half were rated critically low. 395 unique studies accounted for 1001 inclusions: agreement between reviews is not independent replication. Mostly healthy or athletic populations.",
    },
    plainTitle: { nl: "Wat zeggen 45 reviews samen over creatine?", en: "What do 45 reviews together say about creatine?" },
    verdict: {
      nl: "Een gunstig effect op sommige maten van kracht en spiermassa naast krachttraining; elders wisselend, en de kwaliteit van de reviews zelf is beperkt.",
      en: "A favourable effect on some measures of strength and lean mass alongside resistance training; mixed elsewhere, and the quality of the reviews themselves is limited.",
    },
    scale: { nl: "45 systematische reviews, 395 unieke primaire studies.", en: "45 systematic reviews, 395 unique primary studies." },
    caveat: { nl: "Beoordeelt reviews, geen nieuwe trials; een kwart tot de helft van de reviews is van lage kwaliteit.", en: "Assesses reviews, not new trials; many of the reviews are of low quality." },
    lastUpdated: "2026-12-17",
  },
  {
    slug: "krachttraining-vrouwen-levensloop-kracht-lichaamssamenstelling-2026",
    pillar: "training",
    rating: "B",
    authors: "Isenmann E, Geisler S, Havers T, Siegert F, Hemke F, Held S",
    year: 2026,
    journal: "Journal of Science and Medicine in Sport 29(10):1174-1185",
    doi: "10.1016/j.jsams.2026.03.002",
    pmid: "41963141",
    url: "https://pubmed.ncbi.nlm.nih.gov/41963141/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Krachttraining bij vrouwen over de levensloop: kracht en lichaamssamenstelling",
      en: "It's never too late: The impact of resistance training on strength and body composition in females across the lifespan - A systematic review and meta-analysis",
    },
    summary: {
      nl: "126 studies met 4.019 gezonde vrouwen (66,2% postmenopauzaal, gemiddeld 50,9 jaar). Krachttraining verbeterde de spierkracht bij vrouwen voor en na de overgang (SMD 1,50 en 1,46; geen verschil tussen groepen). Vetvrije massa nam toe (SMD 0,27) en vetmassa af (SMD 0,30). Leeftijd, frequentie, duur en aantal sessies hingen niet samen met de uitkomsten.",
      en: "126 studies with 4,019 healthy women (66.2% postmenopausal, mean age 50.9). Resistance training improved strength in pre- and postmenopausal women (SMD 1.50 and 1.46; no subgroup difference). Functional mass increased (SMD 0.27) and fat mass decreased (SMD 0.30). Age, frequency, duration and number of sessions were not associated with outcomes.",
    },
    practice: {
      nl: "Ondersteunt de lijn dat algemene krachtrichtlijnen ook voor vrouwen gelden, met individualisering belangrijker dan strikte indelingen op leeftijd of menopauze. Sluit aan bij de bestaande records over krachttraining bij vrouwen.",
      en: "Supports the line that general strength guidelines also apply to women, with individualisation more important than strict divisions by age or menopause. Fits the existing records on strength training in women.",
    },
    limitation: {
      nl: "Verband in gegroepeerde studies, kwaliteit beoordeeld met PEDro (uitkomst niet in het abstract). Grote spreiding in leeftijd (SD 19,2 jaar). Groepsgemiddelden zeggen niets over uw eigen respons. De auteurs spreken zelf van 'lijkt samen te hangen met'.",
      en: "Pooled studies; quality assessed with PEDro (result not in the abstract). Wide age spread (SD 19.2 years). Group averages say nothing about your own response. The authors themselves say 'appears to be associated with'.",
    },
    plainTitle: { nl: "Werkt krachttraining bij vrouwen ook na de overgang?", en: "Does strength training work for women after menopause too?" },
    verdict: { nl: "Ja, in vrijwel dezelfde mate als ervoor: kracht (SMD 1,46 versus 1,50), meer vetvrije massa en minder vetmassa.", en: "Yes, to almost the same degree as before: strength (SMD 1.46 vs 1.50), more lean mass and less fat mass." },
    forWhom: { nl: "Gezonde vrouwen vanaf 18 jaar; twee derde postmenopauzaal.", en: "Healthy women aged 18 and over; two thirds postmenopausal." },
    scale: { nl: "126 studies, 4.019 vrouwen.", en: "126 studies, 4,019 women." },
    caveat: { nl: "Groepsgemiddelden; ze bepalen geen persoonlijke trainingsdosis.", en: "Group averages; they do not determine a personal training dose." },
    lastUpdated: "2026-12-17",
    relatedStudies: ["krachttraining-bij-vrouwen", "hoger-trainingsvolume-postmenopauzale-vrouwen"],
  },
  {
    slug: "krachttraining-niet-tot-falen-versus-falen-2026",
    pillar: "training",
    rating: "C",
    authors: "Wu S, Xie L, Zhao Z, Zheng X, Yin X, Hou J, Zhou K, Tang P",
    year: 2026,
    journal: "BMC Sports Science, Medicine and Rehabilitation 18(1)",
    doi: "10.1186/s13102-026-01861-z",
    pmid: "42410632",
    url: "https://pubmed.ncbi.nlm.nih.gov/42410632/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Krachttraining tot vlak voor spierfalen versus tot falen bij gezonde volwassenen",
      en: "Effects of resistance training performed to repetition non-failure on exercise performance in healthy adults: a systematic review and meta-analysis",
    },
    summary: {
      nl: "20 gerandomiseerde studies met 556 deelnemers. Trainen tot vóór falen gaf een iets grotere toename in dynamische kracht dan trainen tot falen (SMD 0,24; 95% BI 0,06 tot 0,42). Voor isometrische kracht, spiergroei, spieruithoudingsvermogen en vermogen was er geen significant verschil.",
      en: "20 randomised trials with 556 participants. Training to non-failure gave a slightly larger gain in dynamic strength than training to failure (SMD 0.24; 95% CI 0.06 to 0.42). No significant differences for isometric strength, hypertrophy, muscular endurance or power.",
    },
    practice: {
      nl: "Nuance bij de bestaande falen-records: tot het gaatje gaan lijkt niet nodig. Dat past bij REZA's keuze om sets zelden tot falen te doen, met minder herstelkosten.",
      en: "A nuance to the existing failure records: going to the limit does not appear necessary. Fits REZA's choice to rarely take sets to failure, at lower recovery cost.",
    },
    limitation: {
      nl: "Het abstract noemt geen risico-op-vertekeningbeoordeling of certaintybeoordeling. Subgroepen (deelnemers, volume, methode, duur) modereerden de uitkomst, dus het gemiddelde verbergt verschillen. Vooral gezonde volwassenen; auteurs vragen om onderzoek bij verschillende groepen en trainingsniveaus.",
      en: "The abstract reports no risk-of-bias or certainty assessment. Subgroups (participants, volume, method, duration) moderated the result, so the average hides differences. Mostly healthy adults; the authors call for research across different groups and training levels.",
    },
    plainTitle: { nl: "Moet u tot het gaatje gaan?", en: "Do you have to train to the limit?" },
    verdict: { nl: "Nee, niet voor de meeste uitkomsten; voor dynamische kracht was net niet tot falen zelfs iets beter (SMD 0,24).", en: "No, not for most outcomes; for dynamic strength stopping short of failure was even slightly better (SMD 0.24)." },
    forWhom: { nl: "Gezonde volwassenen.", en: "Healthy adults." },
    scale: { nl: "20 studies, 556 deelnemers.", en: "20 studies, 556 participants." },
    caveat: { nl: "Klein verschil en een lage rating omdat kwaliteit niet uit het abstract blijkt; geen vrijbrief om nooit hard te trainen.", en: "Small difference and a low rating because quality is not clear from the abstract; not a licence to never train hard." },
    lastUpdated: "2026-12-17",
    relatedStudies: ["trainen-tot-spierfalen-kracht-hypertrofie", "afstand-tot-spierfalen-hypertrofie", "trainen-tot-falen-kracht-hypertrofie-vermogen"],
  },
  {
    slug: "geavanceerde-krachttrainingsmethoden-netwerk-meta-analyse-2026",
    pillar: "training",
    rating: "B",
    authors: "Cowley N, Nicholson V, Timmins R, Munteanu G, Weakley J",
    year: 2026,
    journal: "Sports Medicine 56(8):1955-1977",
    doi: "10.1007/s40279-026-02428-1",
    pmid: "41951916",
    url: "https://pubmed.ncbi.nlm.nih.gov/41951916/",
    studyType: { nl: "Systematische review met Bayesiaanse netwerk-meta-analyse", en: "Systematic review with Bayesian network meta-analysis" },
    topic: {
      nl: "Geavanceerde krachttrainingsmethoden versus gewone krachttraining",
      en: "The Effects of Advanced Resistance Training Prescription Methods on Strength, Power, Hypertrophy, and Performance Adaptations in Healthy Adults: A Systematic Review and Bayesian Network Meta-analysis",
    },
    summary: {
      nl: "Een netwerk-meta-analyse van acht trainingsmethoden (gewone training en zeven geavanceerde varianten) bij gezonde volwassenen. Voor kracht en vermogen waren de verschillen tussen methoden niet te onderscheiden van nul (alle 95%-intervallen over nul). Flywheel-training gaf een groter effect op springprestatie; geen enkele methode gaf consequent betere spiergroei of sprintprestatie.",
      en: "A network meta-analysis of eight training methods (traditional plus seven advanced variants) in healthy adults. For strength and power the differences between methods could not be distinguished from zero (all 95% intervals crossed zero). Flywheel training gave a larger effect on jump performance; no method consistently produced better hypertrophy or sprint performance.",
    },
    practice: {
      nl: "Bij onervaren tot gemiddeld getrainde mensen is een vernuftige methode geen sneller pad dan goed uitgevoerde basis krachttraining. REZA kiest een methode op praktische gronden (tijd, herstel, voorkeur), niet omdat die 'beter' zou zijn.",
      en: "For untrained to moderately trained people a clever method is not a faster route than well-executed basic strength training. REZA chooses a method on practical grounds (time, recovery, preference), not because it would be 'better'.",
    },
    limitation: {
      nl: "Het abstract noemt het aantal studies en deelnemers niet. De auteurs wijzen op weinig onderzoek bij mensen met meer trainingsleeftijd en relatieve kracht. Rangordes zijn volgens de auteurs voorzichtig te interpreteren.",
      en: "The abstract does not state the number of studies or participants. The authors point to little research in people with greater training age and relative strength. Rankings should be interpreted cautiously, the authors say.",
    },
    plainTitle: { nl: "Verslaat een slim trainingstrucje de basis?", en: "Does a clever training trick beat the basics?" },
    verdict: { nl: "Meestal niet: voor kracht en vermogen geen aantoonbaar verschil tussen methoden.", en: "Mostly not: no demonstrable difference between methods for strength and power." },
    forWhom: { nl: "Gezonde, onervaren tot gemiddeld getrainde volwassenen.", en: "Healthy, untrained to moderately trained adults." },
    caveat: { nl: "Geen bewijs dat geavanceerde methoden slechter zijn; ze kunnen nuttig zijn voor wie ze prettig vindt of voor specifieke doelen (zoals flywheel en springen).", en: "No evidence that advanced methods are worse; they can be useful for those who like them or for specific goals (such as flywheel and jumping)." },
    lastUpdated: "2026-12-17",
    relatedStudies: ["acsm-position-stand-krachttraining"],
  },
  {
    slug: "hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026",
    pillar: "training",
    rating: "A",
    authors: "Strauss JA, Kirwan R, Ranasinghe C, Schwingshackl L, Shepherd SO, Chaplin M, Sguassero Y, Petkovic J, Villanueva G, Dwan K",
    year: 2026,
    journal: "Cochrane Database of Systematic Reviews 3:CD013617",
    doi: "10.1002/14651858.CD013617.pub2",
    pmid: "41810896",
    url: "https://pubmed.ncbi.nlm.nih.gov/41810896/",
    studyType: { nl: "Cochrane-review met meta-analyse", en: "Cochrane systematic review with meta-analysis" },
    topic: {
      nl: "Hoogintensieve intervaltraining (HIIT) bij gezonde, inactieve volwassenen",
      en: "High-intensity interval training for reducing cardiometabolic syndrome in healthy but sedentary populations",
    },
    summary: {
      nl: "58 gerandomiseerde studies (2.075 deelnemers, 18 tot 64 jaar). Vergeleken met niet bewegen gaf HIIT waarschijnlijk meer VO2max (gemiddeld 5,98 ml/min/kg; bewijs van gemiddelde zekerheid) en een kleinere buikomvang (-3,56 cm; hoge zekerheid). Vergeleken met matig intensieve duurtraining was het VO2max-verschil klein (1,39 ml/min/kg; lage zekerheid); voor bloeddruk, buikomvang en triglyceriden was er geen duidelijk verschil.",
      en: "58 randomised trials (2,075 participants, aged 18 to 64). Compared with no exercise, HIIT likely increased VO2max (mean 5.98 mL/min/kg; moderate-certainty evidence) and reduced waist circumference (-3.56 cm; high certainty). Compared with moderate continuous training the VO2max difference was small (1.39 mL/min/kg; low certainty); no clear difference for blood pressure, waist circumference or triglycerides.",
    },
    practice: {
      nl: "Kort en pittig is een goed alternatief voor wie weinig tijd heeft, maar het is geen wondermiddel ten opzichte van matig intensief duurwerk. Alle studies waren onder begeleiding: voor een startend persoon ligt begeleiding voor de hand.",
      en: "Short and hard is a good alternative for people short on time, but not a miracle compared with moderate-intensity continuous training. All studies were supervised, so supervision makes sense for a beginner.",
    },
    limitation: {
      nl: "Geen studie rapporteerde sterfte of bijwerkingen, en het is onzeker of bijwerkingen werden bijgehouden. Veel studies hadden weinig deelnemers en onvoldoende detail over randomisatie. Alleen begeleide HIIT; geen langetermijnuitkomsten. Studies met overgewicht door medische aanleiding en sporters vielen af.",
      en: "No study reported mortality or adverse events, and it is unclear whether adverse events were actively monitored. Many studies had few participants and too little detail on randomisation. Supervised HIIT only; no long-term outcomes. Studies of overweight due to a medical event and of athletes were excluded.",
    },
    plainTitle: { nl: "Is korte, pittige training beter voor uw conditie?", en: "Is short, hard training better for your fitness?" },
    verdict: { nl: "Beter dan niets (+5,98 ml/min/kg VO2max); ten opzichte van matig intensief duurwerk slechts een klein voordeel (+1,39) met lage zekerheid.", en: "Better than nothing (+5.98 mL/min/kg VO2max); versus moderate-intensity continuous training only a small advantage (+1.39) with low certainty." },
    forWhom: { nl: "Gezonde, inactieve volwassenen van 18 tot 64 jaar.", en: "Healthy, sedentary adults aged 18 to 64." },
    scale: { nl: "58 studies, 2.075 deelnemers.", en: "58 trials, 2,075 participants." },
    caveat: { nl: "Zekerheid wisselt per uitkomst van hoog tot zeer laag; geen gegevens over onbegeleide HIIT.", en: "Certainty ranges from high to very low per outcome; no data on unsupervised HIIT." },
    lastUpdated: "2026-12-17",
    relatedStudies: ["interval-training-versus-matig-intensief-duurtraining-ouderen"],
  },
  {
    slug: "laagintensief-duurtraining-conditie-cardiometabool-werkende-volwassenen-2026",
    pillar: "prestatie",
    rating: "B",
    authors: "Nuuttila OP, Matomäki P, Raitanen J, Sievänen H, Vasankari T",
    year: 2026,
    journal: "Scandinavian Journal of Medicine & Science in Sports 36(1):e70208",
    doi: "10.1111/sms.70208",
    pmid: "41543030",
    url: "https://pubmed.ncbi.nlm.nih.gov/41543030/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Laagintensieve duurtraining, conditie en cardiometabole risicofactoren bij werkende volwassenen",
      en: "Effects of Low-Intensity Endurance Training on Aerobic Fitness and Risk Factors of Cardiometabolic Health in Working-Age Adults: A Systematic Review and Meta-Analysis",
    },
    summary: {
      nl: "50 gerandomiseerde studies (824 deelnemers in de interventiegroepen, 18 tot 65 jaar) met uitsluitend laagintensieve duurtraining (onder de eerste ventilatoire drempel of lichter). Groot effect op relatieve VO2max (ES 0,94) en matig effect op de eerste drempel (ES 0,74); kleine effecten (|ES| 0,29 tot 0,44) op onder meer bloeddruk en cholesterol, niet op glucose. Hogere intensiteit hing samen met grotere VO2max-winst; voor de meeste uitkomsten was geen minimale intensiteit te vinden.",
      en: "50 randomised trials (824 participants in the intervention groups, aged 18 to 65) with exclusively low-intensity endurance training (below the first ventilatory threshold or lighter). Large effect on relative VO2max (ES 0.94) and moderate effect on the first threshold (ES 0.74); small effects (|ES| 0.29 to 0.44) on blood pressure and cholesterol among others, not on glucose. Higher intensity was associated with greater VO2max gains; for most outcomes no minimum intensity was found.",
    },
    practice: {
      nl: "Rustig duurwerk telt mee voor wie weinig herstel of tijd voor pittige sessies heeft. Het is geen reden om intensiteit te schrappen: hogere intensiteit hing samen met meer VO2max-winst.",
      en: "Easy endurance work counts for those with little recovery or time for hard sessions. It is no reason to drop intensity: higher intensity was associated with more VO2max gain.",
    },
    limitation: {
      nl: "Opvallend grote heterogeniteit tussen studies (I2 tot 0,79); verschillen in hoe intensiteit werd voorgeschreven. Vergelijkt laagintensief met controle, niet met pittiger trainen. Alleen volwassenen tot 65.",
      en: "Notable heterogeneity between studies (I2 up to 0.79); differences in how intensity was prescribed. Compares low-intensity with control, not with harder training. Adults up to 65 only.",
    },
    plainTitle: { nl: "Telt rustig duurwerk ook voor uw conditie?", en: "Does easy endurance work count for your fitness?" },
    verdict: { nl: "Ja: groot effect op VO2max (ES 0,94), al gaat hogere intensiteit samen met meer winst.", en: "Yes: large effect on VO2max (ES 0.94), although higher intensity goes with more gain." },
    forWhom: { nl: "Gezonde volwassenen van 18 tot 65 jaar.", en: "Healthy adults aged 18 to 65." },
    scale: { nl: "50 studies, 824 deelnemers in de interventiegroepen.", en: "50 trials, 824 participants in the intervention groups." },
    caveat: { nl: "Sterk wisselende resultaten tussen studies.", en: "Results vary strongly between studies." },
    lastUpdated: "2026-12-17",
  },
  {
    slug: "slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026",
    pillar: "herstel",
    rating: "B",
    authors: "Wang J, Yuan Y, Bai Y, Qiu B, Li Y, Wang T, Wang F, Wang Z, Xiong Z, Yang Y, Zhuang J",
    year: 2026,
    journal: "Archives of Public Health 84(1)",
    doi: "10.1186/s13690-026-01892-5",
    pmid: "41981687",
    url: "https://pubmed.ncbi.nlm.nih.gov/41981687/",
    studyType: { nl: "Systematische review met Bayesiaanse netwerk-meta-analyse", en: "Systematic review with Bayesian network meta-analysis" },
    topic: {
      nl: "Niet-medicamenteuze interventies voor slaapkwaliteit bij volwassenen van 50 jaar en ouder",
      en: "Non-pharmacological interventions for improving sleep quality in adults aged 50 years and older: a systematic review and network meta-analysis",
    },
    summary: {
      nl: "132 gerandomiseerde studies met 10.872 deelnemers van 50 jaar en ouder met slaapproblemen (PSQI 5 of hoger) vergeleken 25 niet-medicamenteuze aanpakken. Negentien verbeterden de slaapkwaliteit ten opzichte van controle. De combinatie van duur- en krachttraining had het grootste effect (SMD -1,56; 95% geloofwaardigheidsinterval -2,08 tot -1,03); alleen die combinatie, acupressuur en duurtraining alleen overschreden de drempel voor een klinisch relevant verschil.",
      en: "132 randomised trials with 10,872 participants aged 50 and older with sleep disturbances (PSQI 5 or higher) compared 25 non-pharmacological approaches. Nineteen improved sleep quality versus control. Combined aerobic and resistance training had the largest effect (SMD -1.56; 95% credible interval -2.08 to -1.03); only that combination, acupressure and aerobic exercise alone exceeded the threshold for a clinically important difference.",
    },
    practice: {
      nl: "Een argument om training als onderdeel van herstel te zien, niet alleen als belasting. Het gaat om mensen met slaapproblemen en om zelfgerapporteerde slaapkwaliteit; REZA doet er geen gezondheidsclaim mee. Bij aanhoudende slaapklachten: huisarts.",
      en: "An argument to see training as part of recovery, not only as load. It concerns people with sleep problems and self-reported sleep quality; REZA makes no health claim with it. For persistent sleep complaints: see a GP.",
    },
    limitation: {
      nl: "Alleen mensen met slaapproblemen, uitkomst is een vragenlijst. Het abstract meldt geen risico op vertekening. Veel verschillende interventies, soms met weinig studies per aanpak. Een netwerk-meta-analyse vergelijkt deels indirect.",
      en: "Only people with sleep problems; the outcome is a questionnaire. The abstract reports no risk of bias. Many different interventions, sometimes with few trials per approach. A network meta-analysis partly compares indirectly.",
    },
    plainTitle: { nl: "Helpt trainen bij slapen na uw vijftigste?", en: "Does training help sleep after 50?" },
    verdict: { nl: "Bij mensen met slaapproblemen gaf een combinatie van duur- en krachttraining de grootste verbetering in slaapkwaliteit (SMD -1,56).", en: "In people with sleep problems, a combination of aerobic and resistance training gave the largest improvement in sleep quality (SMD -1.56)." },
    forWhom: { nl: "Volwassenen van 50 jaar en ouder met slaapproblemen.", en: "Adults aged 50 and over with sleep problems." },
    scale: { nl: "132 studies, 10.872 deelnemers.", en: "132 trials, 10,872 participants." },
    caveat: { nl: "Zegt niets over mensen zonder slaapklachten; vervangt geen medische aanpak.", en: "Says nothing about people without sleep complaints; does not replace medical treatment." },
    lastUpdated: "2026-12-17",
    relatedStudies: ["acuut-slaaptekort-fysieke-prestaties", "slaapinterventies-sportprestatie-2023", "belang-slaap-sportprestatie-2025"],
  },
  {
    slug: "rusttijd-tussen-sets-maximale-kracht-2026",
    pillar: "training",
    rating: "B",
    authors: "Men M, Wang D, Tian S, Xiong Z",
    year: 2026,
    journal: "Frontiers in Physiology 17:2032957",
    doi: "10.3389/fphys.2026.2032957",
    pmid: "43194899",
    url: "https://pubmed.ncbi.nlm.nih.gov/43194899/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Langere versus kortere rust tussen sets en de toename van maximale kracht",
      en: "Longer versus shorter interset rest for strength adaptation during resistance training: a systematic review and meta-analysis of randomized trials",
    },
    summary: {
      nl: "21 gerandomiseerde studies bij gezonde volwassenen, waarvan er 10 meetelden in minstens één meta-analyse. Bij hetzelfde trainingsvoorschrift was er geen duidelijk verschil in maximale kracht (1RM) tussen langere en kortere rust: bovenlichaam g 0,12 (95% BI -0,60 tot 0,85; 4 studies, 88 deelnemers) en onderlichaam g 0,23 (95% BI -0,36 tot 0,81; 8 studies, 165 deelnemers). De marges laten een voordeel in beide richtingen toe; gelijkwaardigheid is niet aangetoond.",
      en: "21 randomised trials in healthy adults, 10 of which contributed to at least one meta-analysis. Under the same training prescription there was no clear difference in maximal strength (1RM) between longer and shorter rest: upper body g 0.12 (95% CI -0.60 to 0.85; 4 trials, 88 participants) and lower body g 0.23 (95% CI -0.36 to 0.81; 8 trials, 165 participants). The intervals allow an advantage in either direction; equivalence was not established.",
    },
    practice: {
      nl: "Er is geen vaste rusttijd die voor iedereen het best is. REZA kijkt naar de volgende set: zakken gewicht, herhalingen of techniek weg, dan rust u langer. Is de tijd krap, dan kan korter, zolang het geplande werk haalbaar blijft.",
      en: "No single rest time is best for everyone. REZA looks at the next set: if load, repetitions or technique drop off, you rest longer. If time is short, less rest is possible as long as the planned work remains achievable.",
    },
    limitation: {
      nl: "De auteurs beoordelen de zekerheid voor maximale kracht als laag. Het zijn kleine studies van 4 tot 16 weken, vooral bij jonge volwassenen; enkele studies gingen over oudere mannen en vrouwen. Wat 'lang' en 'kort' is, verschilt per studie (20 tot 300 seconden). Het resultaat voor het onderlichaam leunt sterk op één studie.",
      en: "The authors rate the certainty for maximal strength as low. The trials were small and lasted 4 to 16 weeks, mostly in young adults; a few studied older men and women. What counts as 'long' and 'short' differs per trial (20 to 300 seconds). The lower-body result depends heavily on one trial.",
    },
    plainTitle: { nl: "Hoe lang moet u rusten tussen sets?", en: "How long should you rest between sets?" },
    verdict: { nl: "Dat is niet met zekerheid te zeggen: voor maximale kracht was er geen duidelijk verschil tussen langer en korter rusten.", en: "It cannot be said with certainty: for maximal strength there was no clear difference between longer and shorter rest." },
    forWhom: { nl: "Gezonde volwassenen, getraind en ongetraind.", en: "Healthy adults, trained and untrained." },
    scale: { nl: "21 studies; de analyses van maximale kracht telden 88 (bovenlichaam) en 165 (onderlichaam) deelnemers.", en: "21 trials; the maximal-strength analyses included 88 (upper body) and 165 (lower body) participants." },
    caveat: { nl: "Geen duidelijk verschil is iets anders dan bewezen gelijk: een voordeel van langer of korter rusten blijft mogelijk.", en: "No clear difference is not the same as proven equal: an advantage of longer or shorter rest remains possible." },
    lastUpdated: "2026-12-21",
    relatedStudies: ["rustinterval-duur-spierhypertrofie-bayesiaans", "setvolume-per-training-kracht-spiergroei-2026", "acsm-position-stand-krachttraining"],
  },
  {
    slug: "training-naast-caloriebeperking-45-plus-beenkracht-2026",
    pillar: "voeding",
    rating: "B",
    authors: "Guo Z, Guo W, Zhao Y",
    year: 2026,
    journal: "Frontiers in Public Health 14:1982783",
    doi: "10.3389/fpubh.2026.1982783",
    pmid: "43195105",
    url: "https://pubmed.ncbi.nlm.nih.gov/43195105/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review and meta-analysis" },
    topic: {
      nl: "Training naast caloriebeperking: lichaamssamenstelling en beenkracht bij mensen van middelbare en oudere leeftijd met overgewicht of obesitas",
      en: "Incremental effects of exercise during caloric restriction on body composition and lower-limb maximal strength in middle-aged and older adults with overweight or obesity: a systematic review and meta-analysis",
    },
    summary: {
      nl: "37 gerandomiseerde studies vergeleken minder eten met training en minder eten zonder training. Met training was de uitkomst gunstiger voor magere massa (gemiddeld verschil 0,68; 95% BI 0,37 tot 0,99), vetmassa (-1,36; 95% BI -1,89 tot -0,83) en maximale beenkracht (SMD 0,78; 95% BI 0,55 tot 1,01). Het extra gewichtsverlies was bescheiden (-0,64; 95% BI -1,09 tot -0,19).",
      en: "37 randomised trials compared eating less with exercise and eating less without exercise. With exercise, results were more favourable for lean mass (mean difference 0.68; 95% CI 0.37 to 0.99), fat mass (-1.36; 95% CI -1.89 to -0.83) and maximal leg strength (SMD 0.78; 95% CI 0.55 to 1.01). The additional weight loss was modest (-0.64; 95% CI -1.09 to -0.19).",
    },
    practice: {
      nl: "De weegschaal vertelt niet het hele verhaal. Wie minder eet en daarnaast traint, ziet op de weegschaal misschien weinig extra, terwijl vetmassa en beenkracht wel gunstiger uitpakken. Daarom volgt REZA bij afvallen ook de kracht. Bij medicatie of een aandoening: overleg eerst met uw huisarts.",
      en: "The scale does not tell the whole story. People who eat less and also train may see little extra on the scale, while fat mass and leg strength do turn out more favourably. That is why REZA also tracks strength during weight loss. With medication or a medical condition: consult your GP first.",
    },
    limitation: {
      nl: "Magere massa is niet hetzelfde als spiermassa; het gaat om behoud tijdens minder eten, niet om spiergroei. Beenkracht is alleen gemeten bij krachttraining en gecombineerde training, niet bij alleen duurtraining. Deelnemers wisten in welke groep zij zaten en de loting was vaak onvolledig beschreven. Het bewijs is te beperkt om één trainingsvorm of schema voor te schrijven.",
      en: "Lean mass is not the same as muscle mass; this is about preservation while eating less, not muscle growth. Leg strength was only measured with resistance and combined training, not with endurance training alone. Participants knew which group they were in and allocation was often incompletely described. The evidence is too limited to prescribe one type of training or schedule.",
    },
    plainTitle: { nl: "Heeft trainen zin als u al minder eet?", en: "Is training worthwhile if you already eat less?" },
    verdict: { nl: "Ja: het extra gewichtsverlies is bescheiden, maar magere massa, vetmassa en beenkracht (SMD 0,78) pakken gemiddeld gunstiger uit dan met alleen minder eten.", en: "Yes: the additional weight loss is modest, but lean mass, fat mass and leg strength (SMD 0.78) turn out more favourably on average than with eating less alone." },
    forWhom: { nl: "Volwassenen van middelbare en oudere leeftijd (vanaf ongeveer 45 jaar) met overgewicht of obesitas.", en: "Middle-aged and older adults (from about 45 years) with overweight or obesity." },
    scale: { nl: "37 gerandomiseerde studies; het abstract noemt het totale aantal deelnemers niet.", en: "37 randomised trials; the abstract does not state the total number of participants." },
    caveat: { nl: "Zegt niets over mensen zonder overgewicht en wijst geen beste trainingsprogramma aan.", en: "Says nothing about people without overweight and does not identify a best training programme." },
    lastUpdated: "2026-12-21",
    relatedStudies: ["caloriebeperking-training-vetvrije-skeletspiermassa", "krachttraining-spierverlies-caloriebeperking-ouderen", "hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026"],
  },
  {
    slug: "isometrisch-versus-dynamisch-trainen-bloeddruk-umbrella-2026",
    pillar: "prestatie",
    rating: "B",
    authors: "Liu R, Li Z, Hao K, Gao B",
    year: 2026,
    journal: "Frontiers in Physiology 17:1931645",
    doi: "10.3389/fphys.2026.1931645",
    pmid: "43194927",
    url: "https://pubmed.ncbi.nlm.nih.gov/43194927/",
    studyType: { nl: "Umbrella review van meta-analyses", en: "Umbrella review of meta-analyses" },
    topic: {
      nl: "Isometrisch versus dynamisch trainen en de rustbloeddruk",
      en: "The influence of muscle contraction patterns on the antihypertensive effects of exercise: an umbrella review of isometric versus dynamic exercise",
    },
    summary: {
      nl: "Een overzicht van 23 meta-analyses (20.111 deelnemers). Vergeleken met controle ging zowel dynamisch trainen (bovendruk -5,73 mmHg; 95% BI -7,38 tot -4,09) als isometrisch trainen, waarbij u spieren aanspant zonder te bewegen (-7,26 mmHg; 95% BI -9,50 tot -5,02), samen met een lagere rustbloeddruk. Het verschil tussen beide was niet significant (-1,53 mmHg; 95% BI -4,21 tot 1,15). Dat bewijst niet dat ze gelijkwaardig zijn.",
      en: "An overview of 23 meta-analyses (20,111 participants). Compared with control, both dynamic exercise (systolic -5.73 mmHg; 95% CI -7.38 to -4.09) and isometric exercise, in which you tense muscles without moving (-7.26 mmHg; 95% CI -9.50 to -5.02), were associated with lower resting blood pressure. The difference between them was not significant (-1.53 mmHg; 95% CI -4.21 to 1.15). This does not prove they are equivalent.",
    },
    practice: {
      nl: "Geen reden om één vorm als de beste te presenteren. REZA kiest tussen stilhouden en bewegen op doel, belastbaarheid en voorkeur. Training vervangt geen medicatie of medische controle; bij hoge bloeddruk overlegt u eerst met uw huisarts.",
      en: "No reason to present one form as the best. REZA chooses between holding still and moving based on goal, capacity and preference. Training does not replace medication or medical monitoring; with high blood pressure, consult your GP first.",
    },
    limitation: {
      nl: "Het meeste bewijs is als zwak beoordeeld en dat voor isometrisch trainen is beperkt. De isometrische meta-analyses gebruiken grotendeels dezelfde kleine studies, en studies kunnen vaker zijn meegeteld. In alle gevoeligheidsanalyses viel het verschil in bovendruk in het voordeel van isometrisch uit, in twee daarvan significant. Isometrische studies gebruikten vaak handknijpen, dus de hoeveelheid spiermassa verschilde ook.",
      en: "Most evidence was graded as weak and that for isometric exercise is limited. The isometric meta-analyses largely draw on the same small trials, and trials may have been counted more than once. In all sensitivity analyses the systolic difference favoured isometric exercise, significantly in two of them. Isometric trials often used handgrip, so the amount of muscle involved differed too.",
    },
    plainTitle: { nl: "Stilhouden of bewegen: wat doet meer voor de bloeddruk?", en: "Holding still or moving: which does more for blood pressure?" },
    verdict: { nl: "Beide gingen samen met een lagere rustbloeddruk; een verschil tussen de twee is niet aangetoond, gelijkwaardigheid ook niet.", en: "Both were associated with lower resting blood pressure; no difference between the two was demonstrated, nor was equivalence." },
    forWhom: { nl: "Volwassenen, met en zonder hoge bloeddruk.", en: "Adults, with and without high blood pressure." },
    scale: { nl: "23 meta-analyses, 20.111 deelnemers.", en: "23 meta-analyses, 20,111 participants." },
    caveat: { nl: "Een klein voordeel van isometrisch trainen is niet bevestigd en niet uitgesloten.", en: "A small advantage of isometric exercise is neither confirmed nor ruled out." },
    lastUpdated: "2026-12-21",
    relatedStudies: ["training-rustbloeddruk-netwerk-meta-analyse-2023", "gecombineerde-training-bloeddrukverlaging-2023", "training-versus-bloeddrukmedicatie-netwerk-meta-analyse"],
  },
];
