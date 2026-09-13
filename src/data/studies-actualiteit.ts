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
 */
export const studiesActualiteit: Study[] = [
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
];
