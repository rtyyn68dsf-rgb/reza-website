/**
 * REZA Evidence Library — gestructureerde data voor alle 60 publicaties.
 * Bron: content-pack/06-onderzoeksbibliotheek.md (audit 12 augustus 2026).
 *
 * Alle bibliografische velden (auteurs, jaar, tijdschrift, DOI, PMID, url)
 * zijn op 12 augustus 2026 rechtstreeks bij PubMed opgehaald en niet
 * verzonnen. De samenvattingen ("summary"/"practice") zijn bibliografisch
 * geverifieerd maar volgens het content-pack zelf nog niet regel voor
 * regel tegen de originele abstracts gecontroleerd (content-pack/07,
 * "Wat er nog niet klopt", punt 1). Vijf studies zijn daar met ⚠
 * gemarkeerd: periodisering (nr. 12) en de financieringsvermelding bij
 * zuivelinname (nr. 42) het duidelijkst. Voordat dit als definitief
 * afgerond geldt, moet iemand die controle nog uitvoeren.
 *
 * Twee studies (nrs. 46, 47) hebben in de brontekst geen aparte
 * "wat dit betekent voor REZA"-paragraaf. `practice` is daar bewust
 * `undefined` gelaten in plaats van verzonnen — de UI moet dat veld
 * dan overslaan, niet leeg tonen.
 *
 * EN-vertalingen zijn door de coding agent gemaakt (net als `en.ts`);
 * de content-pack leverde uitsluitend NL-tekst. Bibliografische velden
 * (auteurs/jaar/tijdschrift/doi/pmid/url/rating) zijn taalonafhankelijk.
 *
 * 13-08-2026: uitgebreid met 100 publicaties uit een aparte "Science-Based
 * Evidence Library" (zie studies100.ts voor herkomst en aanpak). Totaal nu
 * 160 studies; zie de samengestelde `studies`-export onderaan dit bestand.
 * 28-08-2026: uitgebreid met 12 werkelijk nieuwe studies uit REZA Health
 * PR #2 (zie studies-reza-pr2.ts) → 164 studies.
 * 14-09-2026: actualiteitenronde, drie nieuw geïndexeerde publicaties
 * (zie studies-actualiteit.ts) → 167 studies.
 */
import { studies100 } from "@/data/studies100";
import { studiesRezaPr2 } from "@/data/studies-reza-pr2";
import { studiesActualiteit } from "@/data/studies-actualiteit";
import { metLeeslaag } from "@/data/leeslaag";
import type { Locale } from "@/i18n/config";

import { pillarOrder, ratingOrder, type Pillar, type Rating } from "@/data/study-taxonomy";

export { pillarOrder, ratingOrder };
export type { Pillar, Rating };
export type LocalizedText = { nl: string; en: string };

export interface Study {
  /** Stabiele, taalonafhankelijke slug voor de detailroute. */
  slug: string;
  pillar: Pillar;
  rating: Rating;
  authors: string;
  year: number;
  journal: string;
  doi: string;
  /** Niet elke studie heeft een PMID (bv. sommige van de 100 uit de 13-08-2026-uitbreiding). */
  pmid?: string;
  url: string;
  studyType: LocalizedText;
  /**
   * Titel/onderwerp. Conventie (bewust behoud):
   * - eerste 60 + studies-reza-pr2 (72 studies): REZA-eigen beknopte
   *   NL-parafrase met korte EN-tegenhanger;
   * - studies100 (92 studies): de letterlijke officiële Engelstalige
   *   publicatietitel in beide locales, niet vertaald — een vertaling zou
   *   ten onrechte als officiële NL-titel kunnen worden gelezen.
   */
  topic: LocalizedText;
  summary: LocalizedText;
  /** Ontbreekt bewust bij nrs. 46 en 47 (eerste 60) en bij alle 100 uit de uitbreiding — brontekst geeft geen praktijkvertaling. */
  practice?: LocalizedText;
  limitation?: LocalizedText;
  conflictOfInterest?: LocalizedText;
  /** PICO-achtige velden, alleen aanwezig bij de 100 studies uit de 13-08-2026-uitbreiding (studies100.ts). */
  population?: LocalizedText;
  intervention?: LocalizedText;
  outcomes?: LocalizedText;
  /*
   * Leeslaag (11-09-2026, opdracht Roberto: "een leek moet in een
   * handomdraai zien wat een onderzoek betekent"). Alle vijf velden zijn
   * optioneel en worden per studie ingevuld vanuit het abstract van de
   * primaire bron; zolang ze ontbreken valt de pagina terug op de
   * bestaande velden. Nooit invullen zonder bron: liever leeg dan
   * verzonnen.
   */
  /** Nederlandse werktitel in gewone taal; de officiële titel blijft in `topic`. */
  plainTitle?: LocalizedText;
  /** De uitkomst in één zin, met de cijfers uit het abstract waar die er zijn. */
  verdict?: LocalizedText;
  /** Op wie de bevinding van toepassing is (leeftijd, trainingsstatus, geslacht). */
  forWhom?: LocalizedText;
  /** Aantal studies en deelnemers, in gewone taal. */
  scale?: LocalizedText;
  /** Wat de bevinding relativeert, in gewone taal. */
  caveat?: LocalizedText;
  /** Datum waarop deze studie voor het laatst is bijgewerkt (YYYY-MM-DD). */
  lastUpdated?: string;
  /** Slug-aliases naar verwante studies (cross-referencing). */
  relatedStudies?: string[];
}


