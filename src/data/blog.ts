/*
 * REZA Health & Performance — Blogstructuur. Nieuwe contentpijler naast
 * de evidence library (src/data/studies.ts) — zelfde discipline: geen
 * verzonnen artikelen live. Component- en datamodel staan klaar met
 * invulvelden voor SEO-title, meta-description, Open Graph-afbeelding,
 * auteur, categorie, datum (gepubliceerd + laatst bijgewerkt) en
 * tweetalige inhoud (`LocalizedText`, hergebruikt van studies.ts).
 */
import { studies, type LocalizedText } from "@/data/studies";

export type BlogAuthor = {
  /** Persoonsnaam — taalonafhankelijk. */
  naam: string;
  rol: LocalizedText;
};

export type BlogStatus = "draft" | "review" | "published";

export type BlogReview = {
  status: "gereviewd";
  reviewerNaam: string;
  gereviewdOp: string;
  evidenceGeverifieerd: boolean;
  vertalingenGeverifieerd: boolean;
  beperkingen: LocalizedText;
  medischeDisclaimer: LocalizedText;
};

export type BlogPostBase = {
  slug: string;
  categorie: LocalizedText;
  titel: LocalizedText;
  samenvatting: LocalizedText;
  auteur: BlogAuthor;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  ogImage?: string; // pad naar een afbeelding in /public
  inhoud: LocalizedText[]; // alinea's, elk als {nl, en}-paar
  gerelateerdeSlugs: string[];
  evidenceSlugs: string[]; // machinecontroleerbare koppeling aan evidence library
  /**
   * Peer-reviewed bronnen die (nog) niet in de evidence library staan.
   * Altijd met DOI én PMID, zodat elke claim herleidbaar blijft.
   */
  aanvullendeBronnen?: { citaat: string; doi: string; pmid: string }[];
  /** Optionele vaste campagnelink naar het Performance Profile voor dit artikel. */
  profielCtaUrl?: string;
  status: BlogStatus;
};

export type BlogPostDraft = BlogPostBase & {
  status: "draft";
  geplandVoor?: string; // optioneel, ISO-datum, geen publicatiedatum
};

export type BlogPostInReview = BlogPostBase & {
  status: "review";
  review?: Partial<BlogReview>;
  geplandVoor?: string;
};

export type BlogPostPublished = BlogPostBase & {
  status: "published";
  review: BlogReview;
  gepubliceerdOp: string; // ISO-datum
  laatstBijgewerktOp: string; // ISO-datum
};

export type BlogPost = BlogPostDraft | BlogPostInReview | BlogPostPublished;

