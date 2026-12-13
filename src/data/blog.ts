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
        "nl": "In elke sportschool staat wel iemand die de laatste herhaling er met een rood hoofd uit perst. Het idee erachter is oud: een set telt pas als er echt niets meer in zit. Ik heb zelf jaren zo getraind. De vraag is of het moet.",
        "en": "In every gym there is someone forcing out the last repetition with a red face. The idea behind it is old: a set only counts when there is truly nothing left. I trained that way myself for years. The question is whether you have to."
      },
      {
        "nl": "## Wat er is onderzocht",
        "en": "## What was studied"
      },
      {
        "nl": "Grgic en collega's legden in 2022 vijftien studies naast elkaar waarin de ene groep trainde tot spierfalen, het punt waarop geen herhaling meer lukt, en de andere groep eerder stopte. Ze keken naar twee uitkomsten: kracht en spiergroei. De samenvatting staat in onze bibliotheek onder [trainen tot spierfalen](/nl/onderzoeken/trainen-tot-spierfalen-kracht-hypertrofie).",
        "en": "In 2022, Grgic and colleagues compared fifteen studies in which one group trained to muscular failure, the point where no further repetition is possible, and the other group stopped earlier. They looked at two outcomes: strength and muscle growth. The summary is in our library under [training to muscular failure](/en/onderzoeken/trainen-tot-spierfalen-kracht-hypertrofie)."
      },
      {
        "nl": "## Wat eruit kwam",
        "en": "## What they found"
      },
      {
        "nl": "Voor kracht was er geen aantoonbaar verschil tussen wel en niet tot falen trainen. Voor spiergroei ook niet. De conclusie van de auteurs is nuchter: trainen tot spierfalen lijkt niet nodig om sterker te worden of spier op te bouwen. Het lijkt die vooruitgang ook niet te schaden.",
        "en": "For strength there was no demonstrable difference between training to failure and stopping short. Nor for muscle growth. The authors' conclusion is sober: training to muscular failure does not seem to be required to get stronger or build muscle. It does not seem to harm that progress either."
      },
      {
        "nl": "Twee details zijn het noemen waard. In studies waarin de groepen niet hetzelfde totale volume deden, viel de krachtwinst iets gunstiger uit voor de groep die niet tot falen ging. En bij mensen met trainingservaring was er voor spiergroei een klein voordeel van trainen tot falen. Dat zijn subanalyses, dus kleinere groepen en minder zekerheid.",
        "en": "Two details are worth mentioning. In studies where the groups did not do the same total volume, strength gains were slightly better in the group that did not go to failure. And in people with training experience there was a small advantage of training to failure for muscle growth. These are subgroup analyses, so smaller groups and less certainty."
      },
      {
        "nl": "## Voor wie dit geldt",
        "en": "## Who this applies to"
      },
      {
        "nl": "Alle vijftien studies zijn gedaan bij jonge volwassenen. Over mensen van vijftig of zestig zegt deze analyse dus niets rechtstreeks. Ook zegt ze niet hoeveel herhalingen u voor het falen moet stoppen.",
        "en": "All fifteen studies were done in young adults. So this analysis says nothing directly about people of fifty or sixty. Nor does it say how many repetitions before failure you should stop."
      },
      {
        "nl": "## Wat ik ermee doe",
        "en": "## What I do with it"
      },
      {
        "nl": "Ik laat mensen hard werken, maar ik maak van de laatste herhaling geen doel. Een set mag zwaar zijn en toch netjes eindigen. Voor wie pas begint, of traint met een gevoelige schouder of knie, is dat prettig nieuws: u hoeft niet tot het uiterste te gaan om vooruit te komen. Of lichtere gewichten dan ook volstaan, leest u in ons artikel over [zwaar of licht tillen](/nl/blog/zwaar-of-licht-krachttraining-spiergroei).",
        "en": "I make people work hard, but I do not turn the last repetition into a goal. A set can be heavy and still end cleanly. For someone who is just starting, or who trains with a sensitive shoulder or knee, that is welcome news: you do not have to go to the limit to make progress. Whether lighter weights are then enough is covered in our article on [lifting heavy or light](/en/blog/zwaar-of-licht-krachttraining-spiergroei)."
      },
      {
        "nl": "Dit artikel is algemene uitleg en geen persoonlijk trainingsadvies. Hoe zwaar een set voor u hoort te zijn, hangt af van uw belastbaarheid en uw doel.",
        "en": "This article is general explanation and not personal training advice. How hard a set should be for you depends on your capacity and your goal."
      }
    ],
    gerelateerdeSlugs: ["zwaar-of-licht-krachttraining-spiergroei", "minimale-effectieve-dosis-krachttraining"],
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
    // Herschreven op 13-11-2026 (zelfde bron, tegen het PubMed-abstract gelezen); gaat pas live na lezing door Roberto via de PR.
    laatstBijgewerktOp: "2026-11-13",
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
        "nl": "Moet de eiwitshake binnen een half uur na de training? Het is een van de vragen die ik het vaakst krijg, meestal van iemand die met een shaker in de hand de kleedkamer uit rent. Het korte antwoord: de klok doet er minder toe dan het totaal.",
        "en": "Does the protein shake have to go down within half an hour of training? It is one of the questions I get most often, usually from someone rushing out of the changing room with a shaker in hand. The short answer: the clock matters less than the total."
      },
      {
        "nl": "## Wat er is onderzocht",
        "en": "## What was studied"
      },
      {
        "nl": "Wirth en collega's bundelden in 2020 de gerandomiseerde studies naar eiwitsuppletie bij gezonde volwassenen, met speciale aandacht voor het tijdstip van inname. Het ging om 65 studies met 2.907 deelnemers. Voor de berekeningen splitsten ze de deelnemers in twee leeftijdsgroepen: gemiddeld 18 tot 55 jaar, en ouder dan 55. De samenvatting staat in onze bibliotheek onder [eiwitinname en timing](/nl/onderzoeken/eiwitinname-en-timing).",
        "en": "In 2020, Wirth and colleagues pooled the randomised trials on protein supplementation in healthy adults, with special attention to the timing of intake. This covered 65 studies with 2,907 participants. For the calculations they split participants into two age groups: mean age 18 to 55, and over 55. The summary is in our library under [protein intake and timing](/en/onderzoeken/eiwitinname-en-timing)."
      },
      {
        "nl": "## Wat eruit kwam",
        "en": "## What they found"
      },
      {
        "nl": "Extra eiwit gaf iets meer vetvrije massa: gemiddeld 0,62 kilo bij de jongere groep en 0,46 kilo bij 55-plussers. Op knijpkracht en op kracht in de beenpers was geen effect aan te tonen. Het maakte voor die uitkomsten niet uit of de studies zonder training werden weggelaten.",
        "en": "Extra protein gave slightly more lean body mass: on average 0.62 kilos in the younger group and 0.46 kilos in those over 55. No effect could be shown on handgrip strength or leg press strength. Leaving out the studies without exercise training did not change those outcomes."
      },
      {
        "nl": "En de timing? In de subanalyses vonden de onderzoekers geen voordeel van een bepaald moment van inname, niet voor vetvrije massa en niet voor kracht.",
        "en": "And the timing? In the subgroup analyses the researchers found no benefit of a specific moment of intake, neither for lean body mass nor for strength."
      },
      {
        "nl": "## Wat dit niet zegt",
        "en": "## What this does not say"
      },
      {
        "nl": "Het onderzoek ging over supplementen bij gezonde volwassenen. Het zegt niet hoeveel eiwit u per dag nodig heeft, en het gaat niet over mensen met een nieraandoening of een andere medische reden om op eiwit te letten. Een halve kilo vetvrije massa is een groepsgemiddelde, geen belofte.",
        "en": "The research concerned supplements in healthy adults. It does not say how much protein you need per day, and it does not cover people with kidney disease or another medical reason to watch their protein. Half a kilo of lean body mass is a group average, not a promise."
      },
      {
        "nl": "## Wat ik ermee doe",
        "en": "## What I do with it"
      },
      {
        "nl": "In onze bibliotheek staat bij dit onderzoek een eenvoudige volgorde: eerst het totaal over de dag, dan de spreiding over de maaltijden, en pas daarna het moment rond de training. Zo behandel ik het ook. Wie zich druk maakt over het halve uur na de training maar bij het ontbijt nauwelijks eiwit eet, begint aan de verkeerde kant.",
        "en": "Our library attaches a simple order to this research: first the total over the day, then the spread across meals, and only then the moment around training. That is how I treat it too. Someone who worries about the half hour after training but eats hardly any protein at breakfast is starting at the wrong end."
      },
      {
        "nl": "Dit artikel is algemene uitleg en geen voedings- of medisch advies. Heeft u een aandoening of gebruikt u medicijnen, bespreek uw eiwitinname dan met uw arts of een diëtist.",
        "en": "This article is general explanation and not nutritional or medical advice. If you have a condition or take medication, discuss your protein intake with your doctor or a dietitian."
      }
    ],
    gerelateerdeSlugs: ["creatine-krachttraining-na-vijftig", "spierverlies-begint-rond-dertig-feestdagen"],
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
    // Herschreven op 13-11-2026 (zelfde bron, tegen het PubMed-abstract gelezen); gaat pas live na lezing door Roberto via de PR.
    laatstBijgewerktOp: "2026-11-13",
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
        "nl": "Iedereen kent de ochtend na een korte nacht: de halter voelt zwaarder dan vorige week, terwijl er hetzelfde gewicht op zit. Is dat verbeelding? Volgens het onderzoek niet.",
        "en": "Everyone knows the morning after a short night: the barbell feels heavier than last week, with the same weight on it. Is that imagination? According to the research, it is not."
      },
      {
        "nl": "## Wat er is onderzocht",
        "en": "## What was studied"
      },
      {
        "nl": "Craven en collega's verzamelden in 2022 de studies waarin mensen dezelfde inspanning leverden na een normale nacht en na een nacht met te weinig slaap. Te weinig betekende hier zes uur of minder binnen een etmaal. Het werden 69 publicaties met samen 227 metingen, van sprinten en krachtoefeningen tot duurwerk en vaardigheidstaken. De samenvatting staat in onze bibliotheek onder [acuut slaaptekort en fysieke prestaties](/nl/onderzoeken/acuut-slaaptekort-fysieke-prestaties).",
        "en": "In 2022, Craven and colleagues gathered the studies in which people performed the same exercise after a normal night and after a night with too little sleep. Too little meant six hours or less within twenty-four hours. That came to 69 publications with 227 measurements in total, from sprinting and strength exercises to endurance work and skill tasks. The summary is in our library under [acute sleep loss and physical performance](/en/onderzoeken/acuut-slaaptekort-fysieke-prestaties)."
      },
      {
        "nl": "## Wat eruit kwam",
        "en": "## What they found"
      },
      {
        "nl": "Na te weinig slaap presteerden mensen gemiddeld 7,56 procent slechter. Het effect was aantoonbaar in elke categorie inspanning die de onderzoekers onderscheidden, dus ook bij kracht. Het patroon van het slaaptekort deed ertoe: het maakte verschil of iemand helemaal niet sliep, later naar bed ging of eerder opstond.",
        "en": "After too little sleep, people performed on average 7.56 percent worse. The effect was demonstrable in every exercise category the researchers distinguished, including strength. The pattern of sleep loss mattered: it made a difference whether someone did not sleep at all, went to bed later or got up earlier."
      },
      {
        "nl": "## De kanttekeningen",
        "en": "## The caveats"
      },
      {
        "nl": "Dat gemiddelde verbergt veel. De spreiding tussen de studies was zeer groot, dus bij de een is het effect klein en bij de ander fors. Bijna negen op de tien deelnemers waren man. En het gaat om één korte nacht of een korte periode, niet om maanden slecht slapen en niet om slaapstoornissen.",
        "en": "That average hides a lot. The variation between studies was very large, so for one person the effect is small and for another considerable. Nearly nine out of ten participants were men. And this concerns one short night or a short period, not months of poor sleep and not sleep disorders."
      },
      {
        "nl": "## Wat ik ermee doe",
        "en": "## What I do with it"
      },
      {
        "nl": "Ik vraag aan het begin van een training hoe iemand geslapen heeft. Dat doe ik om te weten wat ik van die training mag verwachten. Na een slechte nacht is een mindere dag geen teken dat u achteruitgaat; het is een mindere dag. Dan gewoon komen en iets minder willen, is meestal verstandiger dan thuisblijven of forceren. Dat laatste is mijn ervaring uit de praktijk; het onderzoek schrijft geen aanpassing voor.",
        "en": "At the start of a session I ask how someone slept. I do that to know what I can expect from that session. After a bad night, a lesser day is not a sign that you are going backwards; it is a lesser day. Turning up and wanting a little less is usually wiser than staying home or forcing it. That last part is my experience from practice; the research does not prescribe an adjustment."
      },
      {
        "nl": "Dit artikel is algemene uitleg en geen medisch advies. Slaapt u langere tijd slecht, bespreek dat dan met uw huisarts.",
        "en": "This article is general explanation and not medical advice. If you have been sleeping badly for some time, discuss it with your GP."
      }
    ],
    gerelateerdeSlugs: ["gewoontes-vormen-voor-consistentie", "minimale-effectieve-dosis-krachttraining"],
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
    // Herschreven op 13-11-2026 (zelfde bron, tegen het PubMed-abstract gelezen); gaat pas live na lezing door Roberto via de PR.
    laatstBijgewerktOp: "2026-11-13",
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
        "nl": "De meeste mensen die stoppen met trainen, stoppen niet omdat het programma niet deugde. Ze stoppen omdat het elke week opnieuw een besluit was. Een besluit kunt u uitstellen. Een gewoonte veel minder makkelijk.",
        "en": "Most people who stop training do not stop because the programme was wrong. They stop because it was a fresh decision every week. A decision can be postponed. A habit much less easily."
      },
      {
        "nl": "## Wat er is onderzocht",
        "en": "## What was studied"
      },
      {
        "nl": "Ma en collega's zochten in 2023 naar studies, verschenen tussen 2000 en 2022, waarin onderzoekers probeerden van bewegen een gewoonte te maken. Dus geen programma's die op goede voornemens leunen, maar aanpakken die mikken op automatisme: iets doen zonder er elke keer over na te denken. Ze vonden tien studies die bruikbaar waren. De samenvatting staat in onze bibliotheek onder [gewoontevorming en beweeggedrag](/nl/onderzoeken/gewoontevorming-en-beweeggedrag).",
        "en": "In 2023, Ma and colleagues searched for studies, published between 2000 and 2022, in which researchers tried to turn physical activity into a habit. So not programmes that lean on good intentions, but approaches aimed at automaticity: doing something without thinking about it every time. They found ten usable studies. The summary is in our library under [habit formation and physical activity](/en/onderzoeken/gewoontevorming-en-beweeggedrag)."
      },
      {
        "nl": "## Wat eruit kwam",
        "en": "## What they found"
      },
      {
        "nl": "De deelnemers die zo'n aanpak volgden, scoorden hoger op beweeggewoonte dan de controlegroepen. Het effect was klein tot matig. In studies die de deelnemers twaalf weken of korter volgden, was het effect groter dan in studies met een langere looptijd.",
        "en": "Participants who followed such an approach scored higher on physical activity habit than the control groups. The effect was small to moderate. In studies that followed participants for twelve weeks or less, the effect was larger than in studies that ran longer."
      },
      {
        "nl": "## De kanttekeningen",
        "en": "## The caveats"
      },
      {
        "nl": "Tien studies is niet veel, en ze verschilden onderling in wie er meedeed en hoe de aanpak werd aangeboden. De uitkomst is een score op een vragenlijst over gewoonte. Dat is iets anders dan gemeten trainingsuren. En dat het effect bij kortere studies groter was, kan betekenen dat een gewoonte na verloop van tijd onderhoud nodig heeft.",
        "en": "Ten studies is not many, and they differed in who took part and how the approach was delivered. The outcome is a score on a questionnaire about habit. That is not the same as measured training hours. And the fact that the effect was larger in shorter studies may mean that a habit needs maintenance after a while."
      },
      {
        "nl": "## Wat ik ermee doe",
        "en": "## What I do with it"
      },
      {
        "nl": "Bij dit onderzoek staat in onze bibliotheek een praktische notitie: kies vaste momenten en koppel het bewegen aan iets wat u al doet. Dinsdag en vrijdag om zeven uur, direct na het wegbrengen van de kinderen, tas de avond ervoor bij de deur. Het klinkt saai en dat is de bedoeling. Hoe weinig training per week al telt, leest u in ons artikel over [de minimale dosis krachttraining](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        "en": "Our library attaches a practical note to this research: choose fixed moments and link the activity to something you already do. Tuesday and Friday at seven, straight after dropping off the children, bag by the door the night before. It sounds dull and that is the point. How little training per week already counts is covered in our article on [the minimum dose of strength training](/en/blog/minimale-effectieve-dosis-krachttraining)."
      },
      {
        "nl": "Het onderzoek belooft geen termijn waarbinnen een gewoonte er zit, en het werkt niet voor iedereen hetzelfde. Dit artikel is algemene uitleg en vervangt geen persoonlijke begeleiding.",
        "en": "The research promises no time frame within which a habit sticks, and it does not work the same for everyone. This article is general explanation and does not replace personal guidance."
      }
    ],
    gerelateerdeSlugs: ["minimale-effectieve-dosis-krachttraining", "spierverlies-begint-rond-dertig-feestdagen"],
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
    // Herschreven op 13-11-2026 (zelfde bron, tegen het PubMed-abstract gelezen); gaat pas live na lezing door Roberto via de PR.
    laatstBijgewerktOp: "2026-11-13",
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
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en wordt de dosis daarop afgestemd. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_minimale_dosis). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and tailors the dose to them. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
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

  // ---- Oktober 2026 (maandeditie 1 oktober): Voeding — creatine na de vijftig ----
  {
    slug: "creatine-krachttraining-na-vijftig",
    categorie: { nl: "Voeding", en: "Nutrition" },
    titel: {
      nl: "Heeft creatine nog zin als u na uw vijftigste krachttraining doet?",
      en: "Is creatine worth taking if you strength train after 50?",
    },
    samenvatting: {
      nl: "Creatine is een van de best onderzochte supplementen. Wat laten recente meta-analyses zien bij oudere volwassenen, en waarom blijft de training het belangrijkste deel?",
      en: "Creatine is one of the most researched supplements. What do recent meta-analyses show in older adults, and why does the training itself remain the main part?",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Creatine na uw vijftigste: wat zegt het onderzoek? | REZA Health & Performance",
      en: "Creatine after 50: what does the research say? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Creatine naast krachttraining bij 60-plussers en vrouwen na de overgang: een kleine extra krachtwinst, minder zekerheid over spiermassa. Wat dat betekent en wat niet.",
      en: "Creatine alongside strength training in adults over 60 and postmenopausal women: a small extra strength gain, less certainty about muscle mass. What that means and what it does not.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Wie na de vijftig met krachttraining begint, komt creatine al snel tegen. Het is een van de best onderzochte supplementen, maar het meeste onderzoek ging lang over jonge sporters. De vraag is dus of het op latere leeftijd nog iets toevoegt.",
        en: "Start strength training after 50 and you will soon come across creatine. It is one of the most researched supplements, but for a long time most of that research involved young athletes. So the question is whether it still adds anything later in life.",
      },
      {
        nl: "Het korte antwoord uit recente meta-analyses: naast krachttraining kan creatine de krachttoename iets vergroten. Over spiermassa en dagelijks functioneren is het bewijs bij oudere volwassenen minder zeker. Het werkzame deel blijft de training zelf.",
        en: "The short answer from recent meta-analyses is that, alongside strength training, creatine can add a little to strength gains. For muscle mass and everyday physical function the evidence in older adults is less certain. The effective part remains the training itself.",
      },
      {
        nl: "## Wat het onderzoek bij 60-plussers laat zien",
        en: "## What research in people over 60 shows",
      },
      {
        nl: "Yao en collega's bundelden in 2026 elf gerandomiseerde studies bij volwassenen van 60 jaar en ouder. Overal deden beide groepen krachttraining; het verschil was of er creatine bij kwam. Met creatine viel de krachttoename iets hoger uit. Dat effect was klein maar statistisch significant, en de zekerheid van het bewijs was redelijk.",
        en: "In 2026, Yao and colleagues pooled eleven randomised trials in adults aged 60 and over. In every trial both groups did strength training; the difference was whether creatine was added. With creatine, strength gains were somewhat larger. The effect was small but statistically significant, and the certainty of the evidence was moderate.",
      },
      {
        nl: "Voor spiermassa en fysiek functioneren vonden de onderzoekers geen statistisch significant verschil, met een lage en een zeer lage zekerheid van bewijs. De dosis, een laadfase, de duur van de studie en hoe vaak of hoe zwaar er werd getraind, verklaarden de verschillen tussen de studies niet. De auteurs schrijven er uitdrukkelijk bij dat hun bevindingen niet zomaar gelden voor kwetsbare ouderen, voor mensen met sarcopenie of voor wie functioneel beperkt is.",
        en: "For muscle mass and physical function the researchers found no statistically significant difference, with low and very low certainty of evidence respectively. Dose, a loading phase, study length and how often or how hard people trained did not explain the differences between studies. The authors state explicitly that their findings should not simply be applied to frail older adults, people with sarcopenia or those with functional limitations.",
      },
      {
        nl: "## Vrouwen na de overgang",
        en: "## Women after menopause",
      },
      {
        nl: "Een meta-analyse van Naddafha en collega's uit 2026 keek naar zeven gerandomiseerde, placebogecontroleerde studies met 608 vrouwen na de overgang, gemiddeld ongeveer 62 jaar oud. De studies duurden 12 tot 104 weken. Creatine gaf gemiddeld 0,37 kilo meer vetvrije massa en 7,5 kilo meer winst op de beenpers.",
        en: "A 2026 meta-analysis by Naddafha and colleagues looked at seven randomised, placebo-controlled trials with 608 postmenopausal women, with an average age of about 62. The trials lasted 12 to 104 weeks. Creatine produced on average 0.37 kg more lean mass and a 7.5 kg larger gain on the leg press.",
      },
      {
        nl: "Die voordelen waren zichtbaar wanneer minstens 5 gram creatine per dag werd gecombineerd met krachttraining. Studies met 3 gram of minder per dag zonder krachttraining vonden geen meetbaar effect. De botdichtheid veranderde over het geheel niet. Bijwerkingen waren mild en kwamen even vaak voor als bij placebo, en de nierwaarden bleven gelijk. De onderzoekers beoordeelden het risico op vertekening in de meeste studies als reden tot enige zorg.",
        en: "Those benefits were seen when at least 5 grams of creatine a day was combined with strength training. Trials using 3 grams a day or less without strength training found no measurable effect. Bone density did not change overall. Side effects were mild and as common as with placebo, and kidney markers did not change. The researchers rated the risk of bias in most trials as raising some concerns.",
      },
      {
        nl: "Vetvrije massa is alles in het lichaam behalve vet. Het is dus geen directe maat voor spier.",
        en: "Lean mass is everything in the body except fat, so it is not a direct measure of muscle.",
      },
      {
        nl: "## En tussen de 40 en 60?",
        en: "## And between 40 and 60?",
      },
      {
        nl: "Voor deze groep is er minder gericht onderzoek. Desai en collega's analyseerden in 2024 twaalf studies bij volwassenen jonger dan 50. Creatine naast krachttraining gaf daar 1,14 kilo meer vetvrije massa dan training alleen, en een vetpercentage dat 0,88 procentpunt lager uitkwam. Of iemand al getraind was, maakte geen verschil.",
        en: "There is less targeted research for this group. In 2024, Desai and colleagues analysed twelve studies in adults younger than 50. Creatine alongside strength training produced 1.14 kg more lean mass than training alone, and a body fat percentage 0.88 percentage points lower. Training experience made no difference.",
      },
      {
        nl: "Burke en collega's keken in 2023 naar tien studies die spiergroei direct maten met MRI, CT of echografie. Het extra effect van creatine was klein: 0,10 tot 0,16 centimeter meer spierdikte, in boven- en onderlichaam. Jongere volwassenen leken iets meer baat te hebben dan oudere, maar dat verschil was klein.",
        en: "In 2023, Burke and colleagues looked at ten studies that measured muscle growth directly with MRI, CT or ultrasound. The additional effect of creatine was small: 0.10 to 0.16 cm more muscle thickness, in both the upper and lower body. Younger adults appeared to benefit slightly more than older adults, but that difference was small.",
      },
      {
        nl: "Wie tussen de 50 en 60 is, valt dus tussen de onderzochte groepen in. De richting is in alle analyses dezelfde, maar het gaat steeds om groepsgemiddelden en om bescheiden verschillen.",
        en: "If you are between 50 and 60, you fall between the groups that were studied. The direction is the same in every analysis, but these are always group averages and modest differences.",
      },
      {
        nl: "## Wat dit in de praktijk betekent",
        en: "## What this means in practice",
      },
      {
        nl: "De studies vergeleken training met creatine met dezelfde training zonder creatine. Ze laten dus zien wat creatine bovenop training doet, niet wat het in plaats van training doet. Traint u nog niet vast, begin dan daar. In ons artikel over [hoe weinig krachttraining genoeg is](/nl/blog/minimale-effectieve-dosis-krachttraining) leest u hoe u klein begint.",
        en: "The studies compared training with creatine against the same training without it. They show what creatine adds on top of training, not what it does instead of training. If you do not train regularly yet, that is where to start. Our article on [how little strength training is enough](/en/blog/minimale-effectieve-dosis-krachttraining) explains how to start small.",
      },
      {
        nl: "Daarna komt voeding. Hoeveel eiwit u over de dag binnenkrijgt, is een grotere vraag dan het tijdstip; daarover schreven we in [hoeveel eiwit, en wanneer](/nl/blog/eiwitinname-hoeveelheid-timing). Creatine is pas een vervolgvraag als die basis staat.",
        en: "Nutrition comes next. How much protein you eat across the day is a bigger question than when you eat it; we covered that in [how much protein, and when](/en/blog/eiwitinname-hoeveelheid-timing). Creatine only becomes a question once that foundation is in place.",
      },
      {
        nl: "De doseringen uit de studies zijn onderzoeksdoseringen, geen persoonlijk advies. In de studies bij vrouwen na de overgang zagen de onderzoekers voordelen vanaf 5 gram per dag samen met krachttraining. De analyse bij volwassenen onder de 50 noemt 7 gram of 0,3 gram per kilo lichaamsgewicht per dag. Alle onderzoeken staan met hun beperkingen in onze [Evidence Library](/nl/onderzoeken/creatine-krachttraining-zestigplussers-2026).",
        en: "The doses in these studies are research doses, not personal advice. In the trials in postmenopausal women, benefits appeared from 5 grams a day combined with strength training. The analysis in adults under 50 mentions 7 grams, or 0.3 grams per kilogram of body weight, a day. All of the studies, with their limitations, are in our [Evidence Library](/en/onderzoeken/creatine-krachttraining-zestigplussers-2026).",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Heeft u een nieraandoening, gebruikt u medicatie of bent u onder behandeling voor een chronische aandoening? Overleg dan met uw arts of apotheker voordat u een supplement gaat gebruiken. Dat de nierwaarden in de studies gelijk bleven, zegt iets over de deelnemers aan die studies en niet over uw situatie.",
        en: "Do you have a kidney condition, take medication or receive treatment for a chronic condition? Then talk to your doctor or pharmacist before you start taking a supplement. The fact that kidney markers did not change in the studies says something about the people in those studies, not about your situation.",
      },
      {
        nl: "## Eerst de training",
        en: "## Training first",
      },
      {
        nl: "Creatine is geen vervanging voor training en geen snelle route naar meer spier. Wie consequent traint en goed eet, kan het als kleine aanvulling overwegen. Of dat voor u zinvol is, hangt af van uw doel, uw gezondheid en wat u al doet.",
        en: "Creatine is not a substitute for training and not a shortcut to more muscle. If you train consistently and eat well, you might consider it as a small addition. Whether that makes sense for you depends on your goal, your health and what you already do.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en naar wat voor u de volgende stap is. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_creatine). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and at what the next step is for you. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["minimale-effectieve-dosis-krachttraining", "eiwitinname-hoeveelheid-timing"],
    evidenceSlugs: [
      "creatine-krachttraining-zestigplussers-2026",
      "creatine-vetvrije-massa-kracht-botdichtheid-postmenopauzaal",
      "creatine-lichaamssamenstelling-krachttraining",
      "creatine-in-combinatie-met-krachttraining",
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_creatine",
    status: "published",
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-10-02",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De onderzoeken gingen over volwassenen van 60 jaar en ouder, vrouwen na de overgang (gemiddeld ongeveer 62 jaar) en volwassenen jonger dan 50; voor 50 tot 60 jaar is geen gerichte analyse gebruikt. Het zijn groepsgemiddelden van grotendeels gezonde deelnemers die krachttraining deden. Voor spiermassa en fysiek functioneren bij 60-plussers was de zekerheid van het bewijs laag tot zeer laag, en de bevindingen gelden niet zonder meer voor kwetsbare, sarcopene of functioneel beperkte ouderen.",
        en: "The studies involved adults aged 60 and over, postmenopausal women (average age about 62) and adults younger than 50; no analysis specifically covering ages 50 to 60 was used. They are group averages of mostly healthy participants who did strength training. For muscle mass and physical function in people over 60 the certainty of evidence was low to very low, and the findings do not simply apply to frail, sarcopenic or functionally limited older adults.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch of voedingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts, apotheker of andere bevoegde zorgprofessional voordat u een supplement gaat gebruiken of met krachttraining begint, zeker bij een nieraandoening of andere bestaande aandoening, medicatiegebruik of klachten tijdens inspanning.",
        en: "This article is intended solely as general educational information. It is not medical or nutritional advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor, pharmacist or other qualified healthcare professional before taking a supplement or starting strength training, especially if you have a kidney condition or other existing condition, take medication or experience symptoms during exertion.",
      },
    },
    gepubliceerdOp: "2026-10-02",
    laatstBijgewerktOp: "2026-10-02",
  },
  // ---- November 2026 (maandeditie): Training — zwaar of licht tillen ----
  {
    slug: "zwaar-of-licht-krachttraining-spiergroei",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Moet u zwaar tillen om spier op te bouwen?",
      en: "Do you have to lift heavy to build muscle?",
    },
    samenvatting: {
      nl: "Voor spiergroei maakt het gewicht minder uit dan vaak wordt gedacht, mits de sets echt vermoeiend zijn. Voor kracht blijft zwaarder tillen beter. Wat laten de meta-analyses zien, en wat zeggen ze niet?",
      en: "For muscle growth the weight matters less than people often think, as long as the sets are truly tiring. For strength, heavier lifting stays better. What do the meta-analyses show, and what do they not say?",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Zwaar of licht tillen voor spiergroei? | REZA Health & Performance",
      en: "Lifting heavy or light for muscle growth? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Lichte en zware gewichten geven vergelijkbare spiergroei als de sets echt vermoeiend zijn; voor kracht wint zwaar. Wat het onderzoek laat zien en wat niet.",
      en: "Light and heavy weights give comparable muscle growth when sets are truly tiring; for strength, heavy wins. What the research shows and what it does not.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Wie met krachttraining begint, hoort snel dat het zwaar moet. Wie last heeft van een schouder, knie of rug, hoort juist dat zware gewichten beter vermeden kunnen worden. Beide verhalen zijn te grof. De vraag is wat het gewicht doet voor spiergroei en wat voor kracht.",
        en: "Start strength training and you soon hear that it has to be heavy. If you have a sore shoulder, knee or back, you hear the opposite: that heavy weights are best avoided. Both stories are too blunt. The question is what the weight does for muscle growth and what it does for strength.",
      },
      {
        nl: "Het korte antwoord uit meta-analyses: voor spiergroei maakt het gewicht minder uit dan vaak wordt gedacht, zolang de sets echt vermoeiend zijn. Voor kracht blijft zwaarder tillen beter.",
        en: "The short answer from meta-analyses: for muscle growth the weight matters less than people often think, as long as the sets are truly tiring. For strength, heavier lifting remains better.",
      },
      {
        nl: "## Lichte en zware gewichten vergeleken",
        en: "## Light and heavy weights compared",
      },
      {
        nl: "Schoenfeld en collega's bundelden in 2017 eenentwintig studies bij volwassenen zonder bekende aandoeningen. Alle sets liepen tot spierfalen en de trainingsperiode duurde minstens zes weken. Met lichte gewichten groeiden de spieren vergelijkbaar met zware gewichten. De kracht nam wel meer toe met zware gewichten.",
        en: "In 2017, Schoenfeld and colleagues pooled twenty-one studies in adults without known medical conditions. All sets were taken to muscular failure and the training period lasted at least six weeks. With light weights, muscles grew about as much as with heavy weights. Strength did increase more with heavy weights.",
      },
      {
        nl: "Carvalho en collega's keken in 2022 naar studies waarin het trainingsvolume van de lichte en de zware groep gelijk was. Ook daar was de spiergroei vergelijkbaar, ongeacht het gewicht, en gaven de zwaarste belastingen de grootste krachtwinst.",
        en: "In 2022, Carvalho and colleagues looked at studies in which the training volume of the light and heavy groups was matched. There too, muscle growth was similar regardless of the weight, and the heaviest loads produced the largest strength gains.",
      },
      {
        nl: "Schoenfeld en collega's schreven in 2021 een overzichtsartikel, geen systematische review, over het oude schema waarin zware gewichten kracht opleveren, gemiddelde gewichten spiergroei en lichte gewichten uithoudingsvermogen. Volgens hen ondersteunt het onderzoek niet alle aannames van dat schema. Zij stellen voor dat spieren zich over een breed bereik aan belastingen kunnen aanpassen.",
        en: "In 2021, Schoenfeld and colleagues published a review, not a systematic one, of the traditional model in which heavy weights build strength, moderate weights build muscle and light weights build endurance. In their view, the research does not support all of that model's assumptions. They propose that muscles can adapt across a wide range of loads.",
      },
      {
        nl: "## Wat 'licht' in deze studies betekende",
        en: "## What 'light' meant in these studies",
      },
      {
        nl: "In de vergelijking van 2017 eindigde elke set bij spierfalen, het punt waarop de volgende herhaling niet meer lukt. Een lichte set was dus geen gemakkelijke set. De studies zetten niet 'zwaar en hard' tegenover 'licht en gemakkelijk', maar 'zwaar en hard' tegenover 'licht en hard'.",
        en: "In the 2017 comparison every set ended at muscular failure, the point where the next repetition no longer works. A light set was therefore not an easy set. The studies did not compare 'heavy and hard' with 'light and easy', but 'heavy and hard' with 'light and hard'.",
      },
      {
        nl: "Of iedere set zover moet gaan, is een aparte vraag. Daarover schreven we in [moet u tot spierfalen trainen](/nl/blog/trainen-tot-falen-of-niet). De review die we daar bespreken laat zien dat volledig falen niet in elke set nodig is om kracht of spiermassa op te bouwen. Hoe dicht u bij dat punt moet blijven, bepaalt dit artikel niet.",
        en: "Whether every set has to go that far is a separate question. We covered it in [do you need to train to muscle failure](/en/blog/trainen-tot-falen-of-niet). The review we discuss there shows that going all the way to failure is not necessary in every set to build strength or muscle. How close to that point you should stay is not something this article decides.",
      },
      {
        nl: "## En het tempo?",
        en: "## And the tempo?",
      },
      {
        nl: "Ook over het tempo bestaat een hardnekkig verhaal: langzaam tillen zou beter zijn voor spieren. Enes en collega's bundelden veertien studies bij gezonde volwassenen waarin een langzamer tempo (gemiddeld ongeveer 3,5 seconde per herhaling) werd afgezet tegen een sneller tempo (gemiddeld ongeveer 1 seconde), terwijl de overige trainingsvariabelen gelijk waren gehouden. Beide groepen groeiden vergelijkbaar. Het verschil was triviaal en viel, als het al iets was, uit in het voordeel van het snellere tempo.",
        en: "There is a persistent story about tempo too: lifting slowly is supposed to be better for muscle. Enes and colleagues pooled fourteen studies in healthy adults in which a slower tempo (on average about 3.5 seconds per repetition) was set against a faster tempo (on average about 1 second), with all other training variables held constant. Both groups grew about equally. The difference was trivial, and if anything it favoured the faster tempo.",
      },
      {
        nl: "Rustig en gecontroleerd bewegen blijft in onze begeleiding staan, maar om andere redenen. Om spiergroei uit te lokken is het voorschrijven van een precies tempo niet nodig.",
        en: "Controlled movement stays part of our coaching, but for other reasons. Prescribing a precise tempo is not needed to drive muscle growth.",
      },
      {
        nl: "## Wat dit niet zegt",
        en: "## What this does not say",
      },
      {
        nl: "Alle genoemde onderzoeken gaan over volwassenen die krachttraining deden en geven groepsgemiddelden. De samenvattingen van deze studies noemen geen aparte uitkomsten voor mensen van 40 tot 70 jaar. Dat zware gewichten slecht zouden zijn, staat nergens, en dat lichte gewichten voor iedereen veilig zijn ook niet. Wie kracht als doel heeft, bijvoorbeeld om zwaardere dingen te kunnen tillen, komt met zwaardere belasting verder.",
        en: "All of the studies mentioned involve adults who did strength training and report group averages. The abstracts of these studies report no separate results for people aged 40 to 70. Nothing in them says heavy weights are bad, and nothing says light weights are safe for everyone. If strength is your goal, for example to be able to lift heavier things, heavier loading takes you further.",
      },
      {
        nl: "## Wat dit in de praktijk kan betekenen",
        en: "## What this can mean in practice",
      },
      {
        nl: "Voelen zware gewichten nu niet prettig aan door een schouder, knie of rug? Dan sluit dit onderzoek niet uit dat lichtere gewichten toch spiermassa opbouwen, mits de sets echt vermoeiend zijn. Voor kracht lijkt zwaarder tillen te blijven lonen. Een keuze tussen die twee hoeft u niet in één keer te maken: de belasting kan met uw doel meebewegen. Hoe u klein begint, leest u in ons artikel over [hoe weinig krachttraining genoeg is](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        en: "Do heavy weights feel uncomfortable right now because of a shoulder, knee or back? This research does not rule out that lighter weights still build muscle, as long as the sets are truly tiring. For strength, heavier lifting appears to keep paying off. You do not have to choose between the two once and for all: the load can move with your goal. How to start small is explained in our article on [how little strength training is enough](/en/blog/minimale-effectieve-dosis-krachttraining).",
      },
      {
        nl: "Alle onderzoeken staan met hun beperkingen in onze Evidence Library, onder meer [lage versus hoge belasting](/nl/onderzoeken/lage-versus-hoge-belasting-kracht-hypertrofie-2017) en [repetitietempo en spiergroei](/nl/onderzoeken/repetitietempo-en-spiergroei-2026).",
        en: "All of the studies, with their limitations, are in our Evidence Library, including [low versus high load](/en/onderzoeken/lage-versus-hoge-belasting-kracht-hypertrofie-2017) and [repetition tempo and muscle growth](/en/onderzoeken/repetitietempo-en-spiergroei-2026).",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Heeft u klachten aan gewrichten of rug, een blessure, een hart- of vaatziekte, een te hoge bloeddruk of gebruikt u medicatie? Overleg dan met uw arts of fysiotherapeut voordat u de belasting aanpast. Een uitkomst bij onderzochte groepen zegt niets over uw situatie.",
        en: "Do you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure, or do you take medication? Then talk to your doctor or physiotherapist before you change your loading. A result in the groups studied says nothing about your situation.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en naar wat voor u de volgende stap is. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_zwaar_of_licht). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and at what the next step is for you. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["trainen-tot-falen-of-niet", "minimale-effectieve-dosis-krachttraining"],
    evidenceSlugs: [
      "lage-versus-hoge-belasting-kracht-hypertrofie-2017",
      "hypertrofie-krachtwinst-gelijk-volume-belasting",
      "belastingsadvies-herhalingscontinuum-herbeoordeling",
      "repetitietempo-en-spiergroei-2026",
      "trainen-tot-spierfalen-kracht-hypertrofie",
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_zwaar_of_licht",
    status: "published",
    // Novembereditie 2026. Eindredactie akkoord 12-10-2026 op het concept (dat is de reviewdatum hieronder). Op
    // 01-11-2026 heeft de blogworkflow elk getal vergeleken met de PubMed-abstracts; de alinea over Schoenfeld 2021 en
    // de tempozin zijn daarop aangepast. De merge van de PR is het akkoord van Roberto op die gewijzigde tekst.
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-10-12",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De onderzoeken gingen over volwassenen die krachttraining deden en geven groepsgemiddelden; de samenvattingen noemen geen aparte uitkomsten voor mensen van 40 tot 70 jaar. In de vergelijkingen tussen lichte en zware gewichten liepen alle sets tot spierfalen. Het artikel schrijft geen persoonlijke belasting, aantal herhalingen of tempo voor.",
        en: "The studies involved adults who did strength training and report group averages; the abstracts report no separate results for people aged 40 to 70. In the comparisons between light and heavy weights all sets were taken to muscular failure. The article does not prescribe a personal load, number of repetitions or tempo.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u uw belasting aanpast of met krachttraining begint, zeker bij gewrichts- of rugklachten, een blessure, een hart- of vaatziekte, een te hoge bloeddruk of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or physiotherapist before changing your loading or starting strength training, especially if you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure or take medication.",
      },
    },
    gepubliceerdOp: "2026-11-13",
    laatstBijgewerktOp: "2026-11-13",
  },
  // ---- November 2026, tweede artikel: spierverlies vanaf dertig en de feestdagen ----
  // Bronnen: alleen de PubMed-abstracts gelezen op 13-11-2026 (Janssen 2000, Cruz-Jentoft 2019, Yanovski 2000, Kaviani 2019, Dennis 2010, Guerrero-Magaña 2025);
  // auteurs, jaargang, nummer en pagina's van de citaten zijn vergeleken met het PubMed-record.
  {
    "slug": "spierverlies-begint-rond-dertig-feestdagen",
    "categorie": {
      "nl": "Training",
      "en": "Training"
    },
    "titel": {
      "nl": "Ik word 33. Mijn spieren zijn al begonnen met inleveren.",
      "en": "I am turning 33. My muscles have already started giving ground."
    },
    "samenvatting": {
      "nl": "Het aandeel spier in het lichaam daalt al vanaf het derde levensdecennium. Dat is nog geen sarcopenie, maar wel de reden om niet tot uw zestigste te wachten met krachttraining. En hoe komt u bourgondisch door december zonder iets in te leveren?",
      "en": "Muscle as a share of body weight starts declining in the third decade of life. That is not yet sarcopenia, but it is the reason not to wait until sixty to start strength training. And how do you enjoy December without giving anything up?"
    },
    "auteur": {
      "naam": "Roberto",
      "rol": {
        "nl": "Oprichter, REZA Health & Performance",
        "en": "Founder, REZA Health & Performance"
      }
    },
    "seoTitle": {
      "nl": "Spierverlies begint rond uw dertigste | REZA Health & Performance",
      "en": "Muscle loss starts around thirty | REZA Health & Performance"
    },
    "seoDescription": {
      "nl": "Het aandeel spiermassa daalt al vanaf het derde levensdecennium. Wat dat zegt over krachttraining vanaf uw dertigste, en hoe u de feestdagen doorkomt.",
      "en": "Relative muscle mass starts declining in the third decade of life. What that means for strength training from thirty, and how to get through the holidays."
    },
    "ogImage": "/og/reza-og-nl.png",
    "inhoud": [
      {
        "nl": "Deze maand word ik 33. Geen leeftijd waarop u aan spierverlies denkt, en ik deed dat zelf ook niet. Tot ik de cijfers er weer eens bij pakte.",
        "en": "I turn 33 this month. Not an age at which you think about losing muscle, and neither did I. Until I looked at the numbers again."
      },
      {
        "nl": "## Wanneer het begint",
        "en": "## When it starts"
      },
      {
        "nl": "In 2000 legden Janssen en collega's 468 mannen en vrouwen van 18 tot 88 jaar in een MRI-scanner om hun spiermassa te meten. Het aandeel spier in het lichaamsgewicht begon al te dalen in het derde levensdecennium, dus tussen de twintig en de dertig. De absolute hoeveelheid spier bleef langer op peil: een duidelijke daling zagen de onderzoekers pas tegen het einde van het vijfde decennium, vooral in de benen.",
        "en": "In 2000, Janssen and colleagues put 468 men and women aged 18 to 88 in an MRI scanner to measure their muscle mass. Muscle as a share of body weight was already declining in the third decade of life, between twenty and thirty. The absolute amount of muscle held up longer: the researchers saw a clear drop only towards the end of the fifth decade, mainly in the legs."
      },
      {
        "nl": "Dat is één studie, een momentopname van verschillende mensen en geen groep die jarenlang is gevolgd. Maar het beeld is helder genoeg. Rond uw dertigste verliest u nog geen spier die u mist. U verliest wel terrein, zonder dat u er iets van merkt.",
        "en": "This is one study, a snapshot of different people rather than a group followed for years. But the picture is clear enough. Around thirty you are not yet losing muscle you would miss. You are losing ground, without noticing it."
      },
      {
        "nl": "## Is dat sarcopenie?",
        "en": "## Is that sarcopenia?"
      },
      {
        "nl": "Nee, en dat onderscheid doet ertoe. Sarcopenie is een diagnose. De Europese werkgroep die de definitie in 2019 herzag, noemt het een spierziekte die geworteld is in ongunstige veranderingen in de spier die zich over een heel leven opstapelen. Ze komt vooral voor bij ouderen, maar kan ook eerder optreden. Het belangrijkste kenmerk is lage spierkracht; weinig spiermassa bevestigt de diagnose.",
        "en": "No, and the distinction matters. Sarcopenia is a diagnosis. The European working group that revised the definition in 2019 calls it a muscle disease rooted in adverse muscle changes that accrue across a lifetime. It is most common in older adults but can also occur earlier in life. Its key characteristic is low muscle strength; low muscle quantity confirms the diagnosis."
      },
      {
        "nl": "Wie 33 is en wat minder traint dan vroeger, heeft dus geen sarcopenie. De woorden 'over een heel leven opstapelen' zijn wat mij bezighoudt. Wat u op uw zeventigste aan kracht overhoudt, wordt niet op uw zeventigste beslist.",
        "en": "So someone who is 33 and trains a little less than before does not have sarcopenia. The words 'accrue across a lifetime' are what stay with me. How much strength you have left at seventy is not decided at seventy."
      },
      {
        "nl": "## Waarom krachttraining, en waarom nu",
        "en": "## Why strength training, and why now"
      },
      {
        "nl": "Het goede nieuws is dat spieren op elke leeftijd op training reageren. Een Cochrane-review in onze bibliotheek laat zien dat [progressieve krachttraining het fysiek functioneren van ouderen verbetert](/nl/onderzoeken/progressieve-krachttraining-ouderen-fysiek-functioneren), zoals loopsnelheid en opstaan uit een stoel. Te laat is het dus niet snel. Alleen: wie op zijn dertigste begint, bouwt op vanaf een hoger punt en hoeft later minder terug te winnen. Dat laatste is mijn redenering, geen uitkomst van een onderzoek.",
        "en": "The good news is that muscles respond to training at any age. A Cochrane review in our library shows that [progressive strength training improves physical function in older adults](/en/onderzoeken/progressieve-krachttraining-ouderen-fysiek-functioneren), such as walking speed and rising from a chair. So it is rarely too late. But someone who starts at thirty builds from a higher point and has less to win back later. That last part is my reasoning, not a research finding."
      },
      {
        "nl": "En veel hoeft het niet te zijn. Hoe weinig al telt, leest u in ons artikel over [de minimale dosis krachttraining](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        "en": "And it does not have to be much. How little already counts is explained in our article on [the minimum dose of strength training](/en/blog/minimale-effectieve-dosis-krachttraining)."
      },
      {
        "nl": "## En dan komt december",
        "en": "## And then December arrives"
      },
      {
        "nl": "Sinterklaas, kerst, oud en nieuw. Ik ben een bourgondiër en dat blijf ik. Het verhaal dat mensen in december kilo's aankomen, klopt ook niet helemaal. Amerikaanse onderzoekers wogen 195 volwassenen voor, tijdens en na de feestdagen. Gemiddeld kwam er in de feestperiode 0,37 kilo bij, veel minder dan de ruim twee kilo die vaak wordt genoemd.",
        "en": "Sinterklaas, Christmas, New Year. I enjoy good food and that will not change. The story that people gain kilos in December is not quite right either. American researchers weighed 195 adults before, during and after the holidays. On average they gained 0.37 kilos over the holiday period, far less than the two kilos or more that is often quoted."
      },
      {
        "nl": "De kanttekening is belangrijker dan het getal. Dat beetje ging er in het voorjaar en de zomer niet meer af. Het is dus geen decemberprobleem. Het is elk jaar een paar ons, die blijven. Gemiddeld, bij Amerikanen, rond het jaar 2000: uw december kan anders uitpakken.",
        "en": "The caveat matters more than the number. That small gain did not come off again in spring or summer. So it is not a December problem. It is a few hundred grams every year, and they stay. On average, in Americans, around the year 2000: your December may turn out differently."
      },
      {
        "nl": "## Wat onderzoek zegt dat helpt",
        "en": "## What research says helps"
      },
      {
        "nl": "Er is minder goed onderzoek naar de feestdagen dan u zou denken. Een overzicht uit 2025 vond twaalf studies naar manieren om aankomen in vakantie- en feestperiodes te voorkomen. Bij volwassenen scheelde een aanpak gemiddeld ongeveer een kilo, maar dat verschil was statistisch niet hard en de onderzoekers noemen de zekerheid zeer laag. Lees de volgende punten dus als aanwijzingen.",
        "en": "There is less good research on the holidays than you might think. A 2025 review found twelve studies on ways to prevent weight gain during holiday and festive periods. In adults an intervention made a difference of about a kilo on average, but that difference was not statistically firm and the researchers rate the certainty as very low. So read the following points as pointers."
      },
      {
        "nl": "Elke dag op de weegschaal. In een Amerikaanse studie kregen 111 volwassenen willekeurig wel of niet de opdracht om zich in de feestweken dagelijks te wegen, met een grafiek van hun gewicht erbij en het verzoek om niet boven hun startgewicht uit te komen. De groep die zich woog bleef gelijk. De controlegroep kwam 2,65 kilo aan en was daar veertien weken later nog ruim de helft van over. Niemand kreeg een dieet voorgeschreven: zien wat er gebeurde was genoeg om bij te sturen.",
        "en": "Step on the scale every day. In an American study, 111 adults were randomly told either to weigh themselves daily during the holiday weeks or not, with a graph of their weight and the request not to go above their starting weight. The group that weighed themselves stayed level. The control group gained 2.65 kilos and still carried more than half of that fourteen weeks later. Nobody was prescribed a diet: seeing what was happening was enough to adjust."
      },
      {
        "nl": "Water voor het eten. In een studie bij 48 volwassenen van 55 tot 75 jaar met overgewicht dronk de helft een halve liter water voor elke hoofdmaaltijd, naast een dieet met minder calorieën. Na twaalf weken waren zij ongeveer twee kilo meer afgevallen dan de groep met alleen het dieet. Dat is onderzoek naar afvallen en niet naar kerstdiners, maar een groot glas water voor u aan tafel gaat kost niets.",
        "en": "Water before meals. In a study of 48 overweight adults aged 55 to 75, half drank half a litre of water before each main meal, alongside a reduced-calorie diet. After twelve weeks they had lost about two kilos more than the group on the diet alone. That is research on weight loss and not on Christmas dinners, but a large glass of water before you sit down costs nothing."
      },
      {
        "nl": "Blijven bewegen, liefst elke dag. Hier is het onderzoek naar de feestdagen zelf dun, maar de redenering uit het eerste deel van dit artikel geldt in december net zo goed: spieren die u blijft gebruiken, levert u niet in. Een wandeling buiten na het eten telt mee, en twee korte krachttrainingen per week zijn beter dan drie weken niets.",
        "en": "Keep moving, preferably every day. Here the research on the holidays themselves is thin, but the reasoning from the first part of this article applies in December just as well: muscles you keep using are muscles you do not give up. A walk outside after dinner counts, and two short strength sessions a week are better than three weeks of nothing."
      },
      {
        "nl": "Wat ik hier niet in de studies vond, is dat u aan tafel moet rekenen of iets moet laten staan. Een feestdag is één dag. De weken eromheen bepalen wat er blijft hangen.",
        "en": "What I did not find in these studies is that you have to count at the table or leave anything on your plate. A feast day is one day. The weeks around it decide what stays."
      },
      {
        "nl": "## Wat dit artikel niet zegt",
        "en": "## What this article does not say"
      },
      {
        "nl": "Het zegt niet dat u spierverlies heeft, en ook niet hoeveel u moet trainen of eten. De cijfers zijn groepsgemiddelden uit onderzoek bij andere mensen dan u. Wilt u weten waar u zelf staat? Het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_spierverlies_feestdagen) geeft in een paar minuten een eerste beeld. Meer over hoe wij trainen leest u bij de [groepslessen](/nl/groepslessen).",
        "en": "It does not say that you are losing muscle, nor how much you should train or eat. The figures are group averages from research in people other than you. More about how we train can be found under [group classes](/en/groepslessen)."
      }
    ],
    "gerelateerdeSlugs": [
      "minimale-effectieve-dosis-krachttraining",
      "eiwitinname-hoeveelheid-timing"
    ],
    "evidenceSlugs": [
      "progressieve-krachttraining-ouderen-fysiek-functioneren"
    ],
    "aanvullendeBronnen": [
      {
        "citaat": "Janssen I, Heymsfield SB, Wang ZM, Ross R. Skeletal muscle mass and distribution in 468 men and women aged 18-88 yr. J Appl Physiol 2000;89(1):81-88.",
        "doi": "10.1152/jappl.2000.89.1.81",
        "pmid": "10904038"
      },
      {
        "citaat": "Cruz-Jentoft AJ, Bahat G, Bauer J, Boirie Y, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing 2019;48(1):16-31.",
        "doi": "10.1093/ageing/afy169",
        "pmid": "30312372"
      },
      {
        "citaat": "Yanovski JA, Yanovski SZ, Sovik KN, Nguyen TT, et al. A prospective study of holiday weight gain. N Engl J Med 2000;342(12):861-867.",
        "doi": "10.1056/NEJM200003233421206",
        "pmid": "10727591"
      },
    {
      "citaat": "Kaviani S, vanDellen M, Cooper JA. Daily Self-Weighing to Prevent Holiday-Associated Weight Gain in Adults. Obesity (Silver Spring) 2019;27(6):908-916.",
      "doi": "10.1002/oby.22454",
      "pmid": "31119881"
    },
    {
      "citaat": "Dennis EA, Dengo AL, Comber DL, Flack KD, et al. Water consumption increases weight loss during a hypocaloric diet intervention in middle-aged and older adults. Obesity (Silver Spring) 2010;18(2):300-307.",
      "doi": "10.1038/oby.2009.235",
      "pmid": "19661958"
    },
    {
      "citaat": "Guerrero-Magaña DE, Urquijo-Ruiz LG, Ruelas-Yanes AL, Martínez-Contreras TJ, et al. Interventions for the prevention of weight gain during festive and holiday periods in children and adults: A systematic review. Obes Rev 2025;26(1):e13836.",
      "doi": "10.1111/obr.13836",
      "pmid": "39275907"
    }
    ],
    "profielCtaUrl": "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_spierverlies_feestdagen",
    "status": "published",
    // Gelezen en akkoord door Roberto op 13-11-2026 ("Ja gelezen en akkoord!"). Cijfers vergeleken met de PubMed-abstracts;
    // de Engelse tekst is alinea voor alinea naast de Nederlandse gelegd.
    "review": {
      "status": "gereviewd",
      "reviewerNaam": "Roberto Djaló",
      "gereviewdOp": "2026-11-13",
      "evidenceGeverifieerd": true,
      "vertalingenGeverifieerd": true,
      "beperkingen": {
        "nl": "De cijfers over spiermassa komen uit één dwarsdoorsnedestudie en zijn groepsgemiddelden. De studies naar de feestdagen zijn klein, vooral Amerikaans, en de zekerheid van het bewijs is zeer laag; het wateronderzoek ging over afvallen bij 55- tot 75-jarigen met overgewicht. Het artikel schrijft geen persoonlijke training, voeding of gewichtsdoel voor.",
        "en": "The figures on muscle mass come from a single cross-sectional study and are group averages. The holiday studies are small, mostly American, and the certainty of the evidence is very low; the water study concerned weight loss in overweight adults aged 55 to 75. The article does not prescribe personal training, nutrition or a weight target."
      },
      "medischeDisclaimer": {
        "nl": "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch-, voedings- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts voordat u met krachttraining begint of uw voeding aanpast, zeker bij een aandoening, medicatiegebruik of een eetprobleem; dagelijks wegen is niet voor iedereen geschikt.",
        "en": "This article is intended solely as general educational information. It is not medical, nutritional or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor before starting strength training or changing your diet, especially if you have a condition, take medication or have a history of disordered eating; daily weighing is not suitable for everyone."
      }
    },
    "gepubliceerdOp": "2026-11-13",
    "laatstBijgewerktOp": "2026-11-13"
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