/** Eerste 60 publicaties (content-pack audit 12-08-2026). Zie studies100.ts voor de uitbreiding. */
const studies60: Study[] = [
  // ---- Pijler 1 — Training & beweging (27) ----
  {
    slug: "acsm-position-stand-krachttraining",
    pillar: "training",
    rating: "A",
    authors:
      "Currier BS, D'Souza AC, Singh MAF, Lowisz CV, Rawson ES, Schoenfeld BJ, Smith-Ryan AE, Steen JP, Thomas GA, Triplett NT, Washington TA, Werner TJ, Phillips SM",
    year: 2026,
    journal: "Medicine & Science in Sports & Exercise 58(4):851-872",
    doi: "10.1249/MSS.0000000000003897",
    pmid: "41843416",
    url: "https://pubmed.ncbi.nlm.nih.gov/41843416/",
    studyType: {
      nl: "Position stand, overzicht van reviews",
      en: "Position stand, overview of reviews",
    },
    topic: {
      nl: "ACSM position stand: krachttraining voor spierfunctie, hypertrofie en fysiek presteren",
      en: "Strength training, the big picture",
    },
    summary: {
      nl: "Een officieel standpunt van het American College of Sports Medicine, opgebouwd uit een overkoepelende analyse van bestaande systematische reviews over krachttrainingvoorschriften bij gezonde volwassenen.",
      en: "An official position stand from the American College of Sports Medicine, built from an overarching analysis of existing systematic reviews on strength-training prescriptions for healthy adults.",
    },
    practice: {
      nl: "Dit is het zwaarstwegende document in de hele bibliotheek en het vertrekpunt voor de programmering. Waar dit standpunt afwijkt van individuele studies, weegt dit standpunt zwaarder.",
      en: "The heaviest-weighing document in the library and the starting point for REZA's programming.",
    },
  },
  {
    slug: "dosis-respons-trainingsvolume-spiermassa",
    pillar: "training",
    rating: "A",
    authors: "Schoenfeld BJ, Ogborn D, Krieger JW",
    year: 2017,
    journal: "Journal of Sports Sciences 35(11):1073-1082",
    doi: "10.1080/02640414.2016.1210197",
    pmid: "27433992",
    url: "https://pubmed.ncbi.nlm.nih.gov/27433992/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Dosis-responsrelatie tussen wekelijks trainingsvolume en toename van spiermassa",
      en: "Training volume and muscle growth",
    },
    summary: {
      nl: "Meer wekelijkse sets per spiergroep hangt samen met meer spiergroei, met een graduele dosis-responsrelatie.",
      en: "More weekly sets per muscle group are associated with more muscle growth, in a graded dose-response relationship.",
    },
    practice: {
      nl: "Volume is een stuurknop, geen constante. Bij stagnatie wordt eerst gekeken of het volume klopt, voordat er aan oefeningen of intensiteit wordt gesleuteld.",
      en: "At REZA, volume is a dial, not a constant. When progress stalls, volume is checked first, before touching exercises or intensity.",
    },
  },
  {
    slug: "dosis-respons-krachttraining-volume-frequentie",
    pillar: "training",
    rating: "A",
    authors: "Pelland JC, Remmert JF, Robinson ZP, Hinson SR, Zourdos MC",
    year: 2026,
    journal: "Sports Medicine 56(2):481-505",
    doi: "10.1007/s40279-025-02344-w",
    pmid: "41343037",
    url: "https://pubmed.ncbi.nlm.nih.gov/41343037/",
    studyType: {
      nl: "Serie meta-regressies",
      en: "Series of meta-regressions",
    },
    topic: {
      nl: "De dosis-respons van krachttraining: meta-regressies over wekelijks volume en frequentie",
      en: "Dose-response of strength training: meta-regressions on weekly volume and frequency",
    },
    summary: {
      nl: "Een actuele analyse van hoe wekelijks volume en frequentie samenhangen met spiergroei en krachttoename.",
      en: "An up-to-date analysis of how weekly volume and frequency relate to muscle growth and strength gains.",
    },
    practice: {
      nl: "De meest recente kwantitatieve onderbouwing voor het bepalen van setaantallen per week. Vervangt oudere volumeanalyses als eerste referentie.",
      en: "The most recent quantitative basis for setting weekly set counts. Supersedes older volume analyses as the primary reference.",
    },
  },
  {
    slug: "trainingsfrequentie-spierhypertrofie",
    pillar: "training",
    rating: "B",
    authors: "Schoenfeld BJ, Ogborn D, Krieger JW",
    year: 2016,
    journal: "Sports Medicine 46(11):1689-1697",
    doi: "10.1007/s40279-016-0543-8",
    pmid: "27102172",
    url: "https://pubmed.ncbi.nlm.nih.gov/27102172/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Trainingsfrequentie en spierhypertrofie",
      en: "Training frequency and muscle hypertrophy",
    },
    summary: {
      nl: "Een spiergroep vaker per week trainen hangt samen met meer spiergroei, waarbij het onderscheid met totaal volume lastig te scheiden is.",
      en: "Training a muscle group more often per week is associated with more muscle growth, though the distinction from total volume is hard to isolate.",
    },
    practice: {
      nl: "Bij twee trainingsdagen per week wordt gekozen voor verdeling over het hele lichaam in plaats van een splitsing waarbij elke spiergroep één keer aan bod komt.",
      en: "With two training days a week, REZA chooses a full-body split over a division where each muscle group is hit only once.",
    },
  },
  {
    slug: "trainingsfrequentie-optimum-hypertrofie",
    pillar: "training",
    rating: "B",
    authors: "Schoenfeld BJ, Grgic J, Krieger J",
    year: 2019,
    journal: "Journal of Sports Sciences 37(11):1286-1295",
    doi: "10.1080/02640414.2018.1555906",
    pmid: "30558493",
    url: "https://pubmed.ncbi.nlm.nih.gov/30558493/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Hoe vaak per week moet een spier getraind worden voor maximale hypertrofie",
      en: "How often a muscle needs training for maximum hypertrophy",
    },
    summary: {
      nl: "Wanneer het wekelijkse volume gelijk is, is het effect van frequentie op spiergroei beperkt.",
      en: "When weekly volume is matched, the effect of frequency on muscle growth is limited.",
    },
    practice: {
      nl: "De verdeling over de week wordt gekozen op basis van agenda en herstel, niet omdat een bepaalde frequentie op zichzelf beter zou zijn.",
      en: "The split across the week is chosen based on schedule and recovery, not because a particular frequency is inherently better.",
    },
  },
  {
    slug: "trainen-tot-spierfalen-kracht-hypertrofie",
    pillar: "training",
    rating: "B",
    authors: "Grgic J, Schoenfeld BJ, Orazem J, Sabol F",
    year: 2022,
    journal: "Journal of Sport and Health Science 11(2):202-211",
    doi: "10.1016/j.jshs.2021.01.007",
    pmid: "33497853",
    url: "https://pubmed.ncbi.nlm.nih.gov/33497853/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Trainen tot spierfalen of niet, voor kracht en hypertrofie",
      en: "Training to muscular failure",
    },
    summary: {
      nl: "Trainen tot het punt waarop geen herhaling meer lukt is niet noodzakelijk om kracht of spiermassa op te bouwen.",
      en: "Training to the point where no further rep is possible is not necessary to build strength or muscle mass.",
    },
    // Praktijkzin genuanceerd op 2-12-2026 (besluit Roberto, optie b): CONFLICT met PMID 43090668
    // (Pang 2026, umbrella review: "preserved adaptation was not established"). Eerder: "zonder
    // aantoonbaar resultaatverlies". Rest van het record ongewijzigd.
    practice: {
      nl: "Sets worden zelden tot volledig falen uitgevoerd. Dat scheelt herstelkosten en blessurerisico. Een verlies aan resultaat is daarbij niet aangetoond, maar gelijkwaardigheid is ook niet vastgesteld.",
      en: "At REZA, sets are rarely taken to complete failure. That saves on recovery cost. No loss of results has been shown, but equivalence has not been established either.",
    },
  },
  {
    slug: "afstand-tot-spierfalen-hypertrofie",
    pillar: "training",
    rating: "B",
    authors: "Refalo MC, Helms ER, Trexler ET, Hamilton DL, Fyfe JJ",
    year: 2023,
    journal: "Sports Medicine 53(3):649-665",
    doi: "10.1007/s40279-022-01784-y",
    pmid: "36334240",
    url: "https://pubmed.ncbi.nlm.nih.gov/36334240/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Invloed van de afstand tot spierfalen op skeletspierhypertrofie",
      en: "Proximity to failure and skeletal muscle hypertrophy",
    },
    summary: {
      nl: "Hoe dicht een set bij spierfalen komt, beïnvloedt de mate van spiergroei.",
      en: "How close a set comes to failure influences the degree of muscle growth.",
    },
    practice: {
      nl: 'De instructie is niet "tot u niet meer kunt", maar een concrete afstand tot falen per set, die per oefening en per fase varieert.',
      en: "The instruction isn't \"until you can't anymore\", but a specific distance from failure per set, which varies by exercise and phase.",
    },
  },
  {
    slug: "dosis-respons-afstand-tot-falen",
    pillar: "training",
    rating: "B",
    authors:
      "Robinson ZP, Pelland JC, Remmert JF, Refalo MC, Jukic I, Steele J, Zourdos MC",
    year: 2024,
    journal: "Sports Medicine 54(9):2209-2231",
    doi: "10.1007/s40279-024-02069-2",
    pmid: "38970765",
    url: "https://pubmed.ncbi.nlm.nih.gov/38970765/",
    studyType: {
      nl: "Serie meta-regressies",
      en: "Series of meta-regressions",
    },
    topic: {
      nl: "Dosis-respons tussen geschatte afstand tot falen, krachtwinst en hypertrofie",
      en: "Dose-response between estimated proximity to failure, strength gain and hypertrophy",
    },
    summary: {
      nl: "Kracht en spiergroei reageren niet op dezelfde manier op hoe dicht een set bij falen wordt uitgevoerd.",
      en: "Strength and muscle growth don't respond the same way to how close to failure a set is taken.",
    },
    practice: {
      nl: "Krachtdoelen en spiergroeidoelen krijgen een andere instructie voor intensiteit binnen de set.",
      en: "Strength goals and hypertrophy goals get a different intensity instruction within the set.",
    },
  },
  {
    slug: "trainen-tot-falen-kracht-hypertrofie-vermogen",
    pillar: "training",
    rating: "B",
    authors:
      "Vieira AF, Umpierre D, Teodoro JL, Lisboa SC, Baroni BM, Izquierdo M, Cadore EL",
    year: 2021,
    journal: "Journal of Strength and Conditioning Research 35(4):1165-1175",
    doi: "10.1519/JSC.0000000000003936",
    pmid: "33555822",
    url: "https://pubmed.ncbi.nlm.nih.gov/33555822/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Trainen tot falen of niet: kracht, hypertrofie en vermogen",
      en: "Training to failure or not: strength, hypertrophy and power",
    },
    summary: {
      nl: "Een tweede, onafhankelijke analyse van de vraag of trainen tot spierfalen meer kracht en spiergroei oplevert, met een vergelijkbare strekking als de eerdere meta-analyse over dit onderwerp in deze bibliotheek.",
      en: "A second, independent analysis of whether training to muscle failure produces more strength and muscle growth, with a similar conclusion to the earlier meta-analysis on this topic in this library.",
    },
    practice: {
      nl: "Twee onafhankelijke meta-analyses die dezelfde kant op wijzen maken dit een van de steviger onderbouwde keuzes in de programmering.",
      en: "Two independent meta-analyses pointing the same direction make this one of the sturdier-supported choices in REZA's programming.",
    },
  },
  {
    slug: "hypertrofie-krachtwinst-gelijk-volume-belasting",
    pillar: "training",
    rating: "B",
    authors:
      "Carvalho L, Junior RM, Barreira J, Schoenfeld BJ, Orazem J, Barroso R",
    year: 2022,
    journal: "Applied Physiology, Nutrition, and Metabolism 47(4):357-368",
    doi: "10.1139/apnm-2021-0515",
    pmid: "35015560",
    url: "https://pubmed.ncbi.nlm.nih.gov/35015560/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Hypertrofie en krachtwinst bij verschillende, in volume gelijkgestelde belastingen",
      en: "Hypertrophy and strength gain across volume-matched loads",
    },
    summary: {
      nl: "Bij gelijk volume levert trainen met lichtere en zwaardere gewichten vergelijkbare spiergroei op, terwijl krachtwinst gunstiger uitvalt bij zwaardere belasting.",
      en: "At matched volume, training with lighter and heavier weights produces comparable muscle growth, while strength gains favour heavier loads.",
    },
    practice: {
      nl: "Wie door een blessure niet zwaar kan tillen, kan met lichtere gewichten alsnog spiermassa opbouwen. Voor kracht blijft zwaarder tillen nodig.",
      en: "Someone who can't lift heavy due to an injury can still build muscle mass with lighter weights. Strength gains still require heavier loading.",
    },
  },
  {
    slug: "herhalingsduur-spierhypertrofie",
    pillar: "training",
    rating: "B",
    authors: "Schoenfeld BJ, Ogborn DI, Krieger JW",
    year: 2015,
    journal: "Sports Medicine 45(4):577-585",
    doi: "10.1007/s40279-015-0304-0",
    pmid: "25601394",
    url: "https://pubmed.ncbi.nlm.nih.gov/25601394/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Effect van herhalingsduur op spierhypertrofie",
      en: "Effect of repetition duration on muscle hypertrophy",
    },
    summary: {
      nl: "Binnen een brede marge maakt het tempo waarin een herhaling wordt uitgevoerd weinig verschil voor spiergroei.",
      en: "Within a broad range, the tempo of a repetition makes little difference to muscle growth.",
    },
    practice: {
      nl: "Tempovoorschriften worden gebruikt om techniek en controle te sturen, niet omdat een bepaald tempo op zichzelf meer spiergroei zou geven.",
      en: "Tempo prescriptions at REZA are used to control technique and form, not because a particular tempo itself produces more muscle growth.",
    },
  },
  {
    slug: "periodisering-gelijk-trainingsvolume",
    pillar: "training",
    rating: "B",
    authors:
      "Moesgaard L, Beck MM, Christiansen L, Aagaard P, Lundbye-Jensen J",
    year: 2022,
    journal: "Sports Medicine 52(7):1647-1666",
    doi: "10.1007/s40279-021-01636-1",
    pmid: "35044672",
    url: "https://pubmed.ncbi.nlm.nih.gov/35044672/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Effect van periodisering bij gelijk trainingsvolume",
      en: "Effect of periodisation at matched training volume",
    },
    summary: {
      nl: "Wanneer het totale volume gelijk is, is het extra effect van periodisering op kracht en spiergroei beperkter dan vaak wordt aangenomen. ⚠ conclusie nog te herbevestigen tegen de volledige tekst voordat dit als definitief geldt.",
      en: "When total volume is matched, the added effect of periodisation on strength and muscle growth is more limited than often assumed. ⚠ conclusion still to be reconfirmed against the full text before this is treated as final.",
    },
    practice: {
      nl: "Opbouw over de maanden wordt gebruikt voor herstelsturing en variatie, en wordt niet gepresenteerd als een op zichzelf staand voordeel.",
      en: "Progression over the months is used for managing recovery and variation, and isn't presented as a standalone advantage.",
    },
  },
  {
    slug: "split-versus-fullbody-training",
    pillar: "training",
    rating: "B",
    authors:
      "Ramos-Campo DJ, Benito-Peinado PJ, Andreu-Caravaca L, Rojo-Tirado MA, Rubio-Arias JA",
    year: 2024,
    journal: "Journal of Strength and Conditioning Research 38(7):1330-1340",
    doi: "10.1519/JSC.0000000000004774",
    pmid: "38595233",
    url: "https://pubmed.ncbi.nlm.nih.gov/38595233/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Split- versus full-bodytraining voor kracht en spiergroei",
      en: "Split versus full-body training for strength and muscle growth",
    },
    summary: {
      nl: "Een vergelijking tussen programma's die het lichaam opdelen en programma's die het hele lichaam per sessie trainen.",
      en: "A comparison between programmes that divide the body across sessions and programmes that train the whole body each session.",
    },
    practice: {
      nl: "De indeling wordt gekozen op basis van het aantal beschikbare dagen, niet op basis van gewoonte in de sportschool.",
      en: "The split is chosen based on the number of available days, not gym habit.",
    },
  },
  {
    slug: "velocity-loss-thresholds-krachttraining",
    pillar: "training",
    rating: "B",
    authors:
      "Jukic I, Castilla AP, Ramos AG, Van Hooren B, McGuigan MR, Helms ER",
    year: 2023,
    journal: "Sports Medicine 53(1):177-214",
    doi: "10.1007/s40279-022-01754-4",
    pmid: "36178597",
    url: "https://pubmed.ncbi.nlm.nih.gov/36178597/",
    studyType: {
      nl: "Systematische review, meta-analyse en kritische beoordeling",
      en: "Systematic review, meta-analysis and critical appraisal",
    },
    topic: {
      nl: "Velocity loss thresholds bij krachttraining",
      en: "Velocity loss thresholds in strength training",
    },
    summary: {
      nl: "Het sturen van sets op snelheidsverlies is een manier om vermoeidheid binnen een set te begrenzen, met per uitkomstmaat verschillende effecten.",
      en: "Steering sets by velocity loss is one way to limit within-set fatigue, with effects that differ per outcome measure.",
    },
    practice: {
      nl: "Relevant voor gevorderden bij wie de belasting nauwkeurig gedoseerd moet worden. Voor de meeste cliënten voegt dit weinig toe boven een goede inschatting van de afstand tot falen.",
      en: "Relevant for advanced clients whose load needs precise dosing. For most clients it adds little over a good estimate of proximity to failure.",
    },
  },
  {
    slug: "excentrisch-versus-concentrisch-hypertrofie",
    pillar: "training",
    rating: "C",
    authors:
      "da Silva LSL, Gonçalves LDS, Alves Campos PH, Benjamim CJR, Tasinafo Junior MF, de Lima LCR, Bueno Junior CR, Alves CPL",
    year: 2025,
    journal: "Journal of Strength and Conditioning Research 39(1):115-134",
    doi: "10.1519/JSC.0000000000004981",
    pmid: "39652733",
    url: "https://pubmed.ncbi.nlm.nih.gov/39652733/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Excentrische versus concentrische spieracties en hypertrofie",
      en: "Eccentric versus concentric muscle actions and hypertrophy",
    },
    summary: {
      nl: "Een vergelijking tussen het remmende en het duwende deel van een beweging als afzonderlijke trainingsprikkel.",
      en: "A comparison between the lowering and pushing phase of a movement as separate training stimuli.",
    },
    practice: {
      nl: "Interessant voor specifieke doelen, maar niet sterk genoeg om het gewone programma op aan te passen.",
      en: "Interesting for specific goals, but not strong enough to change the standard programme.",
    },
  },
  {
    slug: "gelijktijdige-duur-en-krachttraining",
    pillar: "training",
    rating: "B",
    authors:
      "Schumann M, Feuerbacher JF, Sünkeler M, Freitag N, Rønnestad BR, Doma K, Lundberg TR",
    year: 2022,
    journal: "Sports Medicine 52(3):601-612",
    doi: "10.1007/s40279-021-01587-7",
    pmid: "34757594",
    url: "https://pubmed.ncbi.nlm.nih.gov/34757594/",
    studyType: {
      nl: "Bijgewerkte systematische review met meta-analyse",
      en: "Updated systematic review with meta-analysis",
    },
    topic: {
      nl: "Verenigbaarheid van gelijktijdige duur- en krachttraining",
      en: "Compatibility of concurrent endurance and strength training",
    },
    summary: {
      nl: "Cardiotraining naast krachttraining hoeft spiergroei en krachtwinst niet in de weg te zitten, mits de opzet klopt.",
      en: "Cardio training alongside strength training doesn't have to get in the way of muscle growth and strength gains, provided the setup is right.",
    },
    practice: {
      nl: "Wie wil hardlopen of fietsen naast de krachttraining hoeft daar niet mee te stoppen. Het wordt ingepland in plaats van ontraden.",
      en: "Anyone who wants to run or cycle alongside strength training doesn't need to stop. It gets planned in rather than discouraged.",
    },
  },
  {
    slug: "krachttraining-bij-vrouwen",
    pillar: "training",
    rating: "B",
    authors: "Hagstrom AD, Marshall PW, Halaki M, Hackett DA",
    year: 2020,
    journal: "Sports Medicine 50(6):1075-1093",
    doi: "10.1007/s40279-019-01247-x",
    pmid: "31820374",
    url: "https://pubmed.ncbi.nlm.nih.gov/31820374/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Krachttraining bij vrouwen: kracht en hypertrofie",
      en: "Strength training in women: strength and hypertrophy",
    },
    summary: {
      nl: "Een analyse van de effecten van krachttraining specifiek bij vrouwen, een groep die in veel oudere studies ondervertegenwoordigd is.",
      en: "An analysis of strength training effects specifically in women, a group underrepresented in much of the older literature.",
    },
    practice: {
      nl: "Relevant omdat een aanzienlijk deel van de literatuur op mannen is gebaseerd. Aannames worden niet zonder meer overgezet.",
      en: "Relevant because a substantial share of the literature is based on men. Assumptions aren't carried over without checking.",
    },
  },
  {
    slug: "moderatoren-krachtwinst-hypertrofie",
    pillar: "training",
    rating: "C",
    authors: "Polito MD, Papst RR, Farinatti P",
    year: 2021,
    journal: "Journal of Sports Sciences 39(19):2189-2198",
    doi: "10.1080/02640414.2021.1924978",
    pmid: "33977848",
    url: "https://pubmed.ncbi.nlm.nih.gov/33977848/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Moderatoren van krachtwinst en hypertrofie",
      en: "Moderators of strength gain and hypertrophy",
    },
    summary: {
      nl: "Welke factoren de uitkomst van krachttraining beïnvloeden en hoeveel variatie er tussen individuen bestaat.",
      en: "Which factors influence the outcome of strength training and how much variation exists between individuals.",
    },
    practice: {
      nl: "Onderbouwt waarom er geen standaardprogramma bestaat. Twee mensen met hetzelfde schema komen niet op hetzelfde punt uit.",
      en: "Explains why no standard programme exists. Two people on the same schedule don't end up in the same place.",
    },
  },
  {
    slug: "moderatoren-krachttraining-jonge-vrouwen",
    pillar: "training",
    rating: "C",
    authors: "Molinari T, Radaelli R, Rech A, Brusco CM, Markarian AM, Lopez P",
    year: 2024,
    journal: "Journal of Strength and Conditioning Research 38(4):804-814",
    doi: "10.1519/JSC.0000000000004666",
    pmid: "38090747",
    url: "https://pubmed.ncbi.nlm.nih.gov/38090747/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Moderatoren van krachttrainingseffecten bij gezonde jonge vrouwen",
      en: "Moderators of strength-training effects in healthy young women",
    },
    summary: {
      nl: "Welke factoren de uitkomst van krachttraining beïnvloeden, specifiek bij jonge vrouwen. Een aanvulling op het bredere onderzoek naar moderatoren van krachtwinst en spiergroei.",
      en: "Which factors influence the outcome of strength training, specifically in young women. A supplement to the broader study on moderators of strength and muscle gain.",
    },
    practice: {
      nl: "Ondersteunend, niet sturend. Opgenomen voor volledigheid.",
      en: "Supporting, not directive. Included for completeness.",
    },
  },
  {
    slug: "supersets-versus-traditionele-krachttraining",
    pillar: "training",
    rating: "C",
    authors: "Zhang X, Weakley J, Li H, Li Z, García-Ramos A",
    year: 2025,
    journal: "Sports Medicine 55(4):953-975",
    doi: "10.1007/s40279-025-02176-8",
    pmid: "39903375",
    url: "https://pubmed.ncbi.nlm.nih.gov/39903375/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Supersets versus traditionele krachttraining",
      en: "Supersets versus traditional strength training",
    },
    summary: {
      nl: "Supersets veranderen de tijdsduur en de ervaren zwaarte van een training, met effecten op mechanische en metabole uitkomsten.",
      en: "Supersets change the duration and perceived intensity of a session, with effects on mechanical and metabolic outcomes.",
    },
    practice: {
      nl: "Bruikbaar om een sessie korter te maken voor wie weinig tijd heeft, met de kanttekening dat de ervaren zwaarte toeneemt.",
      en: "Useful for shortening a session for clients short on time, with the caveat that perceived effort increases.",
    },
  },
  {
    slug: "oefeninterventies-blessurepreventie",
    pillar: "training",
    rating: "A",
    authors: "Lauersen JB, Bertelsen DM, Andersen LB",
    year: 2014,
    journal: "British Journal of Sports Medicine 48(11):871-877",
    doi: "10.1136/bjsports-2013-092538",
    pmid: "24100287",
    url: "https://pubmed.ncbi.nlm.nih.gov/24100287/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Effectiviteit van oefeninterventies om sportblessures te voorkomen",
      en: "Effectiveness of exercise interventions to prevent sports injuries",
    },
    summary: {
      nl: "Oefenprogramma's verlagen het risico op sportblessures, waarbij krachttraining er als effectiefste categorie uitkomt en rekken geen aantoonbaar beschermend effect laat zien.",
      en: "Exercise programmes reduce the risk of sports injuries, with strength training emerging as the most effective category and stretching showing no demonstrable protective effect.",
    },
    practice: {
      nl: "Krachttraining wordt gepresenteerd als de meest onderbouwde vorm van blessurepreventie. Rekken wordt niet als preventiemiddel verkocht.",
      en: "REZA presents strength training as the most evidence-based form of injury prevention. Stretching is not sold as a prevention tool.",
    },
  },
  {
    slug: "krachttraining-dosisafhankelijke-blessurepreventie",
    pillar: "training",
    rating: "A",
    authors: "Lauersen JB, Andersen TE, Andersen LB",
    year: 2018,
    journal: "British Journal of Sports Medicine 52(24):1557-1563",
    doi: "10.1136/bjsports-2018-099078",
    pmid: "30131332",
    url: "https://pubmed.ncbi.nlm.nih.gov/30131332/",
    studyType: {
      nl: "Systematische review, kwalitatieve analyse en meta-analyse",
      en: "Systematic review, qualitative analysis and meta-analysis",
    },
    topic: {
      nl: "Krachttraining als dosisafhankelijke en veilige preventie van blessures",
      en: "Strength training as dose-dependent, safe injury prevention",
    },
    summary: {
      nl: "Het beschermende effect van krachttraining op acute en overbelastingsblessures neemt toe met de hoeveelheid training, zonder aanwijzingen voor extra risico.",
      en: "The protective effect of strength training on acute and overuse injuries increases with the amount of training, without evidence of extra risk.",
    },
    practice: {
      nl: "De meest concrete onderbouwing voor krachttraining bij mensen met terugkerende klachten. Meer krachttraining is hier aantoonbaar beter, tot op zekere hoogte.",
      en: "The most concrete evidence for strength training in clients with recurring complaints. More strength training is demonstrably better here, up to a point.",
    },
  },
  {
    slug: "volume-nordic-hamstring-oefening",
    pillar: "training",
    rating: "B",
    authors: "Cuthbert M, Ripley N, McMahon JJ, Evans M, Haff GG, Comfort P",
    year: 2020,
    journal: "Sports Medicine 50(1):83-99",
    doi: "10.1007/s40279-019-01178-7",
    pmid: "31502142",
    url: "https://pubmed.ncbi.nlm.nih.gov/31502142/",
    studyType: {
      nl: "Systematische review met meta-analyses",
      en: "Systematic review with meta-analyses",
    },
    topic: {
      nl: "Volume van de Nordic hamstring-oefening en excentrische kracht",
      en: "Volume of the Nordic hamstring exercise and eccentric strength",
    },
    summary: {
      nl: "Hoeveel van deze specifieke oefening nodig is voor aanpassing in kracht en spierarchitectuur.",
      en: "How much of this specific exercise is needed for adaptation in strength and muscle architecture.",
    },
    practice: {
      nl: "Relevant voor cliënten met hamstringklachten of een sportachtergrond met sprintbelasting.",
      en: "Relevant for clients with hamstring complaints or a sprint-heavy sporting background.",
    },
  },
  {
    slug: "excentrische-training-hamstringblessures",
    pillar: "training",
    rating: "B",
    authors:
      "Goode AP, Reiman MP, Harris L, DeLisa L, Kauffman A, Beltramo D, Poole C, Ledbetter L, Taylor AB",
    year: 2015,
    journal: "British Journal of Sports Medicine 49(6):349-356",
    doi: "10.1136/bjsports-2014-093466",
    pmid: "25227125",
    url: "https://pubmed.ncbi.nlm.nih.gov/25227125/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Excentrische training ter voorkoming van hamstringblessures hangt af van therapietrouw",
      en: "Eccentric training to prevent hamstring injuries depends on adherence",
    },
    summary: {
      nl: "Het preventieve effect hangt sterk samen met de mate waarin deelnemers het programma daadwerkelijk uitvoerden.",
      en: "The preventive effect correlates strongly with how faithfully participants actually carried out the programme.",
    },
    practice: {
      nl: "Een van de duidelijkste voorbeelden dat het beste programma waardeloos is als het niet wordt gedaan. Wordt gebruikt in de onderbouwing van de pijler gedrag en gewoontes.",
      en: "One of the clearest examples that the best programme is worthless if it isn't done. Used to support the mental-coaching pillar.",
    },
  },
  {
    slug: "dosering-statisch-rekken-lenigheid",
    pillar: "training",
    rating: "B",
    authors:
      "Ingram LA, Tomkinson GR, d'Unienville NMA, Gower B, Gleadhill S, Boyle T, Bennett H",
    year: 2025,
    journal: "Sports Medicine 55(3):597-617",
    doi: "10.1007/s40279-024-02143-9",
    pmid: "39614059",
    url: "https://pubmed.ncbi.nlm.nih.gov/39614059/",
    studyType: {
      nl: "Systematische review, meta-analyse en multivariate meta-regressie",
      en: "Systematic review, meta-analysis and multivariate meta-regression",
    },
    topic: {
      nl: "Optimale dosering van statisch rekken voor lenigheid",
      en: "Optimal dosing of static stretching for flexibility",
    },
    summary: {
      nl: "Hoeveel statisch rekken nodig is om de bewegingsuitslag daadwerkelijk te vergroten.",
      en: "How much static stretching is needed to actually increase range of motion.",
    },
    practice: {
      nl: 'Wie meer bewegingsuitslag nodig heeft krijgt een concrete dosering in plaats van "even goed rekken".',
      en: 'Anyone needing more range of motion gets a concrete dose rather than "just stretch properly".',
    },
  },
  {
    slug: "langdurig-statisch-rekken-spierstijfheid",
    pillar: "training",
    rating: "B",
    authors: "Takeuchi K, Nakamura M, Konrad A, Mizuno T",
    year: 2023,
    journal:
      "Scandinavian Journal of Medicine & Science in Sports 33(8):1294-1306",
    doi: "10.1111/sms.14402",
    pmid: "37231582",
    url: "https://pubmed.ncbi.nlm.nih.gov/37231582/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Langdurig statisch rekken en spierstijfheid",
      en: "Long-term static stretching and muscle stiffness",
    },
    summary: {
      nl: "Volgehouden rekprogramma's over langere tijd hangen samen met een afname van spierstijfheid.",
      en: "Sustained stretching programmes over time are associated with a reduction in muscle stiffness.",
    },
    practice: {
      nl: "Mobiliteit is een trainbare eigenschap die tijd kost. Losse rekoefeningen voorafgaand aan een training zijn iets anders dan een mobiliteitsprogramma.",
      en: "Mobility is a trainable quality that takes time. A few stretches before training is a different thing from a mobility programme.",
    },
  },
  {
    slug: "foam-rolling-in-combinatie-met-rekken",
    pillar: "training",
    rating: "C",
    authors: "Konrad A, Nakamura M, Bernsteiner D, Tilp M",
    year: 2021,
    journal: "Journal of Sports Science and Medicine 20(3):535-545",
    doi: "10.52082/jssm.2021.535",
    pmid: "34267594",
    url: "https://pubmed.ncbi.nlm.nih.gov/34267594/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Foam rolling in combinatie met rekken",
      en: "Foam rolling combined with stretching",
    },
    summary: {
      nl: "Het gecombineerde effect van foam rolling en rekken op bewegingsuitslag en prestatie.",
      en: "The combined effect of foam rolling and stretching on range of motion and performance.",
    },
    practice: {
      nl: "Foam rolling wordt niet gepresenteerd als noodzakelijk onderdeel. Wie het prettig vindt kan het doen.",
      en: "Foam rolling isn't presented as a necessary component. Anyone who finds it useful can do it.",
    },
  },

  // ---- Pijler 2 — Voeding (17) ----
  {
    slug: "eiwitsuppletie-spiermassa-kracht",
    pillar: "voeding",
    rating: "A",
    authors:
      "Morton RW, Murphy KT, McKellar SR, Schoenfeld BJ, Henselmans M, Helms E, Aragon AA, Devries MC, Banfield L, Krieger JW, Phillips SM",
    year: 2018,
    journal: "British Journal of Sports Medicine 52(6):376-384",
    doi: "10.1136/bjsports-2017-097608",
    pmid: "28698222",
    url: "https://pubmed.ncbi.nlm.nih.gov/28698222/",
    studyType: {
      nl: "Systematische review, meta-analyse en meta-regressie",
      en: "Systematic review, meta-analysis and meta-regression",
    },
    topic: {
      nl: "Effect van eiwitsuppletie op spiermassa en kracht bij krachttraining",
      en: "Protein and muscle preservation",
    },
    summary: {
      nl: "Extra eiwit levert een kleine maar reële winst op in kracht en vetvrije massa bij mensen die krachttraining doen, met een punt waarboven meer nauwelijks nog iets toevoegt.",
      en: "Extra protein delivers a small but real gain in strength and fat-free mass for people doing strength training, with a point beyond which more adds almost nothing.",
    },
    practice: {
      nl: "De basis onder elk eiwitadvies dat we geven. Ook de reden dat we niet meer aanraden dan nodig is.",
      en: "The basis under every protein recommendation REZA makes, and the reason not to recommend more than necessary.",
    },
  },
  {
    slug: "eiwitinname-behoud-spiermassa-functie",
    pillar: "voeding",
    rating: "A",
    authors:
      "Nunes EA, Colenso-Semple L, McKellar SR, Yau T, Ali MU, Fitzpatrick-Lewis D, Sherifali D, Gaudichon C, Tomé D, Atherton PJ, Robles MC, Naranjo-Modad S, Braun M, Landi F, Phillips SM",
    year: 2022,
    journal: "Journal of Cachexia, Sarcopenia and Muscle 13(2):795-810",
    doi: "10.1002/jcsm.12922",
    pmid: "35187864",
    url: "https://pubmed.ncbi.nlm.nih.gov/35187864/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Eiwitinname voor behoud van spiermassa en spierfunctie bij gezonde volwassenen",
      en: "Protein intake for preserving muscle mass and function in healthy adults",
    },
    summary: {
      nl: "De relatie tussen eiwitinname en behoud van spiermassa en spierfunctie bij gezonde volwassenen, buiten de context van suppletie om.",
      en: "The relationship between protein intake and preservation of muscle mass and function in healthy adults, outside the context of supplementation.",
    },
    practice: {
      nl: "Relevanter dan het onderzoek naar eiwitsuppletie voor cliënten die geen supplementen gebruiken. Het gaat om de totale dagelijkse inname, niet om een shake.",
      en: "More relevant than the protein supplementation study for clients who don't use supplements. It's about total daily intake, not a shake.",
    },
  },
  {
    slug: "eiwitinname-en-timing",
    pillar: "voeding",
    rating: "B",
    authors: "Wirth J, Hillesheim E, Brennan L",
    year: 2020,
    journal: "Journal of Nutrition 150(6):1443-1460",
    doi: "10.1093/jn/nxaa049",
    pmid: "32232404",
    url: "https://pubmed.ncbi.nlm.nih.gov/32232404/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Rol van eiwitinname en de timing daarvan",
      en: "The role of protein intake and its timing",
    },
    summary: {
      nl: "Een analyse van zowel de hoeveelheid als het tijdstip van eiwitinname in relatie tot lichaamssamenstelling en spierfunctie.",
      en: "An analysis of both the amount and the timing of protein intake in relation to body composition and muscle function.",
    },
    practice: {
      nl: "Timing krijgt aandacht wanneer de totale inname op orde is, en niet eerder. De volgorde van belang is: totaal, dan spreiding, dan timing.",
      en: "Timing gets attention once total intake is on point, and not before. The order of importance is total, then spread, then timing.",
    },
  },
  {
    slug: "eiwitinterventies-krachttraining-ouderen",
    pillar: "voeding",
    rating: "A",
    authors:
      "Kirwan RP, Mazidi M, Rodríguez García C, Lane KE, Jafari A, Butler T, Pérez de Heredia F, Davies IG",
    year: 2022,
    journal: "American Journal of Clinical Nutrition 115(3):897-913",
    doi: "10.1093/ajcn/nqab355",
    pmid: "34673936",
    url: "https://pubmed.ncbi.nlm.nih.gov/34673936/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Eiwitinterventies versterken het effect van krachttraining bij ouderen",
      en: "Protein interventions strengthen the effect of strength training in older adults",
    },
    summary: {
      nl: "Bij ouderen versterkt extra eiwit het effect van krachttraining op spiermassa in de ledematen en op knijpkracht.",
      en: "In older adults, extra protein strengthens the effect of strength training on limb muscle mass and grip strength.",
    },
    practice: {
      nl: "Direct relevant voor de kern van onze doelgroep. Bij cliënten boven de zestig wordt eiwitinname standaard doorgenomen.",
      en: "Directly relevant to the core of REZA's target group. Protein intake is discussed as standard with clients over sixty.",
    },
  },
  {
    slug: "eiwitbron-en-kwaliteit-spieropbouw",
    pillar: "voeding",
    rating: "B",
    authors:
      "Morgan PT, Harris DO, Marshall RN, Quinlan JI, Edwards SJ, Allen SL, Breen L",
    year: 2021,
    journal: "Journal of Nutrition 151(7):1901-1920",
    doi: "10.1093/jn/nxab055",
    pmid: "33851213",
    url: "https://pubmed.ncbi.nlm.nih.gov/33851213/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Eiwitbron en eiwitkwaliteit voor spieropbouw bij jongeren en ouderen",
      en: "Protein source and quality for muscle building in younger and older adults",
    },
    summary: {
      nl: "Vergelijking van eiwitbronnen en hun kwaliteit in relatie tot spieropbouw, bij twee leeftijdsgroepen.",
      en: "A comparison of protein sources and their quality in relation to muscle building, across two age groups.",
    },
    practice: {
      nl: "Bruikbaar voor cliënten die weinig of geen dierlijke producten eten. De totale inname is belangrijker dan de bron, maar de bron doet wel iets.",
      en: "Useful for clients who eat little or no animal products. Total intake matters more than the source, but the source does play a role.",
    },
  },
  {
    slug: "dierlijk-versus-plantaardig-eiwit",
    pillar: "voeding",
    rating: "B",
    authors: "Lim MT, Pan BJ, Toh DWK, Sutanto CN, Kim JE",
    year: 2021,
    journal: "Nutrients 13(2):661",
    doi: "10.3390/nu13020661",
    pmid: "33670701",
    url: "https://pubmed.ncbi.nlm.nih.gov/33670701/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Dierlijk versus plantaardig eiwit voor vetvrije massa en spierkracht",
      en: "Animal versus plant protein for fat-free mass and muscle strength",
    },
    summary: {
      nl: "Een directe vergelijking tussen dierlijke en plantaardige eiwitbronnen.",
      en: "A direct comparison between animal and plant protein sources.",
    },
    practice: {
      nl: "Een plantaardig voedingspatroon is geen belemmering voor spieropbouw, mits de totale inname klopt.",
      en: "A plant-based diet is not an obstacle to muscle building, provided total intake is right.",
    },
  },
  {
    slug: "eiwitsuppletie-zelfstandig-wonende-ouderen",
    pillar: "voeding",
    rating: "B",
    authors:
      "ten Haaf DSM, Nuijten MAH, Maessen MFH, Horstman AMH, Eijsvogels TMH, Hopman MTE",
    year: 2018,
    journal: "American Journal of Clinical Nutrition 108(5):1043-1059",
    doi: "10.1093/ajcn/nqy192",
    pmid: "30475963",
    url: "https://pubmed.ncbi.nlm.nih.gov/30475963/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Eiwitsuppletie bij zelfstandig wonende ouderen zonder kwetsbaarheid",
      en: "Protein supplementation in healthy, non-frail older adults",
    },
    summary: {
      nl: "Bij ouderen die niet kwetsbaar zijn en al voldoende eiwit binnenkrijgen, laat extra suppletie op zichzelf beperkte effecten zien op vetvrije massa, kracht en fysiek functioneren.",
      en: "In older adults who are not frail and already get enough protein, extra supplementation on its own shows limited effects on fat-free mass, strength and physical function.",
    },
    practice: {
      nl: "Dit is een studie die het verkoopverhaal tegenspreekt en daarom juist opgenomen is. Eiwitpoeder is geen standaardadvies. Wie al genoeg binnenkrijgt, heeft er weinig aan.",
      en: "This study contradicts the common sales pitch and is included deliberately for that reason: protein powder is not a standard recommendation at REZA. Anyone already getting enough gains little from it.",
    },
  },
  {
    slug: "energietekort-vetvrije-massa-en-kracht",
    pillar: "voeding",
    rating: "A",
    authors: "Murphy C, Koehler K",
    year: 2022,
    journal:
      "Scandinavian Journal of Medicine & Science in Sports 32(1):125-137",
    doi: "10.1111/sms.14075",
    pmid: "34623696",
    url: "https://pubmed.ncbi.nlm.nih.gov/34623696/",
    studyType: {
      nl: "Meta-analyse met meta-regressie",
      en: "Meta-analysis with meta-regression",
    },
    topic: {
      nl: "Energietekort remt de toename van vetvrije massa, maar niet van kracht",
      en: "Energy deficit slows fat-free mass gain, but not strength",
    },
    summary: {
      nl: "Trainen in een energietekort beperkt de opbouw van vetvrije massa, terwijl krachttoename beter overeind blijft.",
      en: "Training in an energy deficit limits the build-up of fat-free mass, while strength gains hold up better.",
    },
    practice: {
      nl: "De belangrijkste onderbouwing achter de manier waarop we een afvalfase inrichten. Het tekort wordt bewust beperkt gehouden en krachttraining blijft doorlopen.",
      en: "The main evidence behind how REZA structures a fat-loss phase. The deficit is kept deliberately moderate and strength training continues.",
    },
  },
  {
    slug: "krachttraining-spierverlies-caloriebeperking-ouderen",
    pillar: "voeding",
    rating: "B",
    authors: "Sardeli AV, Komatsu TR, Mori MA, Gaspari AF, Chacon-Mikahil MPT",
    year: 2018,
    journal: "Nutrients 10(4):423",
    doi: "10.3390/nu10040423",
    pmid: "29596307",
    url: "https://pubmed.ncbi.nlm.nih.gov/29596307/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Krachttraining voorkomt spierverlies tijdens caloriebeperking bij ouderen met obesitas",
      en: "Strength training prevents muscle loss during calorie restriction in older adults with obesity",
    },
    summary: {
      nl: "Krachttraining tijdens een caloriebeperking beperkt het verlies aan spiermassa in deze groep.",
      en: "Strength training during calorie restriction limits the loss of muscle mass in this group.",
    },
    practice: {
      nl: "De reden dat afvallen bij ons nooit los van krachttraining wordt aangepakt.",
      en: "The reason weight loss at REZA is never addressed separately from strength training.",
    },
  },
  {
    slug: "voeding-en-beweging-rond-pensioenleeftijd",
    pillar: "voeding",
    rating: "B",
    authors:
      "Eglseer D, Traxler M, Embacher S, Reiter L, Schoufour JD, Weijs PJM, Voortman T, Boirie Y, Cruz-Jentoft A, Bauer S; SO-NUTS consortium",
    year: 2023,
    journal: "Advances in Nutrition 14(3):516-538",
    doi: "10.1016/j.advnut.2023.04.001",
    pmid: "37028708",
    url: "https://pubmed.ncbi.nlm.nih.gov/37028708/",
    studyType: {
      nl: "Systematische review met netwerk-meta-analyse van RCT's",
      en: "Systematic review with network meta-analysis of RCTs",
    },
    topic: {
      nl: "Voeding en beweging voor lichaamssamenstelling rond de pensioenleeftijd",
      en: "Nutrition and exercise for body composition around retirement age",
    },
    summary: {
      nl: "Een vergelijking van voedings- en beweeginterventies voor mensen met overgewicht rond de pensioenleeftijd, met combinaties die beter uitpakken dan losse interventies.",
      en: "A comparison of nutrition and exercise interventions for people with overweight around retirement age, with combinations outperforming single interventions.",
    },
    practice: {
      nl: "Onderbouwt de gecombineerde aanpak precies voor de leeftijdsgroep die het grootste deel van onze cliënten vormt.",
      en: "Supports the combined approach precisely for the age group that makes up most of REZA's clients.",
    },
  },
  {
    slug: "wei-eiwit-met-of-zonder-krachttraining-sarcopenie",
    pillar: "voeding",
    rating: "B",
    authors: "Li ML, Zhang F, Luo HY, Quan ZW, Wang YF, Huang LT, Wang JH",
    year: 2024,
    journal: "Journal of Nutrition, Health and Aging 28(4):100184",
    doi: "10.1016/j.jnha.2024.100184",
    pmid: "38350303",
    url: "https://pubmed.ncbi.nlm.nih.gov/38350303/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Wei-eiwit met of zonder krachttraining bij sarcopenie",
      en: "Whey protein with or without strength training in sarcopenia",
    },
    summary: {
      nl: "Het effect van wei-eiwit op sarcopenie bij ouderen, met en zonder gelijktijdige krachttraining.",
      en: "The effect of whey protein on sarcopenia in older adults, with and without concurrent strength training.",
    },
    practice: {
      nl: "Bevestigt dat suppletie zonder training aanmerkelijk minder oplevert dan de combinatie.",
      en: "Confirms that supplementation without training delivers considerably less than the combination.",
    },
  },
  {
    slug: "creatine-in-combinatie-met-krachttraining",
    pillar: "voeding",
    rating: "B",
    authors:
      "Burke R, Piñero A, Coleman M, Mohan A, Sapuppo M, Augustin F, Aragon AA, Candow DG, Forbes SC, Swinton P, Schoenfeld BJ",
    year: 2023,
    journal: "Nutrients 15(9):2116",
    doi: "10.3390/nu15092116",
    pmid: "37432300",
    url: "https://pubmed.ncbi.nlm.nih.gov/37432300/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Creatine in combinatie met krachttraining, per spiergroep gemeten",
      en: "Creatine combined with strength training, measured per muscle group",
    },
    summary: {
      nl: "Het effect van creatinesuppletie op spiergroei, uitgesplitst naar lichaamsregio.",
      en: "The effect of creatine supplementation on muscle growth, broken down by body region.",
    },
    practice: {
      nl: "Creatine is een van de weinige supplementen die we bespreken, en alleen als de basis op orde is.",
      en: "Creatine is one of the few supplements REZA discusses, and only once the basics are in place.",
    },
  },
  {
    slug: "creatine-lichaamssamenstelling-krachttraining",
    pillar: "voeding",
    rating: "B",
    authors:
      "Desai I, Wewege MA, Jones MD, Clifford BK, Pandit A, Kaakoush NO, Simar D, Hagstrom AD",
    year: 2024,
    journal: "Journal of Strength and Conditioning Research 38(10):1813-1821",
    doi: "10.1519/JSC.0000000000004862",
    pmid: "39074168",
    url: "https://pubmed.ncbi.nlm.nih.gov/39074168/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Creatine en veranderingen in lichaamssamenstelling bij krachttraining",
      en: "Creatine and changes in body composition with strength training",
    },
    summary: {
      nl: "Een tweede, onafhankelijke analyse van creatine in combinatie met krachttraining.",
      en: "A second, independent analysis of creatine combined with strength training.",
    },
    practice: {
      nl: "Twee analyses die dezelfde kant op wijzen. Dat maakt dit advies steviger dan dat van de meeste supplementen.",
      en: "Two analyses pointing the same direction, which makes this advice sturdier than that for most supplements.",
    },
  },
  {
    slug: "soja-eiwit-versus-dierlijk-eiwit",
    pillar: "voeding",
    rating: "C",
    authors: "Messina M, Lynch H, Dickinson JM, Reed KE",
    year: 2018,
    journal:
      "International Journal of Sport Nutrition and Exercise Metabolism 28(6):674-685",
    doi: "10.1123/ijsnem.2018-0071",
    pmid: "29722584",
    url: "https://pubmed.ncbi.nlm.nih.gov/29722584/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Soja-eiwit versus dierlijk eiwit",
      en: "Soy protein versus animal protein",
    },
    summary: {
      nl: "Geen verschil tussen soja-eiwit en dierlijk eiwit voor spiermassa en kracht bij krachttraining.",
      en: "No difference between soy protein and animal protein for muscle mass and strength with strength training.",
    },
    conflictOfInterest: {
      nl: "De eerste auteur heeft bekende banden met de soja-industrie. Dat maakt de conclusie niet automatisch onjuist, maar wel iets om bij te vermelden.",
      en: "The first author has known ties to the soy industry. That doesn't automatically make the conclusion wrong, but it is worth noting.",
    },
    practice: {
      nl: "Opgenomen mét die kanttekening, als voorbeeld van hoe we met belangen omgaan. De conclusie sluit aan bij de studie over dierlijk versus plantaardig eiwit, die geen vergelijkbaar belang heeft.",
      en: "Included with that caveat, as an example of how REZA handles conflicts of interest. The conclusion aligns with the animal-versus-plant-protein study, which carries no comparable interest.",
    },
  },
  {
    slug: "zuivelinname-tijdens-caloriebeperking",
    pillar: "voeding",
    rating: "C",
    authors:
      "Stonehouse W, Wycherley T, Luscombe-Marsh N, Taylor P, Brinkworth G, Riley M",
    year: 2016,
    journal: "Nutrients 8(7):394",
    doi: "10.3390/nu8070394",
    pmid: "27376321",
    url: "https://pubmed.ncbi.nlm.nih.gov/27376321/",
    studyType: { nl: "Meta-analyse van RCT's", en: "Meta-analysis of RCTs" },
    topic: {
      nl: "Zuivelinname tijdens caloriebeperking",
      en: "Dairy intake during calorie restriction",
    },
    summary: {
      nl: "Het effect van zuivelinname op gewicht en lichaamssamenstelling tijdens een periode van caloriebeperking.",
      en: "The effect of dairy intake on weight and body composition during a period of calorie restriction.",
    },
    conflictOfInterest: {
      nl: "Onderzoek uitgevoerd met betrokkenheid van de zuivelsector. ⚠ financiering nog te controleren in de volledige tekst voordat dit als definitief geldt.",
      en: "Research conducted with involvement from the dairy sector. ⚠ funding still to be checked in the full text before this is treated as final.",
    },
    practice: {
      nl: "Opgenomen als tweede voorbeeld van kritische omgang met bronnen. Niet gebruikt als basis voor advies.",
      en: "Included as a second example of critical handling of sources. Not used as a basis for advice.",
    },
  },
  {
    slug: "rundvleeseiwit-lichaamssamenstelling-prestatie",
    pillar: "voeding",
    rating: "C",
    authors: "Valenzuela PL, Mata F, Morales JS, Castillo-García A, Lucia A",
    year: 2019,
    journal: "Nutrients 11(6):1429",
    doi: "10.3390/nu11061429",
    pmid: "31242624",
    url: "https://pubmed.ncbi.nlm.nih.gov/31242624/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Rundvleeseiwit voor lichaamssamenstelling en prestatie",
      en: "Beef protein for body composition and performance",
    },
    summary: {
      nl: "Het effect van rundvleeseiwit als supplement op lichaamssamenstelling en prestatie.",
      en: "The effect of beef protein as a supplement on body composition and performance.",
    },
    practice: {
      nl: "Ondersteunt de lijn dat de eiwitbron minder uitmaakt dan de totale hoeveelheid.",
      en: "Supports the line that protein source matters less than total amount.",
    },
  },
  {
    slug: "wei-eiwit-bij-ouderen-die-krachttraining-doen",
    pillar: "voeding",
    rating: "C",
    authors:
      "Colonetti T, Grande AJ, Milton K, Foster C, Alexandre MC, Uggioni ML, Rosa MI",
    year: 2017,
    journal:
      "International Journal of Food Sciences and Nutrition 68(3):257-264",
    doi: "10.1080/09637486.2016.1232702",
    pmid: "27653283",
    url: "https://pubmed.ncbi.nlm.nih.gov/27653283/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Wei-eiwit bij ouderen die krachttraining doen",
      en: "Whey protein in older adults doing strength training",
    },
    summary: {
      nl: "Oudere analyse van wei-eiwit bij ouderen in combinatie met krachttraining.",
      en: "An older analysis of whey protein in older adults combined with strength training.",
    },
    practice: {
      nl: "Inmiddels ingehaald door recentere studies over eiwitinterventies en wei-eiwit bij sarcopenie. Opgenomen om de ontwikkeling van het bewijs te laten zien.",
      en: "Since superseded by the more recent studies on protein interventions and whey protein in sarcopenia. Included to show how the evidence has developed.",
    },
  },

  // ---- Pijler 3 — Gedrag en gewoontes (3) ----
  {
    slug: "gewoontevorming-en-beweeggedrag",
    pillar: "mentaal",
    rating: "B",
    authors: "Ma H, Wang A, Pei R, Piao M",
    year: 2023,
    journal:
      "International Journal of Behavioral Nutrition and Physical Activity 20(1):109",
    doi: "10.1186/s12966-023-01493-3",
    pmid: "37700303",
    url: "https://pubmed.ncbi.nlm.nih.gov/37700303/",
    studyType: {
      nl: "Meta-analyse met meta-regressie",
      en: "Meta-analysis with meta-regression",
    },
    topic: {
      nl: "Effect van interventies gericht op gewoontevorming op beweeggedrag",
      en: "Habit-formation interventions and movement behaviour",
    },
    summary: {
      nl: "Interventies die zich richten op gewoontevorming versterken de mate waarin bewegen een automatisme wordt.",
      en: "Interventions focused on habit formation strengthen the degree to which exercise becomes automatic.",
    },
    practice: {
      nl: "De directe onderbouwing onder onze aanpak van consistentie. We werken aan vaste momenten en koppelingen aan bestaande routines, niet aan motivatie.",
      en: "The evidence behind REZA's approach to consistency: working with fixed moments and links to existing routines, not motivation.",
    },
  },
  {
    slug: "gedragsveranderingstechnieken-meer-bewegen",
    pillar: "mentaal",
    rating: "C",
    authors:
      "Whatnall MC, Sharkey T, Hutchesson MJ, Haslam RL, Bezzina A, Collins CE, Ashton LM",
    year: 2021,
    journal: "Journal of Sports Sciences 39(15):1754-1771",
    doi: "10.1080/02640414.2021.1898107",
    pmid: "33685357",
    url: "https://pubmed.ncbi.nlm.nih.gov/33685357/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Gedragsveranderingstechnieken voor meer bewegen",
      en: "Behaviour-change techniques for increasing physical activity",
    },
    summary: {
      nl: "Welke gedragstechnieken samenhangen met meer beweging. Uitgevoerd bij jongvolwassenen.",
      en: "Which behaviour-change techniques are associated with more physical activity. Conducted in young adults.",
    },
    limitation: {
      nl: "De onderzochte groep is aanzienlijk jonger dan de REZA-doelgroep. Vertaling naar veertigers en ouder is niet vanzelfsprekend.",
      en: "The population studied is considerably younger than REZA's target group. Translating the findings to people in their forties and older isn't straightforward.",
    },
    practice: {
      nl: "Relevant voor coachingsgesprekken over gedragsverandering, maar de onderzochte groep is jonger dan onze cliënten. We vertalen dit voorzichtig, niet één-op-één.",
      en: "Useful for coaching conversations about behaviour change, but the population studied is younger than REZA's clients. We translate this cautiously, not directly.",
    },
  },
  {
    slug: "gedragsveranderingstechnieken-voedingsinname",
    pillar: "mentaal",
    rating: "C",
    authors:
      "Ashton LM, Sharkey T, Whatnall MC, Williams RL, Bezzina A, Aguiar EJ, Collins CE, Hutchesson MJ",
    year: 2019,
    journal: "Nutrients 11(4):825",
    doi: "10.3390/nu11040825",
    pmid: "30979065",
    url: "https://pubmed.ncbi.nlm.nih.gov/30979065/",
    studyType: {
      nl: "Systematische review met meta-analyse van RCT's",
      en: "Systematic review with meta-analysis of RCTs",
    },
    topic: {
      nl: "Gedragsveranderingstechnieken voor betere voedingsinname",
      en: "Behaviour-change techniques for better nutrition intake",
    },
    summary: {
      nl: "Welke gedragsveranderingstechnieken samenhangen met een gezonder voedingspatroon. De tegenhanger van het onderzoek naar technieken voor meer bewegen.",
      en: "Which behaviour-change techniques are associated with healthier eating. The counterpart to the study on techniques for more physical activity.",
    },
    limitation: {
      nl: "De onderzochte groep is aanzienlijk jonger dan de REZA-doelgroep. Vertaling naar veertigers en ouder is niet vanzelfsprekend.",
      en: "The population studied is considerably younger than REZA's target group. Translating the findings to people in their forties and older isn't straightforward.",
    },
    practice: {
      nl: "Dezelfde voorzichtigheid als bij het onderzoek naar meer bewegen: bruikbare aanknopingspunten voor voedingsgedrag, maar niet zomaar te vertalen naar onze doorgaans oudere cliënten.",
      en: "Same caveat as the companion study: useful cues for nutrition behaviour change, but not directly transferable to REZA's typically older clients.",
    },
  },

  // ---- Pijler 4 — Prestatie (7) ----
  {
    slug: "trainingsvolume-fysiek-functioneren-ouderen",
    pillar: "prestatie",
    rating: "A",
    authors:
      "Radaelli R, Rech A, Molinari T, Markarian AM, Petropoulou M, Granacher U, Hortobágyi T, Lopez P",
    year: 2025,
    journal: "Sports Medicine 55(1):167-192",
    doi: "10.1007/s40279-024-02123-z",
    pmid: "39405023",
    url: "https://pubmed.ncbi.nlm.nih.gov/39405023/",
    studyType: {
      nl: "Systematische review met netwerk-meta-analyse van 151 gerandomiseerde studies",
      en: "Systematic review with network meta-analysis of 151 randomised trials",
    },
    topic: {
      nl: "Trainingsvolume, fysiek functioneren en spiermassa bij ouderen",
      en: "Training volume, physical function and muscle mass in older adults",
    },
    summary: {
      nl: "Hoe verschillende hoeveelheden krachttraining samenhangen met fysiek functioneren, vetvrije massa, spiergroei en kracht bij ouderen.",
      en: "How different amounts of strength training relate to physical function, fat-free mass, muscle growth and strength in older adults.",
    },
    practice: {
      nl: "Het meest omvangrijke document in de bibliotheek voor onze belangrijkste leeftijdsgroep. Bepalend voor hoeveel volume we bij oudere cliënten inplannen.",
      en: "The most extensive document in the library for REZA's most important age group. Determines how much volume is planned for older clients.",
    },
  },
  {
    slug: "spiergroei-benen-ouderen-krachttraining",
    pillar: "prestatie",
    rating: "B",
    authors: "de Santana DA, Scolfaro PG, Marzetti E, Cavaglieri CR",
    year: 2024,
    journal: "Experimental Gerontology 198:112639",
    doi: "10.1016/j.exger.2024.112639",
    pmid: "39579806",
    url: "https://pubmed.ncbi.nlm.nih.gov/39579806/",
    studyType: {
      nl: "Systematische review, meta-analyse en meta-regressie van RCT's",
      en: "Systematic review, meta-analysis and meta-regression of RCTs",
    },
    topic: {
      nl: "Spiergroei in de benen bij ouderen na krachttraining",
      en: "Leg muscle growth in older adults after strength training",
    },
    summary: {
      nl: "In hoeverre de beenspieren van ouderen reageren op krachttraining en welke factoren dat beïnvloeden.",
      en: "The extent to which older adults' leg muscles respond to strength training, and which factors influence that.",
    },
    practice: {
      nl: "Onderbouwt dat leeftijd geen reden is om de belasting laag te houden. Beenkracht blijft trainbaar.",
      en: "Supports the point that age is not a reason to keep load low. Leg strength remains trainable.",
    },
  },
  {
    slug: "hoger-trainingsvolume-postmenopauzale-vrouwen",
    pillar: "prestatie",
    rating: "B",
    authors:
      "Nunes PRP, Kassiano W, Castro-e-Souza P, Camilo BF, Cristina-Souza G, Vieira-Souza LM, Cyrino ES, Carneiro MADS",
    year: 2024,
    journal: "Archives of Gerontology and Geriatrics 124:105474",
    doi: "10.1016/j.archger.2024.105474",
    pmid: "38744142",
    url: "https://pubmed.ncbi.nlm.nih.gov/38744142/",
    studyType: {
      nl: "Secundaire analyse van een systematische review met meta-analyse",
      en: "Secondary analysis of a systematic review with meta-analysis",
    },
    topic: {
      nl: "Hoger trainingsvolume bij postmenopauzale en oudere vrouwen",
      en: "Higher training volume in postmenopausal and older women",
    },
    summary: {
      nl: "Meer trainingsvolume hangt in deze groep samen met meer spiergroei over het hele lichaam.",
      en: "More training volume is associated with more whole-body muscle growth in this group.",
    },
    practice: {
      nl: "Relevant bij vrouwen rond en na de overgang, een groep die vaak te voorzichtig wordt getraind.",
      en: "Relevant for women around and after menopause, a group that is often trained too cautiously.",
    },
  },
  {
    slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen",
    pillar: "prestatie",
    rating: "B",
    authors: "Momma H, Kawakami R, Honda T, Sawada SS",
    year: 2022,
    journal: "British Journal of Sports Medicine 56(13):755-763",
    doi: "10.1136/bjsports-2021-105061",
    pmid: "35228201",
    url: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    studyType: {
      nl: "Systematische review met meta-analyse van cohortonderzoek",
      en: "Systematic review with meta-analysis of cohort studies",
    },
    topic: {
      nl: "Spierversterkende activiteit en risico op ernstige aandoeningen",
      en: "Muscle-strengthening activity and risk of serious conditions",
    },
    summary: {
      nl: "Spierversterkende activiteit hangt samen met een lager risico op en lagere sterfte door verschillende ernstige aandoeningen.",
      en: "Muscle-strengthening activity is associated with a lower risk of, and lower mortality from, various serious conditions.",
    },
    limitation: {
      nl: "Dit is observationeel onderzoek. Het toont samenhang, geen oorzakelijk verband. Mensen die krachttraining doen verschillen mogelijk op meer punten van mensen die dat niet doen.",
      en: "This is observational research. It shows association, not causation. People who do strength training may differ in other ways from those who don't.",
    },
    practice: {
      nl: "We gebruiken dit als argument om krachttraining serieus te nemen, en we noemen de beperking erbij. Elke belofte over ziektepreventie richting een individuele cliënt gaat verder dan dit onderzoek toelaat.",
      en: "REZA uses this as an argument to take strength training seriously, always with the limitation attached. A promise of disease prevention to an individual client would go further than this research allows.",
    },
  },
  {
    slug: "spierversterkende-activiteit-en-kanker",
    pillar: "prestatie",
    rating: "C",
    authors:
      "Nascimento W, Ferrari G, Martins CB, Rey-López JP, Izquierdo M, Lee DH, Giovannucci EL, Rezende LFM",
    year: 2021,
    journal:
      "International Journal of Behavioral Nutrition and Physical Activity 18(1):69",
    doi: "10.1186/s12966-021-01142-7",
    pmid: "34051796",
    url: "https://pubmed.ncbi.nlm.nih.gov/34051796/",
    studyType: {
      nl: "Systematische review met meta-analyse van observationeel onderzoek",
      en: "Systematic review with meta-analysis of observational research",
    },
    topic: {
      nl: "Spierversterkende activiteit en kanker",
      en: "Muscle-strengthening activity and cancer",
    },
    summary: {
      nl: "Samenhang tussen spierversterkende activiteit en het optreden van en de sterfte aan kanker.",
      en: "Association between muscle-strengthening activity and the occurrence of, and mortality from, cancer.",
    },
    limitation: {
      nl: "Observationeel. Wordt door REZA nooit gebruikt in communicatie richting individuele cliënten, omdat de stap van bevolkingsverband naar persoonlijk risico niet te maken is.",
      en: "Observational. Never used by REZA in communication toward individual clients, because the step from population association to personal risk can't be made.",
    },
    practice: {
      nl: "Wordt door REZA niet gebruikt in gesprekken met individuele cliënten. Observationeel bewijs op bevolkingsniveau vertaalt zich niet naar een persoonlijk risicoadvies.",
      en: "Not used by REZA in individual client conversations. Population-level observational evidence doesn't translate into personal risk advice.",
    },
  },
  {
    slug: "knijpkracht-en-sterfte-bij-ouderen",
    pillar: "prestatie",
    rating: "C",
    authors: "Lee J",
    year: 2020,
    journal: "Journal of Aging and Physical Activity 28(2):320-331",
    doi: "10.1123/japa.2018-0348",
    pmid: "31810062",
    url: "https://pubmed.ncbi.nlm.nih.gov/31810062/",
    studyType: {
      nl: "Meta-analyse van observationeel onderzoek",
      en: "Meta-analysis of observational research",
    },
    topic: {
      nl: "Knijpkracht en ziektespecifieke sterfte bij ouderen",
      en: "Grip strength and disease-specific mortality in older adults",
    },
    summary: {
      nl: "Knijpkracht hangt samen met sterfte door verschillende aandoeningen bij ouderen.",
      en: "Grip strength is associated with mortality from various conditions in older adults.",
    },
    limitation: {
      nl: "Observationeel onderzoek.",
      en: "Observational research.",
    },
    practice: {
      nl: "Knijpkracht is een eenvoudige, betekenisvolle meting die we opnemen in de uitgangswaarden. Als graadmeter, niet als voorspelling.",
      en: "Grip strength is a simple, meaningful measure that REZA includes in the baseline figures, as an indicator, not a prediction.",
    },
  },
  {
    slug: "gecombineerde-training-diabetes-type-2",
    pillar: "prestatie",
    rating: "C",
    authors:
      "Al-Mhanna SB, Batrakoulis A, Wan Ghazali WS, Mohamed M, Aldayel A, Alhussain MH, Afolabi HA, Wada Y, Gülü M, Elkholi S, Abubakar BD, Rojas-Valverde D",
    year: 2024,
    journal: "PeerJ 12:e17525",
    doi: "10.7717/peerj.17525",
    pmid: "38887616",
    url: "https://pubmed.ncbi.nlm.nih.gov/38887616/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Gecombineerde duur- en krachttraining bij diabetes type 2 met overgewicht",
      en: "Combined endurance and strength training in type 2 diabetes with overweight",
    },
    summary: {
      nl: "Effecten van gecombineerde training op bloedsuikerregulatie, bloeddruk, ontstekingsmarkers, conditie en kwaliteit van leven in deze patiëntengroep.",
      en: "Effects of combined training on blood-sugar regulation, blood pressure, inflammation markers, fitness and quality of life in this patient group.",
    },
    practice: {
      nl: "Opgenomen omdat een deel van onze doelgroep hiermee te maken heeft. REZA behandelt geen aandoeningen en stemt in deze gevallen af met de behandelend arts.",
      en: "Included because part of REZA's client base deals with this. REZA does not treat conditions and coordinates with the treating physician in these cases.",
    },
  },

  // ---- Pijler 5 — Herstel (6) ----
  {
    slug: "acuut-slaaptekort-fysieke-prestaties",
    pillar: "herstel",
    rating: "A",
    authors:
      "Craven J, McCartney D, Desbrow B, Sabapathy S, Bellinger P, Roberts L, Irwin C",
    year: 2022,
    journal: "Sports Medicine 52(11):2669-2690",
    doi: "10.1007/s40279-022-01706-y",
    pmid: "35708888",
    url: "https://pubmed.ncbi.nlm.nih.gov/35708888/",
    studyType: {
      nl: "Systematische en meta-analytische review",
      en: "Systematic and meta-analytic review",
    },
    topic: {
      nl: "Effect van acuut slaaptekort op fysieke prestaties",
      en: "Acute sleep deprivation and physical performance",
    },
    summary: {
      nl: "Een nacht of periode met te weinig slaap gaat samen met een meetbare afname in fysieke prestaties.",
      en: "A night or period of insufficient sleep is associated with a measurable drop in physical performance.",
    },
    practice: {
      nl: "De reden dat slaap bij de intake wordt uitgevraagd en niet als bijzaak wordt behandeld. Bij structureel slechte slaap wordt de trainingsbelasting aangepast in plaats van opgevoerd.",
      en: "The reason sleep is asked about at intake and not treated as an afterthought. With structurally poor sleep, training load is adjusted rather than increased.",
    },
  },
  {
    slug: "training-wedstrijden-slaap-topsporters",
    pillar: "herstel",
    rating: "B",
    authors: "Roberts SSH, Teo WP, Warmington SA",
    year: 2019,
    journal: "British Journal of Sports Medicine 53(8):513-522",
    doi: "10.1136/bjsports-2018-099322",
    pmid: "30217831",
    url: "https://pubmed.ncbi.nlm.nih.gov/30217831/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Effect van training en wedstrijden op de slaap van topsporters",
      en: "Effect of training and competition on the sleep of elite athletes",
    },
    summary: {
      nl: "Intensieve trainingsperioden hangen samen met verslechterde slaap.",
      en: "Intensive training periods are associated with worse sleep.",
    },
    limitation: {
      nl: "Uitgevoerd bij topsporters. De richting is bruikbaar, de omvang van het effect niet zomaar over te zetten naar recreatieve sporters.",
      en: "Conducted in elite athletes. The direction is usable, the size of the effect doesn't transfer directly to recreational athletes.",
    },
    practice: {
      nl: "Slechter slapen tijdens een zware periode is een signaal om de belasting te herzien, niet iets om doorheen te trainen.",
      en: "Sleeping worse during a heavy period is a signal to review the load, not something to train through.",
    },
  },
  {
    slug: "middagdutje-en-fysieke-prestaties",
    pillar: "herstel",
    rating: "B",
    authors:
      "Boukhris O, Trabelsi K, Suppiah H, Ammar A, Clark CCT, Jahrami H, Chtourou H, Driller M",
    year: 2024,
    journal: "Sports Medicine 54(2):323-345",
    doi: "10.1007/s40279-023-01920-2",
    pmid: "37700141",
    url: "https://pubmed.ncbi.nlm.nih.gov/37700141/",
    studyType: {
      nl: "Systematische review, meta-analyse en meta-regressie",
      en: "Systematic review, meta-analysis and meta-regression",
    },
    topic: {
      nl: "Effect van een middagdutje op fysieke prestaties",
      en: "Napping and physical performance",
    },
    summary: {
      nl: "Een dutje overdag na een normale nacht hangt samen met betere fysieke prestaties, waarbij duur en timing uitmaken.",
      en: "A daytime nap after a normal night's sleep is associated with better physical performance, with duration and timing mattering.",
    },
    practice: {
      nl: "Een concrete, praktische maatregel voor cliënten die 's avonds trainen na een lange werkdag.",
      en: "A concrete, practical measure for clients who train in the evening after a long workday.",
    },
  },
  {
    slug: "overbelasting-duurtraining-slaap",
    pillar: "herstel",
    rating: "C",
    authors: "Murphy C, Svansdottir SA, Dupuy O, Louis J",
    year: 2024,
    journal: "PLoS One 19(5):e0303748",
    doi: "10.1371/journal.pone.0303748",
    pmid: "38809828",
    url: "https://pubmed.ncbi.nlm.nih.gov/38809828/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Overbelasting bij duurtraining en de gevolgen voor slaap",
      en: "Endurance-training overload and its effects on sleep",
    },
    summary: {
      nl: "De relatie tussen een periode van bewuste overbelasting in duurtraining en de kwaliteit van slaap.",
      en: "The relationship between a period of deliberate overload in endurance training and sleep quality.",
    },
    limitation: {
      nl: "Gericht op duursport. Beperkt vertaalbaar naar krachttraining.",
      en: "Focused on endurance sport. Limited transferability to strength training.",
    },
    practice: {
      nl: "Ondersteunt het idee dat slaap een bruikbaar signaal is voor te hoge belasting. Niet gebruikt als hard criterium.",
      en: "Supports the idea that sleep is a usable signal for excessive load. Not used as a hard criterion.",
    },
  },
  {
    slug: "dagritme-kracht-en-duurprestaties",
    pillar: "herstel",
    rating: "B",
    authors:
      "Knaier R, Qian J, Roth R, Infanger D, Notter T, Wang W, Cajochen C, Scheer FAJL",
    year: 2022,
    journal: "Medicine & Science in Sports & Exercise 54(1):169-180",
    doi: "10.1249/MSS.0000000000002773",
    pmid: "34431827",
    url: "https://pubmed.ncbi.nlm.nih.gov/34431827/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Dagritme en maximale kracht- en duurprestaties",
      en: "Circadian rhythm and maximal strength and endurance performance",
    },
    summary: {
      nl: "Prestaties variëren over de dag, met verschillen tussen kracht en uithoudingsvermogen.",
      en: "Performance varies across the day, with differences between strength and endurance.",
    },
    practice: {
      nl: "Relevant bij het beoordelen van voortgang. Een ochtendtraining vergelijken met een avondtraining vertekent het beeld, dus meetmomenten worden zoveel mogelijk op hetzelfde tijdstip gepland.",
      en: "Relevant when assessing progress. Comparing a morning session with an evening session skews the picture, so measurement moments are scheduled at the same time of day where possible.",
    },
  },
  {
    slug: "herstelstrategieen-na-wedstrijden-voetballers",
    pillar: "herstel",
    rating: "D",
    authors:
      "Altarriba-Bartes A, Peña J, Vicens-Bordas J, Milà-Villaroel R, Calleja-González J",
    year: 2020,
    journal: "PLoS One 15(10):e0240135",
    doi: "10.1371/journal.pone.0240135",
    pmid: "33007044",
    url: "https://pubmed.ncbi.nlm.nih.gov/33007044/",
    studyType: {
      nl: "Systematische review met meta-analyse",
      en: "Systematic review with meta-analysis",
    },
    topic: {
      nl: "Herstelstrategieën na wedstrijden bij professionele voetballers",
      en: "Recovery strategies after matches in professional footballers",
    },
    summary: {
      nl: "Effecten van herstelstrategieën na wedstrijden bij professionele mannelijke voetballers.",
      en: "Effects of post-match recovery strategies in professional male footballers.",
    },
    limitation: {
      nl: "De deelnemers zijn professionele voetballers en de context is competitieherstel. Dat is geen bruikbare basis voor iemand van vijftig die twee keer per week traint.",
      en: "The participants are professional footballers and the context is competition recovery. That's not a usable basis for someone in their fifties training twice a week.",
    },
    practice: {
      nl: "Bewust opgenomen als voorbeeld van onderzoek dat we niet gebruiken. Veel populaire herstelmiddelen worden verkocht op basis van dit type onderzoek, zonder dat iemand vermeldt op wie het is uitgevoerd.",
      en: "Deliberately included as an example of research REZA does not use. Many popular recovery products are sold on the back of this type of research, without anyone mentioning who it was tested on.",
    },
  },
];

