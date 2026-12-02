import type { Study } from "@/data/studies";

/**
 * Aanvulling uit REZA Health PR #2 (origineel inline in dictionaries, 13-08-2026).
 *
 * PR #2 (claude/onderzoeken-pagina-conclusies-uz0f9f) leverde 31 studies die in de
 * oude inline-dictionary-architectuur stonden. De conflictresoluties op `main`
 * hebben die inline-architectuur correct verwijderd (main gebruikt uitsluitend de
 * data-driven evidence library), maar daarmee gingen ook de studiewaarden die
 * `main` nog niet had verloren.
 *
 * Dit bestand herintroduceert uitsluitend de studies uit PR #2 die nog NIET
 * aanwezig waren in de data-driven bibliotheek (`studies.ts` + `studies100.ts`):
 * 25 van de 27 "nieuwe" PR-studies bleken al inhoudelijk gedekt door bestaande
 * `main`-studies (zelfde onderzoeksvraag, ander PMID/titel) en worden NIET
 * gedupliceerd. Alleen de 12 studies hieronder voegen een werkelijk nieuw
 * onderwerp toe.
 *
 * Claims- en bronbeleid:
 * - Elke PMID is geverifieerd op PubMed en gekoppeld aan de juiste publicatie.
 * - `summary` is de (genuanceerde) kernconclusie, gebaseerd op titel + abstract.
 *   Observationele verbanden (depressie, cognitie, HbA1c) zijn bewust
 *   associatief geformuleerd ("hangt samen") en niet causaal.
 * - `rating` volgt de bestaande REZA-bewijskracht-schaal (A–D) op grond van
 *   studieopzet en bewijskracht, niet de rating die PR #2 toekende.
 */