export const blogPosts: BlogPost[] = [
  // ---- Concept 1: Training — trainen tot spierfalen ----
  {
    slug: "trainen-tot-falen-of-niet",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Moet u tot spierfalen trainen voor resultaat?",
      en: "Do you need to train to muscle failure for results?",
    },
    samenvatting: {
      nl: "Een meta-analyse concludeert dat trainen tot het punt waarop geen herhaling meer lukt niet noodzakelijk is voor kracht- of spiermassa-opbouw.",
      en: "A meta-analysis concludes that training to the point where no further rep is possible is not necessary to build strength or muscle mass.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Trainen tot spierfalen: nodig of niet? | REZA Health & Performance",
      en: "Training to muscle failure: necessary or not? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Een meta-analyse over trainen tot spierfalen en uitkomsten voor kracht en spiermassa, met een terughoudende praktische duiding.",
      en: "A meta-analysis on training to muscular failure and strength and muscle-mass outcomes, with a cautious practical interpretation.",
    },
    ogImage: "/blog/trainen-tot-falen-og.png",
    inhoud: [
      {
        nl: "Volledig spierfalen is het punt waarop geen volgende herhaling meer lukt. De vraag is of iedere set dat punt moet bereiken om kracht of spiermassa op te bouwen. De onderzochte literatuur geeft daar een genuanceerd antwoord op.",
        en: "Complete muscular failure is the point at which another repetition is no longer possible. The question is whether every set must reach that point to build strength or muscle mass. The reviewed literature gives a nuanced answer.",
      },
      {
        nl: "Een systematische review met meta-analyse (Grgic et al., 2022) vergeleek krachttraining tot spierfalen met training die eerder stopte. De kernbevinding in de REZA Evidence Library is bescheiden maar bruikbaar: volledig spierfalen is niet noodzakelijk om kracht of spiermassa op te bouwen.",
        en: "A systematic review with meta-analysis (Grgic et al., 2022) compared resistance training to muscular failure with training that stopped earlier. The key finding in the REZA Evidence Library is modest but useful: complete failure is not necessary to build strength or muscle mass.",
      },
      {
        nl: "In de praktijk hoeft volledig falen dus niet het vaste eindpunt van iedere set te zijn. De review bepaalt niet welke afstand tot falen voor één persoon passend is. Dit artikel schrijft geen individuele intensiteit voor.",
        en: "In practice, complete failure does not need to be the fixed endpoint of every set. The review does not determine what proximity to failure is appropriate for one person. This article does not prescribe individual intensity.",
      },
      {
        nl: "De bron ondersteunt dus geen algemene regel dat iedere set tot volledig falen moet gaan. Hoe een trainingsprogramma de afstand tot falen invult, vraagt meer context dan deze ene review biedt. Dit artikel geeft geen individueel trainingsadvies.",
        en: "The source therefore does not support a general rule that every set must reach complete failure. How a programme handles proximity to failure requires more context than this single review provides. This article is not individual training advice.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["trainen-tot-spierfalen-kracht-hypertrofie"],
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-09-09",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: { nl: "De studie bepaalt geen individuele trainingsintensiteit.", en: "The study does not determine individual training intensity." },
      medischeDisclaimer: { nl: "Dit artikel is geen individueel trainings- of medisch advies.", en: "This article is not individual training or medical advice." },
    },
    gepubliceerdOp: "2026-09-09",
    laatstBijgewerktOp: "2026-09-09",
  },

  // ---- Concept 2: Voeding — eiwitinname en timing ----
  {
    slug: "eiwitinname-hoeveelheid-timing",
    categorie: { nl: "Voeding", en: "Nutrition" },
    titel: {
      nl: "Hoeveel eiwit, en wanneer? Wat de evidence zegt over timing",
      en: "How much protein, and when? What evidence says about timing",
    },
    samenvatting: {
      nl: "Een systematische review analyseert hoeveelheid en timing van eiwitinname in relatie tot lichaamssamenstelling en spierfunctie. De Evidence Library noteert als praktische prioritering: totaal, spreiding en daarna timing.",
      en: "A systematic review analyses protein amount and timing in relation to body composition and muscle function. The Evidence Library records a practical priority: total intake, distribution and then timing.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Eiwitinname: hoeveelheid, spreiding en timing | REZA Health & Performance",
      en: "Protein intake: amount, distribution and timing | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Een review over hoeveelheid en timing van eiwitinname in relatie tot lichaamssamenstelling en spierfunctie, met grenzen voor persoonlijke toepassing.",
      en: "A review of protein amount and timing in relation to body composition and muscle function, including limits on personal application.",
    },
    ogImage: "/blog/eiwitinname-timing-og.png",
    inhoud: [
      {
        nl: "Er is veel onderzoek gedaan naar of het moment van eiwitinname (vóór of na training, 's ochtends of 's avonds) een verschil maakt voor spieropbouw en -behoud. Een systematische review met meta-analyse van RCT's (Wirth et al., 2020) onderzocht precies deze vraag.",
        en: "Considerable research has examined whether the timing of protein intake (before or after training, morning or evening) makes a difference for muscle building and preservation. A systematic review with meta-analysis of RCTs (Wirth et al., 2020) investigated precisely this question.",
      },
      {
        nl: "De Evidence Library vat deze bron bewust terughoudend samen: zij bekijkt zowel hoeveelheid als tijdstip in relatie tot lichaamssamenstelling en spierfunctie. De bijbehorende praktische notitie prioriteert totaal, spreiding en daarna timing. Dat is geen universele dosering.",
        en: "The Evidence Library deliberately summarises this source cautiously: it examines both amount and timing in relation to body composition and muscle function. Its practical note prioritises total intake, distribution and then timing. This is not a universal dose.",
      },
      {
        nl: "Kijk daarom eerst naar het dagelijkse totaal en vervolgens naar een haalbare spreiding. Timing rond een training is pas een vervolgvraag. Een passende inname is persoonlijk; bij medische vragen hoort beoordeling door een bevoegde zorgprofessional.",
        en: "Start with the daily total, then consider a workable distribution. Timing around training is a later question. Suitable intake is personal; medical questions require assessment by a qualified healthcare professional.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["eiwitinname-en-timing"],
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-09-09",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: { nl: "De bron levert geen universele dosering.", en: "The source does not provide a universal dosage." },
      medischeDisclaimer: { nl: "Dit artikel vervangt geen persoonlijke voedingsbeoordeling.", en: "This article does not replace personal nutrition assessment." },
    },
    gepubliceerdOp: "2026-09-09",
    laatstBijgewerktOp: "2026-09-09",
  },

  // ---- Concept 3: Herstel — acuut slaaptekort ----
  {
    slug: "slaaptekort-en-prestatie",
    categorie: { nl: "Herstel", en: "Recovery" },
    titel: {
      nl: "Wat onderzoek zegt over acuut slaaptekort en fysieke prestaties",
      en: "What research says about acute sleep deprivation and physical performance",
    },
    samenvatting: {
      nl: "Een systematische en meta-analytische review vond op groepsniveau een samenhang tussen acuut slaaptekort en lagere fysieke prestaties. De uitkomst voorspelt niet exact wat één persoon ervaart.",
      en: "A systematic and meta-analytic review found a group-level association between acute sleep deprivation and lower physical performance. The result does not predict exactly what one person will experience.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Slaaptekort en sportprestatie: wat het bewijs zegt | REZA Health & Performance",
      en: "Sleep deprivation and athletic performance: what evidence says | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Wat een meta-analyse op groepsniveau vond over acuut slaaptekort en fysieke prestaties, inclusief grenzen aan individuele toepassing.",
      en: "What a meta-analysis found at group level about acute sleep deprivation and physical performance, including limits on individual application.",
    },
    ogImage: "/blog/slaaptekort-prestatie-og.png",
    inhoud: [
      {
        nl: "Iedereen heeft wel eens een slechte nacht. Maar wat doet dat met uw training de volgende dag? Een systematische en meta-analytische review (Craven et al., 2022) bundelde de evidence over acuut slaaptekort — één nacht of een korte periode met onvoldoende slaap — en fysieke prestaties.",
        en: "Everyone has a bad night sometimes. But what does that do to your training the next day? A systematic and meta-analytic review (Craven et al., 2022) pooled the evidence on acute sleep deprivation — one night or a short period of insufficient sleep — and physical performance.",
      },
      {
        nl: "De kernbevinding is dat een nacht of korte periode met te weinig slaap samenhangt met een meetbare afname in fysieke prestaties. Dat groepsresultaat voorspelt niet exact wat één persoon op één dag zal ervaren. De bron gaat bovendien niet over het vaststellen of behandelen van een slaapstoornis.",
        en: "The key finding is that a night or short period of insufficient sleep is associated with a measurable decrease in physical performance. That group-level result does not predict exactly what one person will experience on a given day. The source also does not diagnose or treat sleep disorders.",
      },
      {
        nl: "De bevinding maakt slaap relevant als context bij het bespreken van fysieke prestaties, maar schrijft geen concrete trainingsaanpassing voor. Dit artikel stelt geen diagnose en geeft geen medisch advies. Bespreek aanhoudende slaapproblemen met een bevoegde zorgprofessional.",
        en: "The finding makes sleep relevant context when discussing physical performance, but it does not prescribe a specific training adjustment. This article does not diagnose or provide medical advice. Discuss persistent sleep problems with a qualified healthcare professional.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["acuut-slaaptekort-fysieke-prestaties"],
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-09-09",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: { nl: "Groepsresultaten voorspellen niet exact wat één persoon ervaart.", en: "Group results do not predict exactly what one person experiences." },
      medischeDisclaimer: { nl: "Aanhoudende slaapproblemen horen bij een bevoegde zorgprofessional.", en: "Persistent sleep problems should be discussed with a qualified professional." },
    },
    gepubliceerdOp: "2026-09-09",
    laatstBijgewerktOp: "2026-09-09",
  },

  // ---- Concept 4: Gedrag/Gewoontes — gewoontevorming ----
  {
    slug: "gewoontes-vormen-voor-consistentie",
    categorie: { nl: "Gedrag & Gewoontes", en: "Behaviour & Habits" },
    titel: {
      nl: "Hoe gewoontevorming bewegen kan ondersteunen",
      en: "How habit formation can support exercise",
    },
    samenvatting: {
      nl: "Een meta-analyse met meta-regressie vond dat interventies gericht op gewoontevorming kunnen ondersteunen dat bewegen automatischer wordt. De Evidence Library noemt vaste momenten en koppelingen aan bestaande routines als praktische duiding, zonder termijn- of resultaatgarantie.",
      en: "A meta-analysis with meta-regression found that habit-formation interventions can support exercise becoming more automatic. The Evidence Library notes fixed moments and links to existing routines as a practical interpretation, without a timeline or outcome guarantee.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Gewoontes vormen voor consistente training | REZA Health & Performance",
      en: "Forming habits for consistent training | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Vaste context en herhaling ondersteunen gewoontevorming. Lees wat een meta-analyse zegt over het maken van bewegen tot automatisme — zonder garanties.",
      en: "Fixed context and repetition support habit formation. Read what a meta-analysis says about making exercise automatic — without guarantees.",
    },
    ogImage: "/blog/gewoontes-vormen-og.png",
    inhoud: [
      {
        nl: "Beweeggedrag volhouden hangt niet alleen af van een voornemen. Een meta-analyse met meta-regressie (Ma et al., 2023) onderzocht interventies die zich richten op gewoontevorming rond bewegen.",
        en: "Maintaining exercise behaviour depends on more than intention alone. A meta-analysis with meta-regression (Ma et al., 2023) examined interventions focused on habit formation around exercise.",
      },
      {
        nl: "De kernbevinding is dat interventies die zich op gewoontevorming richten de mate kunnen versterken waarin bewegen een automatisme wordt. De praktische notitie in de Evidence Library noemt vaste momenten en koppelingen aan bestaande routines. De bron biedt geen garantie dat dit voor iedereen hetzelfde werkt of binnen een vaste termijn lukt.",
        en: "The key finding is that interventions focused on habit formation can strengthen the degree to which exercise becomes automatic. The practical note in the Evidence Library mentions fixed moments and links to existing routines. The source does not guarantee that this works identically for everyone or within a fixed timeframe.",
      },
      {
        nl: "Een voorzichtige praktische vertaling is om een beweegmoment aan een bestaande routine of vaste context te koppelen. De bron biedt geen gegarandeerde termijn of uitkomst, en dit artikel vervangt geen individuele begeleiding.",
        en: "A cautious practical interpretation is to link an exercise moment to an existing routine or fixed context. The source offers no guaranteed timeline or outcome, and this article does not replace individual guidance.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["gewoontevorming-en-beweeggedrag"],
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-09-09",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: { nl: "De bron garandeert geen vaste termijn of uitkomst.", en: "The source guarantees no fixed timeline or outcome." },
      medischeDisclaimer: { nl: "Dit artikel vervangt geen individuele begeleiding.", en: "This article does not replace individual guidance." },
    },
    gepubliceerdOp: "2026-09-09",
    laatstBijgewerktOp: "2026-09-09",
  },

  // ---- Oktober 2026: Training — minimale effectieve dosis ----
  {
    slug: "minimale-effectieve-dosis-krachttraining",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Hoe weinig krachttraining is genoeg om vooruit te gaan?",
      en: "How little strength training is enough to make progress?",
    },
    samenvatting: {
      nl: "Onderzoek bij oudere volwassenen laat zien dat een laag trainingsvolume al veel kan opleveren. Wat betekent dat voor een drukke week, en waar liggen de grenzen?",
      en: "Research in older adults shows that a low training volume can already achieve a lot. What does that mean for a busy week, and where are the limits?",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Hoe weinig krachttraining is genoeg? | REZA Health & Performance",
      en: "How little strength training is enough? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Weinig tijd? Onderzoek bij 60-plussers laat zien dat een laag trainingsvolume al effect kan hebben. Wat dat voor uw week betekent, en wat niet.",
      en: "Short on time? Research in adults over 60 shows that a low training volume can already have an effect. What that means for your week, and what it does not.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Veel mensen stellen krachttraining uit omdat ze denken dat het meteen vier lange sessies per week moet zijn. Die drempel ligt hoger dan nodig. Onderzoek bij oudere volwassenen laat zien dat ook een laag trainingsvolume kracht, spiermassa en dagelijks functioneren kan verbeteren.",
        en: "Many people put off strength training because they assume it has to mean four long sessions a week from the start. That bar is higher than it needs to be. Research in older adults shows that a low training volume can also improve strength, muscle mass and everyday physical function.",
      },
      {
        nl: "Dat maakt het minimum nog geen doel. Het betekent wel dat u kleiner mag beginnen dan u denkt, zeker als werk, gezin of een oude blessure nu bepalen hoeveel ruimte er is.",
        en: "That does not make the minimum a goal. It does mean you can start smaller than you might think, especially when work, family or an old injury currently decide how much room there is.",
      },
      {
        nl: "## Wat het onderzoek laat zien",
        en: "## What the research shows",
      },
      {
        nl: "De grootste recente analyse is een netwerk-meta-analyse van Radaelli en collega's uit 2025. Daarin zijn 151 gerandomiseerde studies met samen ruim 6.300 deelnemers van 60 jaar en ouder gebundeld. De onderzoekers deelden de begeleide trainingsprogramma's in naar laag, gemiddeld en hoog volume, op basis van het aantal trainingen, oefeningen en sets per week.",
        en: "The largest recent analysis is a network meta-analysis by Radaelli and colleagues, published in 2025. It pooled 151 randomised trials with more than 6,300 participants aged 60 and over. The researchers grouped the supervised programmes into low, moderate and high volume, based on the number of sessions, exercises and sets per week.",
      },
      {
        nl: "Het lage volume deed het opvallend goed. Het gaf de grootste verbetering op loop- en opstaantesten, op vetvrije massa en op spiergroei in de benen. Voor meer beenkracht was een gemiddeld of hoog volume effectiever. De auteurs adviseren een laag volume vooral voor fysiek gezonde ouderen die gezond ouder willen worden. Voor mensen met fysieke beperkingen was het bewijs beperkt.",
        en: "The low volume performed remarkably well. It produced the largest improvements in walking and sit-to-stand type tests, in lean body mass and in lower-body muscle growth. For more leg strength, a moderate or high volume was more effective. The authors recommend a low volume particularly for physically healthy older adults who want to age well. For people with physical impairments the evidence was limited.",
      },
      {
        nl: "Een oudere meta-analyse van Borde, Hortobágyi en Granacher uit 2015 bundelde 25 gerandomiseerde studies bij gezonde volwassenen met een gemiddelde leeftijd van 65 jaar of ouder. Daarin gaven twee trainingen per week het grootste effect op kracht, met twee tot drie sets per oefening. De auteurs zeggen er zelf bij dat de kwaliteit van de onderliggende studies laag was en dat zij de trainingsvariabelen los van elkaar hebben geanalyseerd. Zie het dus als richting, niet als recept.",
        en: "An older meta-analysis by Borde, Hortobágyi and Granacher from 2015 pooled 25 randomised trials in healthy adults with an average age of 65 or older. In that analysis, two sessions a week produced the largest effect on strength, with two to three sets per exercise. The authors point out that the quality of the underlying studies was low and that they analysed the training variables separately. Treat it as a direction, not a prescription.",
      },
      {
        nl: "Eén kanttekening is belangrijk voor wie dit leest. Al deze onderzoeken gingen over mensen van 60 of 65 jaar en ouder. Voor iemand van 45 is dat een redelijke aanwijzing, geen direct bewijs. Het zijn bovendien groepsgemiddelden. Wat u zelf in een paar maanden bereikt, hangt af van uw uitgangspunt, uw herstel en hoe consequent u traint.",
        en: "One caveat matters for anyone reading this. All of these studies involved people aged 60 or 65 and over. For someone who is 45, that is a reasonable indication, not direct evidence. They are also group averages. What you achieve in a few months depends on your starting point, your recovery and how consistently you train.",
      },
      {
        nl: "## Twee vaste momenten als vertrekpunt",
        en: "## Two fixed sessions as a starting point",
      },
      {
        nl: "Fisher en collega's beschreven in 2017 in een kort overzichtsartikel een minimale aanpak voor oudere volwassenen: maximaal ongeveer zestig minuten per keer, twee keer per week, met eenvoudige middelen zoals krachtapparaten met een gewichtenstapel. Hun doel was vooral om meer mensen aan het trainen te krijgen. Tijdgebrek en het idee dat krachttraining moeilijk is, worden vaak genoemd als reden om er niet aan te beginnen.",
        en: "In a short review from 2017, Fisher and colleagues described a minimal approach for older adults: up to about sixty minutes per session, twice a week, using simple equipment such as weight-stack machines. Their main aim was to get more people training. Lack of time and the idea that strength training is difficult are often cited as reasons not to start.",
      },
      {
        nl: "Twee vaste momenten per week zijn te overzien en geven genoeg herhaling om de oefeningen onder de knie te krijgen. In zo'n compacte training kiest u voor grote bewegingen: opstaan of een beenpers, iets van u af duwen, iets naar u toe trekken, buigen vanuit de heup en iets zwaars dragen.",
        en: "Two fixed sessions a week are manageable and give enough repetition to learn the exercises properly. In a compact session like this, choose large movements: standing up or a leg press, pushing something away from you, pulling something towards you, hinging at the hips and carrying something heavy.",
      },
      {
        nl: "Welke oefeningen bij u passen, hangt af van uw ervaring, uw beweeglijkheid, eventuele klachten en wat u tot uw beschikking heeft. Liever een paar oefeningen die u goed uitvoert en langzaam zwaarder maakt dan een lange lijst.",
        en: "Which exercises suit you depends on your experience, your mobility, any complaints and the equipment available to you. A few exercises you perform well and gradually make heavier are preferable to a long list.",
      },
      {
        nl: "## Weinig volume, wel een doel per training",
        en: "## Low volume, but a purpose for every session",
      },
      {
        nl: "Een kort programma vraagt om aandacht bij elke set. Steeds hetzelfde lichte gewicht zonder enige opbouw is een andere prikkel dan gecontroleerd trainen met een passende inspanning en een belasting die langzaam toeneemt.",
        en: "A short programme asks for attention in every set. Using the same light weight every time without any progression is a different stimulus from controlled training with appropriate effort and a load that gradually increases.",
      },
      {
        nl: "Die opbouw mag klein zijn: een herhaling erbij, iets meer gewicht, een oefening die stabieler gaat, of dezelfde training die minder zwaar voelt. Daarvoor hoeft u niet elke set tot het uiterste te gaan. In ons artikel over [trainen tot spierfalen](/nl/blog/trainen-tot-falen-of-niet) leest u dat volledig spierfalen volgens een meta-analyse niet nodig is om kracht of spiermassa op te bouwen.",
        en: "That progression can be small: one more repetition, a little more weight, an exercise that feels more stable, or the same session feeling less demanding. You do not need to take every set to the limit. In our article on [training to muscle failure](/en/blog/trainen-tot-falen-of-niet) you can read that, according to a meta-analysis, complete muscle failure is not necessary to build strength or muscle mass.",
      },
      {
        nl: "## Klein genoeg om maanden vol te houden",
        en: "## Small enough to keep going for months",
      },
      {
        nl: "Een goede trainingsweek is een week die u over drie maanden nog steeds draait. Kies twee vaste dagen met wat ruimte ertussen. Beperk de training tot de belangrijkste oefeningen en schrijf gewichten en herhalingen op. Verhoog de belasting pas als de uitvoering stabiel blijft, en kijk na vier tot zes weken terug in plaats van na één training.",
        en: "A good training week is one you are still doing three months from now. Choose two fixed days with some space in between. Limit the session to the key exercises and write down weights and repetitions. Only increase the load once your technique stays stable, and review after four to six weeks rather than after a single session.",
      },
      {
        nl: "Een drukke week hoeft de routine niet te breken. Doe dan een verkorte training in plaats van niets. Dat past bij wat we schreven over [gewoontes vormen](/nl/blog/gewoontes-vormen-voor-consistentie): herhaling in een vaste context helpt om bewegen automatischer te maken.",
        en: "A busy week does not have to break the routine. Do a shorter session instead of nothing. That fits with what we wrote about [forming habits](/en/blog/gewoontes-vormen-voor-consistentie): repetition in a fixed context helps make exercise more automatic.",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Een algemeen artikel kan niet bepalen welke belasting voor u veilig en zinvol is. Begeleiding is verstandig als u weinig trainingservaring heeft, twijfelt over uw techniek, herstelt van een blessure of aandoening, of als inspanning klachten geeft.",
        en: "A general article cannot determine which load is safe and sensible for you. Guidance is wise if you have little training experience, are unsure about your technique, are recovering from an injury or condition, or if exertion causes symptoms.",
      },
      {
        nl: "Gebruikt u medicatie, heeft u hart- of vaatproblemen, last van duizeligheid of onverklaarde pijn, of bent u kort geleden geopereerd? Overleg dan eerst met uw arts of een andere bevoegde zorgverlener voordat u de belasting opvoert.",
        en: "Do you take medication, have heart or vascular problems, experience dizziness or unexplained pain, or have you recently had surgery? Then consult your doctor or another qualified healthcare professional before you increase the load.",
      },
      {
        nl: "## Begin haalbaar",
        en: "## Start with what is achievable",
      },
      {
        nl: "U hoeft niet te wachten tot uw agenda leeg is. Twee vaste krachtmomenten per week zijn een goed begin. Hoe het daarna verdergaat, hangt af van uw voortgang, uw herstel en uw doel. Soms is meer volume dan zinvol, soms niet.",
        en: "You do not need to wait for an empty diary. Two fixed strength sessions a week are a good start. What comes next depends on your progress, your recovery and your goal. Sometimes more volume makes sense at that point, sometimes it does not.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke coaching gaat verder: daar kijken we naar uw situatie, uw belastbaarheid en uw doelen, en stemmen we de dosis daarop af. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_minimale_dosis). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. U kunt ook lezen hoe onze [persoonlijke begeleiding](/nl/begeleiding) werkt.",
        en: "This article is general education. Personal coaching goes further: there we look at your situation, your capacity and your goals, and tailor the dose to them. You can read how our [personal coaching](/en/begeleiding) works.",
      },
    ],
    gerelateerdeSlugs: ["trainen-tot-falen-of-niet", "gewoontes-vormen-voor-consistentie"],
    evidenceSlugs: [
      "trainingsvolume-fysiek-functioneren-ouderen",
      "dosis-respons-krachttraining-gezonde-oudere-volwassenen",
    ],
    aanvullendeBronnen: [
      {
        citaat:
          "Fisher JP, et al. A minimal dose approach to resistance training for the older adult; the prophylactic for aging. Experimental Gerontology. 2017;99:80-86.",
        doi: "10.1016/j.exger.2017.09.012",
        pmid: "28962853",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_minimale_dosis",
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-09-25",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De onderzoeken gingen over volwassenen van 60 of 65 jaar en ouder, grotendeels gezond en onder begeleiding getraind. Het zijn groepsgemiddelden die geen persoonlijke trainingsdosis bepalen. De meta-analyse van Borde et al. berust op studies van beperkte methodologische kwaliteit.",
        en: "The studies involved adults aged 60 or 65 and over, mostly healthy and training under supervision. They are group averages that do not determine a personal training dose. The meta-analysis by Borde et al. is based on studies of limited methodological quality.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch advies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of andere bevoegde zorgprofessional voordat u met krachttraining begint of de belasting verhoogt, zeker bij een bestaande aandoening, medicatiegebruik of klachten tijdens inspanning.",
        en: "This article is intended solely as general educational information. It is not medical advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or other qualified healthcare professional before starting strength training or increasing the load, especially if you have an existing condition, take medication or experience symptoms during exertion.",
      },
    },
    gepubliceerdOp: "2026-09-25",
    laatstBijgewerktOp: "2026-09-25",
  },
];

const evidenceSlugs = new Set(studies.map((study) => study.slug));

function hasLocalizedText(value: unknown): value is LocalizedText {
  if (!value || typeof value !== "object") return false;
  const localized = value as Partial<LocalizedText>;
  return Boolean(localized.nl?.trim() && localized.en?.trim());
}

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

/**
 * Formele, fail-closed publicatiepoort. `status: published` alleen is nooit
 * voldoende: ook inhoud, evidence, menselijke review en data worden runtime
 * gevalideerd voordat een publieke consumer het record kan zien.
 */
export function passesBlogPublicationGate(post: BlogPost): post is BlogPostPublished {
  if (post.status !== "published") return false;
  if (!post.slug.trim() || !hasLocalizedText(post.categorie) || !hasLocalizedText(post.titel)) return false;
  if (!hasLocalizedText(post.samenvatting) || !hasLocalizedText(post.seoTitle)) return false;
  if (!hasLocalizedText(post.seoDescription) || !post.ogImage?.trim()) return false;
  if (!post.auteur || !post.auteur.naam?.trim() || !hasLocalizedText(post.auteur.rol)) return false;
  if (!Array.isArray(post.inhoud) || !post.inhoud.length || post.inhoud.some((alinea) => !hasLocalizedText(alinea))) return false;
  if (!Array.isArray(post.evidenceSlugs) || !post.evidenceSlugs.length) return false;
  if (post.evidenceSlugs.some((slug) => !evidenceSlugs.has(slug))) return false;
  if (
    post.aanvullendeBronnen?.some(
      (bron) => !bron.citaat?.trim() || !/^10\.\d{4,}\/\S+$/.test(bron.doi ?? "") || !/^\d{6,9}$/.test(bron.pmid ?? ""),
    )
  ) {
    return false;
  }
  if (post.profielCtaUrl !== undefined && !post.profielCtaUrl.startsWith("https://profiel.rezahealthandperformance.nl/?")) {
    return false;
  }
  if (!post.review || post.review.status !== "gereviewd") return false;
  if (!post.review.reviewerNaam?.trim() || !isIsoDate(post.review.gereviewdOp)) return false;
  if (!post.review.evidenceGeverifieerd || !post.review.vertalingenGeverifieerd) return false;
  if (!hasLocalizedText(post.review.beperkingen) || !hasLocalizedText(post.review.medischeDisclaimer)) return false;
  if (!isIsoDate(post.gepubliceerdOp) || !isIsoDate(post.laatstBijgewerktOp)) return false;
  return post.review.gereviewdOp <= post.gepubliceerdOp && post.gepubliceerdOp <= post.laatstBijgewerktOp;
}

export function selectPublishedBlogPosts(posts: readonly BlogPost[]): BlogPostPublished[] {
  return posts.filter(passesBlogPublicationGate);
}

/** Enige publieke collectie — alle publieke consumers importeren deze selectie. */
export const publishedBlogPosts = selectPublishedBlogPosts(blogPosts);

/** Alle draft posts — voor interne previews, CMS, etc. */
export const draftBlogPosts = blogPosts.filter(
  (post): post is BlogPostDraft => post.status === "draft",
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Publieke lookup: alleen published posts. Drafts geven undefined (→ 404). */
export function getPublishedBlogPost(slug: string): BlogPostPublished | undefined {
  return publishedBlogPosts.find((post) => post.slug === slug);
}

export function getBlogCategorieen(locale: "nl" | "en"): string[] {
  return Array.from(
    new Set(publishedBlogPosts.map((post) => post.categorie[locale])),
  );
}

/*
 * Voorbeeld van de vorm van één gepubliceerd record (ter documentatie):
 *
 * {
 *   brand: "health",
 *   contentDomain: "voeding",
 *   slug: "eiwitinname-na-je-vijftigste",
 *   categorie: { nl: "Voeding", en: "Nutrition" },
 *   titel: { nl: "Eiwitinname na je vijftigste", en: "Protein intake after fifty" },
 *   samenvatting: { nl: "…", en: "…" },
 *   auteur: { naam: "Roberto", rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" } },
 *   gepubliceerdOp: "2026-09-01",
 *   laatstBijgewerktOp: "2026-09-01",
 *   seoTitle: { nl: "…", en: "…" },
 *   seoDescription: { nl: "…", en: "…" },
 *   ogImage: "/blog/eiwitinname-vijftig-og.png",
 *   inhoud: [{ nl: "Eerste alinea…", en: "First paragraph…" }],
 *   gerelateerdeSlugs: [],
 *   evidenceSlugs: ["eiwitinname-behoud-spiermassa-functie"],
 *   status: "published",
 * }
 */