/**
 * Volledige bibliotheek: eerste 60 (content-pack audit 12-08-2026) +
 * uitbreiding met 100 publicaties (Science-Based Evidence Library,
 * 13-08-2026) + 12 werkelijk nieuwe studies uit REZA Health PR #2
 * (statisch stretchen, cafeïne, bèta-alanine, depressieve klachten,
 * cognitie >50, voeding opbouwfase, sportvoeding, warming-up,
 * stretchen/blessurepreventie, botdichtheid postmenopauzaal, krachttraining
 * ouderen, gestructureerde training bij type 2 diabetes) =
 * 152 + 12 = 164 studies, plus de actualiteitenronde van 14-09-2026
 * (creatine bij 60-plussers, repetitietempo, eiwitinname en knijpkracht
 * na de overgang) = 167 studies. Zie studies100.ts, studies-reza-pr2.ts
 * en studies-actualiteit.ts voor de herkomst van de uitbreidingen.
 */
/*
 * De leeslaag (plainTitle/verdict/forWhom/scale/caveat) wordt per pijler
 * in src/data/leeslaag/ bijgehouden en hier over de bibliografische data
 * heen gelegd. Zo blijft de brondata onaangeroerd en schrijven meerdere
 * agenten nooit in hetzelfde bestand. Zie docs/opdracht-evidence-leeslaag.md.
 */