export const studiesRezaPr2: Study[] = [
  {
    slug: "statisch-stretchen-prestatie-metabolisch",
    pillar: "training",
    rating: "A",
    authors: "Simic L, Sarabon N, Markovic G",
    year: 2013,
    journal: "Scandinavian Journal of Medicine & Science in Sports 23(2):131-148",
    doi: "10.1111/j.1600-0838.2012.01444.x",
    pmid: "22316148",
    url: "https://pubmed.ncbi.nlm.nih.gov/22316148/",
    studyType: { nl: "Meta-analyse", en: "Meta-analysis" },
    topic: {
      nl: "Statisch stretchen vlak voor het sporten en maximale prestatie",
      en: "Static stretching right before exercise and maximal performance",
    },
    summary: {
      nl: "Langdurig statisch stretchen vlak vóór maximale kracht-, sprong- of loopsnelheidsoefeningen kan die prestatie tijdelijk verminderen; kort stretchen (minder dan 45 seconden per spiergroep) heeft vrijwel geen negatief effect op kracht.",
      en: "Prolonged static stretching immediately before maximal strength, jump or running-speed efforts can temporarily reduce that performance; brief stretching (under 45 seconds per muscle group) has almost no effect on strength.",
    },
    limitation: {
      nl: "De meeste opgenomen studies maten acute prestatieverandering direct na het stretchen, niet de chronische effecten van een langdurige routine.",
      en: "Most included studies measured acute performance changes immediately after stretching, not the chronic effects of a long-term routine.",
    },
    practice: {
      nl: "Bij warming-up voor kracht of snelheid heeft statisch stretchen geen duidelijke toegevoegde waarde en kan het bij een maximale inspanning kort nadelen geven.",
      en: "As a warm-up for strength or speed, static stretching has no clear added value and can briefly hinder a maximal effort.",
    },
  },
  {
    slug: "cafeine-en-sportprestatie-umbrella-review",
    pillar: "prestatie",
    rating: "A",
    authors: "Grgic J, Grgic I, Pickering C, Schoenfeld BJ, Bishop DJ, Pedisic Z",
    year: 2020,
    journal: "British Journal of Sports Medicine 54(11):681-688",
    doi: "10.1136/bjsports-2018-100278",
    pmid: "30926628",
    url: "https://pubmed.ncbi.nlm.nih.gov/30926628/",
    studyType: { nl: "Overkoepelende review van meta-analyses", en: "Umbrella review of meta-analyses" },
    topic: {
      nl: "Cafeïne en sportprestatie: overkoepelende review van 21 meta-analyses",
      en: "Caffeine and exercise performance: an umbrella review of 21 meta-analyses",
    },
    summary: {
      nl: "Cafeïnesuppletie bij een matige dosis (doorgaans 3-6 mg/kg) geeft doorgaans een kleine verbetering van kracht, uithoudingsvermogen en sprong/onrechtstreekse sprintprestaties, vooral in inspanningen van enkele seconden tot tientallen minuten.",
      en: "Caffeine at a moderate dose (typically 3-6 mg/kg) generally produces a small improvement in strength, endurance and jump/sprint-type performance, especially in efforts lasting from a few seconds to tens of minutes.",
    },
    limitation: {
      nl: "De individuele respons varieert sterk; de effecten zijn gemiddeld en niet bij iedereen aanwezig, en cafeïne heeft bijwerkingen zoals slaapverstoring bij late inname.",
      en: "Individual response varies substantially; effects are average-based and not universal, and caffeine has side effects such as sleep disruption with late intake.",
    },
    practice: {
      nl: "Cafeïne kan vóór een kracht- of inspanningssessie een klein prestatievoordeel geven, maar is geen vervanging voor training of slaap.",
      en: "Caffeine can give a small performance edge before a strength or endurance session, but is not a substitute for training or sleep.",
    },
  },
  {
    slug: "beta-alanine-en-prestatie-meta-analyse",
    pillar: "prestatie",
    rating: "B",
    authors: "Hobson RM, Saunders B, Ball G, Harris RC, Sale C",
    year: 2012,
    journal: "Amino Acids 43(1):25-37",
    doi: "10.1007/s00726-011-1200-z",
    pmid: "22270875",
    url: "https://pubmed.ncbi.nlm.nih.gov/22270875/",
    studyType: { nl: "Meta-analyse", en: "Meta-analysis" },
    topic: {
      nl: "Effecten van bèta-alanine-suppletie op inspanningsprestatie",
      en: "Effects of β-alanine supplementation on exercise performance",
    },
    summary: {
      nl: "Bèta-alanine-suppletie kan de prestatie bij inspanning van 1 tot 4 minuten licht verbeteren, met name bij herhaalde hoge-intensiteitsinspanning; het effect is groter bij supplementatie van langer dan vier weken.",
      en: "Beta-alanine supplementation can slightly improve performance in efforts lasting 1 to 4 minutes, particularly during repeated high-intensity exercise; effects are larger with more than four weeks of supplementation.",
    },
    limitation: {
      nl: "Het effect is klein en voornamelijk aangetoond bij kort of intensief uithoudingswerk, niet bij maximale kracht.",
      en: "The effect is small and shown mainly for short or intense endurance work, not for maximal strength.",
    },
    practice: {
      nl: "Bèta-alanine is een niche-supplement voor specifieke, korte-anaërobe invullingen, geen algemeen aanbevolen aanvulling voor elke training.",
      en: "Beta-alanine is a niche supplement for specific short anaerobic contexts, not a generally recommended addition for every workout.",
    },
  },
  /*
   * Herzien op 2 december 2026 (besluit Roberto Djaló, actualiteitenronde
   * 2-12-2026). Tot die datum stond hier de meta-analyse van Gordon e.a.
   * (JAMA Psychiatry 2018, PMID 29800984, 33 RCT's). Die is vervangen door
   * de bijgewerkte meta-analyse van deels dezelfde onderzoekers (PMID
   * 43037982). Bibliografische velden uit PubMed E-utilities; elk getal in
   * summary, verdict, scale en caveat staat letterlijk in het abstract. Het
   * getal in limitation (6 studies bij klinische depressie) komt uit de
   * volledige tekst (PMC13776590). De leeslaag staat hier inline; de oude,
   * op Gordon 2018 gebaseerde leeslaag is uit leeslaag/gegenereerd.json
   * gehaald. `lastUpdated` is bewust niet gezet: dat veld stuurt het
   * NIEUW-label en Roberto wil dat label alleen voor nieuwe records.
   */
  {
    slug: "krachttraining-en-depressieve-klachten",
    pillar: "mentaal",
    rating: "A",
    authors: "O'Sullivan D, Rice JM, Meyer JD, Smith S, Gordon BR, McDowell C, Sherwin I, Lyons M, Herring MP",
    year: 2026,
    journal: "JAMA Network Open 9(11):e2644254",
    doi: "10.1001/jamanetworkopen.2026.44254",
    pmid: "43037982",
    url: "https://pubmed.ncbi.nlm.nih.gov/43037982/",
    studyType: { nl: "Meta-analyse en meta-regressie van gerandomiseerde studies", en: "Meta-analysis and meta-regression of randomised trials" },
    topic: {
      nl: "Krachttraining en depressieve klachten: meta-analyse en meta-regressie van gerandomiseerde studies",
      en: "Resistance exercise training for depressive symptoms: a meta-analysis and meta-regression analysis",
    },
    summary: {
      nl: "Deze meta-analyse van 80 gerandomiseerde studies met 6.123 deelnemers werkt een eerdere meta-analyse van deels dezelfde onderzoekers bij. Krachttraining ging samen met een klein effect op depressieve klachten (Δ 0,32; 95% BI 0,25 tot 0,39). Tegenover geen behandeling, een wachtlijst of de gewone zorg was het effect groter (Δ 0,54) dan tegenover een andere activiteit, zoals duurtraining of ontspanning (Δ 0,21). Tegenover een andere activiteit was het effect groter bij mensen met een psychische aandoening (Δ 0,40) dan zonder (Δ 0,11). Het blijft een gemiddeld effect, geen bewezen behandeling op zich.",
      en: "This meta-analysis of 80 randomised trials with 6,123 participants updates an earlier meta-analysis by partly the same researchers. Resistance training was associated with a small effect on depressive symptoms (Δ 0.32; 95% CI 0.25 to 0.39). Against no treatment, a waiting list or usual care the effect was larger (Δ 0.54) than against another activity, such as aerobic training or relaxation (Δ 0.21). Against another activity the effect was larger in people with a mental illness (Δ 0.40) than without (Δ 0.11). It remains an average effect, not a proven standalone treatment.",
    },
    limitation: {
      nl: "De verbanden met frequentie, sessieduur en alleen-vrouwengroepen zijn niet door loting getest en berusten deels op weinig effectgroottes. Bij frequentie spreken de samenvatting en een tabel in de tekst elkaar tegen. REZA neemt daarom geen trainingsvoorschrift uit deze analyses over. Er zijn aanwijzingen voor publicatiebias. Studies met verborgen toewijzing vonden kleinere effecten. Slechts 6 studies gingen over mensen met klinische depressie, en geen enkele vergeleek krachttraining met een gangbare behandeling. De auteurs concluderen sterker dan REZA: zij zien steun om krachttraining aan te bevelen bij de behandeling van depressie. Krachttraining vervangt geen professionele geestelijke gezondheidszorg.",
      en: "The associations with frequency, session duration and all-female groups were not tested by randomisation and partly rest on few effect sizes. For frequency, the abstract and a table in the full text contradict each other. REZA therefore does not adopt any training prescription from these analyses. There are signs of publication bias. Trials with concealed allocation found smaller effects. Only 6 trials involved people with clinical depression, and none compared resistance training with a standard treatment. The authors conclude more strongly than REZA: they see support for recommending resistance training in the treatment of depression. Resistance training does not replace professional mental-health care.",
    },
    practice: {
      nl: "Als onderdeel van een breder traject kan krachttraining bijdragen aan het welbevinden, maar het is geen vervanging voor behandeling bij depressieve klachten.",
      en: "As part of a broader approach, resistance training can contribute to well-being, but it is not a substitute for treatment of depressive symptoms.",
    },
    plainTitle: {
      nl: "Krachttraining en depressieve klachten",
      en: "Resistance training and depressive symptoms",
    },
    verdict: {
      nl: "Krachttraining ging samen met minder depressieve klachten, een klein effect (Δ 0,32). Tegenover niets doen was het effect groter (Δ 0,54) dan tegenover een andere activiteit (Δ 0,21).",
      en: "Resistance training was linked to fewer depressive symptoms, a small effect (Δ 0.32). Against doing nothing the effect was larger (Δ 0.54) than against another activity (Δ 0.21).",
    },
    forWhom: {
      nl: "Volwassenen van gemiddeld 57 jaar, ongeveer twee derde vrouw. In 57 van de 80 studies hadden de deelnemers een aandoening.",
      en: "Adults with a mean age of 57, about two thirds women. In 57 of the 80 trials participants had an illness.",
    },
    scale: {
      nl: "80 gerandomiseerde studies met samen 6.123 deelnemers en 176 effectgroottes.",
      en: "80 randomised trials with a combined 6,123 participants and 176 effect sizes.",
    },
    caveat: {
      nl: "De uitkomsten liepen uiteen tussen studies. Studies met verborgen toewijzing vonden kleinere effecten. Verbanden met frequentie, sessieduur en geslacht zijn niet door loting getest.",
      en: "Results varied between trials. Trials with concealed allocation found smaller effects. The links with frequency, session duration and sex were not tested by randomisation.",
    },
  },
  {
    slug: "bewegen-en-cognitief-functioneren-boven-50",
    pillar: "mentaal",
    rating: "A",
    authors: "Northey JM, Cherbuin N, Pumpa KL, Smee DJ, Rattray B",
    year: 2018,
    journal: "British Journal of Sports Medicine 52(3):154-160",
    doi: "10.1136/bjsports-2016-096587",
    pmid: "28438770",
    url: "https://pubmed.ncbi.nlm.nih.gov/28438770/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review with meta-analysis" },
    topic: {
      nl: "Beweeginterventies en cognitief functioneren bij volwassenen boven de 50",
      en: "Exercise interventions for cognitive function in adults older than 50",
    },
    summary: {
      nl: "Regelmatige lichaamsbeweging, waaronder krachttraining, hangt samen met enige verbetering van cognitief functioneren bij volwassenen boven de 50; de combinatie van aerobe training en krachttraining gaf de grootste effecten.",
      en: "Regular exercise, including resistance training, is associated with modest improvements in cognitive function in adults older than 50; combined aerobic and resistance training showed the largest effects.",
    },
    limitation: {
      nl: "De studies zijn te heterogeen om één exact recept voor te schrijven; de meeste effecten zijn klein tot matig en klinische relevantie op lange termijn is niet vastgesteld.",
      en: "Studies are too heterogeneous to prescribe one precise recipe; most effects are small to moderate and long-term clinical relevance is not established.",
    },
    practice: {
      nl: "Een gemengd programma van cardio en krachttraining is een redelijke, niet-belastende aanbeveling voor oudere volwassenen die hun cognitie of functioneren willen ondersteunen.",
      en: "A mixed programme of cardio and resistance training is a reasonable, low-burden recommendation for older adults wanting to support cognition or function.",
    },
  },
  {
    slug: "voeding-opbouwfase-bodybuilders-narratieve-review",
    pillar: "voeding",
    rating: "C",
    authors: "Iraki J, Fitschen P, Espinar S, Helms E",
    year: 2019,
    journal: "Sports (Basel) 7(7):154",
    doi: "10.3390/sports7070154",
    pmid: "31247944",
    url: "https://pubmed.ncbi.nlm.nih.gov/31247944/",
    studyType: { nl: "Narratieve review", en: "Narrative review" },
    topic: {
      nl: "Voedingsaanbevelingen voor kracht- en bodybuilders in de opbouwfase",
      en: "Nutrition recommendations for strength and bodybuilders in the off-season",
    },
    summary: {
      nl: "Voor spieropbouw met beperkte vettoename wordt doorgaans een bescheiden calorie-overschot (circa 10-20% boven onderhoud) met voldoende eiwit, verspreid over de dag, geadviseerd. Een aanbeveling uit een narratieve review, geen hard voorschrift.",
      en: "For muscle gain with limited fat gain, a modest calorie surplus (roughly 10-20% above maintenance) with sufficient protein spread across the day is usually recommended. Advice from a narrative review, not a hard prescription.",
    },
    limitation: {
      nl: "Gebaseerd op een narratieve review van de literatuur, niet op één gerandomiseerde vergelijking; de optimale surplus varieert per persoon en trainingsfase.",
      en: "Based on a narrative review of the literature, not a single randomised comparison; the optimal surplus varies per person and training phase.",
    },
    practice: {
      nl: "Een gematigd calorie-overschot met voldoende eiwit is een redelijk uitgangspunt voor wie in een opbouwfase vettoename wil beperken, afgestemd op het individu.",
      en: "A moderate calorie surplus with adequate protein is a reasonable starting point for those wanting to limit fat gain while building, adjusted to the individual.",
    },
  },
  {
    slug: "sportvoeding-basis-position-stand",
    pillar: "voeding",
    rating: "A",
    authors: "Thomas DT, Erdman KA, Burke LM",
    year: 2016,
    journal: "Medicine & Science in Sports & Exercise 48(3):543-568",
    doi: "10.1249/MSS.0000000000000852",
    pmid: "26891166",
    url: "https://pubmed.ncbi.nlm.nih.gov/26891166/",
    studyType: { nl: "Gezamenlijk positiestatement", en: "Joint position statement" },
    topic: {
      nl: "Sportvoeding en sportprestatie: ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada",
      en: "Nutrition and athletic performance: ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada",
    },
    summary: {
      nl: "Voldoende koolhydraten, eiwit en vocht rond de training ondersteunen prestatie en herstel; een gevarieerd voedingspatroon is de basis en supplementen zijn slechts een aanvulling.",
      en: "Adequate carbohydrate, protein and fluid around training support performance and recovery; a varied diet is the foundation, and supplements are only a complement.",
    },
    limitation: {
      nl: "Het statement richt zich op prestatiegericht sporten van gezonde, actieve volwassenen en vertaalt zich niet zonder meer naar elk persoon of doel.",
      en: "The statement targets performance-oriented exercise in healthy, active adults and does not translate automatically to every person or goal.",
    },
    practice: {
      nl: "Voor vrijwel elke sporter geldt: eet gevarieerd, houd voldoende koolhydraten en eiwit aan, en hydrateer rond de training. Vóórdat supplementen overwogen worden.",
      en: "For almost any athlete: eat a varied diet, get adequate carbohydrate and protein, and hydrate around training, before considering supplements.",
    },
  },
  {
    slug: "warming-up-en-prestatie-meta-analyse",
    pillar: "training",
    rating: "B",
    authors: "Fradkin AJ, Zazryn TR, Smoliga JM",
    year: 2010,
    journal: "Journal of Strength and Conditioning Research 24(1):140-148",
    doi: "10.1519/JSC.0b013e3181c643a0",
    pmid: "19996770",
    url: "https://pubmed.ncbi.nlm.nih.gov/19996770/",
    studyType: { nl: "Systematische review met meta-analyse", en: "Systematic review with meta-analysis" },
    topic: {
      nl: "Effecten van opwarmen op fysieke prestatie",
      en: "Effects of warming-up on physical performance",
    },
    summary: {
      nl: "Een gerichte warming-up verbetert doorgaans de daaropvolgende sportprestatie, mits die niet te vermoeiend is en aansluit bij de inspanning die volgt.",
      en: "A targeted warm-up generally improves subsequent sporting performance, provided it is not too tiring and matches the effort that follows.",
    },
    limitation: {
      nl: "De opgenomen studies zijn divers in opzet en uitkomstmaten, waardoor het exacte ideale warm-uprecept niet vast te stellen is.",
      en: "Included studies are diverse in design and outcome measures, so the exact ideal warm-up recipe cannot be established.",
    },
    practice: {
      nl: "Opwarmen vóór een sessie is een lage-risico-aanbeveling met een bescheiden prestatievoordeel, afgestemd op de aard van de training.",
      en: "Warming up before a session is a low-risk recommendation with a modest performance benefit, matched to the type of training.",
    },
  },
  {
    slug: "stretchen-en-blessurepreventie",
    pillar: "training",
    rating: "C",
    authors: "Thacker SB, Gilchrist J, Stroup DF, Kimsey CD Jr",
    year: 2004,
    journal: "Medicine & Science in Sports & Exercise 36(3):371-378",
    doi: "10.1249/01.mss.0000117134.83018.f7",
    pmid: "15076777",
    url: "https://pubmed.ncbi.nlm.nih.gov/15076777/",
    studyType: { nl: "Systematische review", en: "Systematic review" },
    topic: {
      nl: "De invloed van stretchen op het risico op sportblessures",
      en: "The impact of stretching on sports injury risk",
    },
    summary: {
      nl: "Er is onvoldoende bewijs dat routinematig stretchen vóór of na het sporten blessures voorkomt; eventuele effecten op blessures zijn niet overtuigend aangetoond in de beschouwde literatuur.",
      en: "There is insufficient evidence that routine stretching before or after exercise prevents injury; potential effects on injury are not convincingly demonstrated in the reviewed literature.",
    },
    limitation: {
      nl: "De opgenomen studies hadden wisselende kwaliteit en uiteenlopende definities van zowel stretchen als blessure.",
      en: "Included studies had varying quality and differing definitions of both stretching and injury.",
    },
    practice: {
      nl: "Stretchen kan om andere redenen nuttig zijn (bijv. bewegingscomfort), maar moet niet als bewezen blessurepreventie worden verkocht.",
      en: "Stretching may be useful for other reasons (e.g. movement comfort) but should not be sold as proven injury prevention.",
    },
  },
  {
    slug: "oefening-botdichtheid-postmenopauzale-vrouwen",
    pillar: "training",
    rating: "B",
    authors: "Kelley GA, Kelley KS, Kohrt WM",
    year: 2012,
    journal: "BMC Musculoskeletal Disorders 13:177",
    doi: "10.1186/1471-2474-13-177",
    pmid: "22992273",
    url: "https://pubmed.ncbi.nlm.nih.gov/22992273/",
    studyType: { nl: "Meta-analyse van gerandomiseerde studies", en: "Meta-analysis of randomised trials" },
    topic: {
      nl: "Oefening met grond- en gewrichtsbelasting en botdichtheid bij postmenopauzale vrouwen",
      en: "Ground and joint reaction force exercise and bone mineral density in postmenopausal women",
    },
    summary: {
      nl: "Oefening met grond- en gewrichtsbelasting, waaronder krachttraining, kan bij postmenopauzale vrouwen een klein gunstig effect hebben op de botdichtheid van onderrug en dijbeenhals.",
      en: "Ground- and joint-reaction-force exercise, including resistance training, can have a small beneficial effect on lumbar-spine and femoral-neck bone density in postmenopausal women.",
    },
    limitation: {
      nl: "De effecten zijn klein, heterogeen en gebaseerd op studies van wisselende duur; dit is geen vervanging voor een klinische aanpak van osteoporose.",
      en: "Effects are small, heterogeneous and based on studies of varying duration; this is not a replacement for clinical management of osteoporosis.",
    },
    practice: {
      nl: "Voor wie dit toepast, kan een programma met belastende oefening en krachttraining een redelijke bijdrage leveren aan botgezondheid, altijd afgestemd op individuele veiligheid.",
      en: "For those for whom it applies, a programme of load-bearing exercise and resistance training can reasonably contribute to bone health, always matched to individual safety.",
    },
  },
  {
    slug: "progressieve-krachttraining-ouderen-fysiek-functioneren",
    pillar: "training",
    rating: "A",
    authors: "Liu CJ, Latham NK",
    year: 2009,
    journal: "Cochrane Database of Systematic Reviews (3):CD002759",
    doi: "10.1002/14651858.CD002759.pub2",
    pmid: "19588334",
    url: "https://pubmed.ncbi.nlm.nih.gov/19588334/",
    studyType: { nl: "Cochrane systematic review", en: "Cochrane systematic review" },
    topic: {
      nl: "Progressieve krachttraining ter verbetering van fysiek functioneren bij ouderen",
      en: "Progressive resistance strength training for improving physical function in older adults",
    },
    summary: {
      nl: "Progressieve krachttraining verbetert het fysiek functioneren van ouderen, zoals loopsnelheid en het vermogen om uit een stoel te komen, en heeft een klein positief effect op kracht.",
      en: "Progressive resistance training improves physical function in older adults, such as walking speed and the ability to rise from a chair, with a small positive effect on strength.",
    },
    limitation: {
      nl: "De meeste deelnemers waren zelfstandig wonende ouderen; de effecten op kwetsbare of geïnstitutionaliseerde ouderen zijn minder duidelijk en de studies varieerden in kwaliteit.",
      en: "Most participants were community-dwelling older adults; effects in frail or institutionalised older adults are less clear and study quality varied.",
    },
    practice: {
      nl: "Progressieve krachttraining is een goed onderbouwde, veilige aanbeveling voor oudere volwassenen die hun dagelijks functioneren willen behouden.",
      en: "Progressive resistance training is a well-supported, safe recommendation for older adults wanting to maintain daily function.",
    },
  },
  {
    slug: "gestructureerde-training-type-2-diabetes-hba1c",
    pillar: "prestatie",
    rating: "A",
    authors: "Umpierre D, Ribeiro PA, Kramer CK, Leitão CB, Zucatti AT, Azevedo MJ, Gross JL, Ribeiro JP, Schaan BD",
    year: 2011,
    journal: "JAMA 305(17):1790-1799",
    doi: "10.1001/jama.2011.576",
    pmid: "21540423",
    url: "https://pubmed.ncbi.nlm.nih.gov/21540423/",
    studyType: { nl: "Systematische review met meta-regressie", en: "Systematic review with meta-regression" },
    topic: {
      nl: "Beweegadvies versus gestructureerde training en HbA1c bij type 2 diabetes",
      en: "Physical activity advice only or structured exercise training and HbA1c in type 2 diabetes",
    },
    summary: {
      nl: "Gestructureerd, gesuperviseerd beweegprogramma verbetert de bloedsuikerregulatie (HbA1c) bij type 2 diabetes meer dan alleen beweegadvies; ook krachttraining levert een zelfstandige bijdrage.",
      en: "Structured, supervised exercise training improves blood sugar control (HbA1c) in type 2 diabetes more than activity advice alone; resistance training also contributes independently.",
    },
    limitation: {
      nl: "De analyse betreft geplande trainingsprogramma's en geen exacte uitspraak over vrij bewegen in het dagelijks leven; individuele medische begeleiding blijft leidend.",
      en: "The analysis covers planned training programmes and not a precise statement about free-living activity; individual medical guidance remains leading.",
    },
    practice: {
      nl: "Voor mensen met type 2 diabetes is een begeleid trainingsprogramma met zowel duur- als krachttraining een zinvol onderdeel van de behandeling, naast medische begeleiding.",
      en: "For people with type 2 diabetes, a supervised programme of both aerobic and resistance training is a meaningful part of management, alongside medical care.",
    },
  },
];