export const studies: Study[] = [
  ...studies60,
  ...studies100,
  ...studiesRezaPr2,
  ...studiesActualiteit,
].map(metLeeslaag);

/** Datum van de laatste inhoudelijke wijziging aan de evidence library. */
export const LIBRARY_LAST_UPDATED = "2026-12-19T00:00:00.000Z";

/** Gezaghebbende publicatieversie van de Evidence Library (gesynchroniseerd met App en API). */
export const EVIDENCE_PUBLICATION_VERSION = "2026.12.19";

/**
 * Datum van de laatste actualiteitenronde, als kale datum (YYYY-MM-DD).
 * Afgeleid van LIBRARY_LAST_UPDATED, zodat er maar één waarheid is.
 */
export const LAATSTE_RONDE = LIBRARY_LAST_UPDATED.slice(0, 10);

/**
 * Is deze studie in de laatste ronde toegevoegd of herzien?
 *
 * Bewust niet "de afgelopen zeven dagen": de pagina's zijn statisch en
 * worden bij de build vastgelegd, dus een tijdvenster zou na een paar
 * weken zonder deploy nog steeds "nieuw" roepen. Door te vergelijken met
 * de ronde zelf verspringt het label automatisch zodra de volgende ronde
 * live gaat, en staat er nooit iets op de site wat niet klopt.
 */
export function isNieuwInLaatsteRonde(study: Study): boolean {
  return study.lastUpdated === LAATSTE_RONDE;
}


/** Summary interface used by list views — only the fields that ResearchCard needs. */
export interface StudySummary {
  slug: string;
  topic: string;
  summary: string;
  /** Werktitel uit de leeslaag; `null` zolang de officiële titel de terugval is. */
  plainTitle: string | null;
  /** Leesbare uitkomst uit de leeslaag; `null` zolang `summary` de terugval is. */
  verdict: string | null;
  practice: string | null;
  firstAuthor: string;
  hasMultipleAuthors: boolean;
  journal: string;
  year: number;
  rating: Rating;
  pillar: Pillar;
  /** Toegevoegd of herzien in de laatste actualiteitenronde. */
  isNieuw: boolean;
}

/**
 * Converts a Study to a locale-specific StudySummary.
 * Only includes the fields that ResearchCard and list views need.
 */
export function toStudySummary(study: Study, locale: Locale): StudySummary {
  const topicText = locale === "en" ? study.topic.en : study.topic.nl;
  const summaryText = locale === "en" ? study.summary.en : study.summary.nl;
  const plainTitleText = study.plainTitle
    ? (locale === "en" ? study.plainTitle.en : study.plainTitle.nl).trim() ||
      null
    : null;
  const verdictText = study.verdict
    ? (locale === "en" ? study.verdict.en : study.verdict.nl).trim() || null
    : null;
  const practiceText = study.practice
    ? locale === "en"
      ? study.practice.en
      : study.practice.nl
    : null;

  // Extract first author from the authors string (semicolon or comma separated)
  const authorParts = study.authors.split(/[,;]\s*/);
  const firstAuthor = authorParts[0] ?? "";
  const hasMultipleAuthors = authorParts.length > 1;

  return {
    slug: study.slug,
    topic: topicText,
    summary: summaryText,
    isNieuw: isNieuwInLaatsteRonde(study),
    plainTitle: plainTitleText,
    verdict: verdictText,
    practice: practiceText,
    firstAuthor,
    hasMultipleAuthors,
    journal: study.journal,
    year: study.year,
    rating: study.rating,
    pillar: study.pillar,
  };
}

/** Converts all studies to locale-specific summaries. */
export function toStudySummaries(
  studies: Study[],
  locale: Locale,
): StudySummary[] {
  return studies.map((s) => toStudySummary(s, locale));
}

export function getStudyBySlug(slug: string): Study | undefined {
  return studies.find((s) => s.slug === slug);
}

export function getStudiesByPillar(pillar: Pillar): Study[] {
  return studies.filter((s) => s.pillar === pillar);
}

export const studyCountByPillar: Record<Pillar, number> = pillarOrder.reduce(
  (acc, pillar) => {
    acc[pillar] = studies.filter((s) => s.pillar === pillar).length;
    return acc;
  },
  {} as Record<Pillar, number>,
);

/**
 * Vorige/volgende studie binnen dezelfde pijler, voor de detailpagina
 * (Fase 3.3, technische inventarisatie 20-08-2026: vervangt de daar
 * geschrapte Table of Contents door navigatie die wél aansluit bij hoe
 * kort de pagina's zijn). Volgorde volgt `getStudiesByPillar`, dezelfde
 * array-volgorde als de (ongefilterde) evidence library-lijst — geen
 * apart sorteercriterium dat uit de pas kan lopen met wat de bezoeker al
 * zag.
 */
export function getAdjacentStudiesInPillar(slug: string): {
  previous: Study | null;
  next: Study | null;
} {
  const study = getStudyBySlug(slug);
  if (!study) return { previous: null, next: null };

  const pillarStudies = getStudiesByPillar(study.pillar);
  const index = pillarStudies.findIndex((s) => s.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? pillarStudies[index - 1]! : null,
    next: index < pillarStudies.length - 1 ? pillarStudies[index + 1]! : null,
  };
}
