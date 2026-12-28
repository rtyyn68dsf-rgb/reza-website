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
  // ---- December 2026 (oorspronkelijk gepland 18-12): krachttraining in een volle agenda. Gepubliceerd 14-12-2026 met akkoord van Roberto. ----
  // Bronnen: alleen de PubMed-abstracts gelezen op 14-12-2026 via E-utilities (Remmert 2026, PMID 43155272; Zhang 2026, PMID 43173202;
  // Pelland 2026, PMID 41343037; Schoenfeld 2019, PMID 30558493). Alle vier staan in de evidence library; auteurs, jaar, tijdschrift en DOI vergeleken met het PubMed-record.
  {
    slug: "krachttraining-volle-agenda-ondernemers",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Krachttraining in een volle agenda: verdeel het werk over de week",
      en: "Strength training in a packed schedule: spread the work across the week",
    },
    samenvatting: {
      nl: "Wie werk, een eigen bedrijf en een gezin combineert, verliest de lange training het eerst. Recent onderzoek naar sets per training, verdeling over de week en het tijdstip laat zien dat er meer speelruimte is dan veel mensen denken.",
      en: "When work, a business and a family all compete for time, the long training session is the first thing to go. Recent research on sets per session, weekly distribution and time of day shows there is more room to manoeuvre than many people assume.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Krachttraining in een volle agenda | REZA Health & Performance",
      en: "Strength training in a packed schedule | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Weinig tijd? Wat onderzoek zegt over sets per training, verdeling over de week en ochtend of avond, plus een plan B voor de week die misloopt.",
      en: "Short on time? What research says about sets per session, spreading training across the week and morning or evening, plus a plan B for the week that goes wrong.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Wie onderneemt, werkt en thuis een gezin heeft, weet meestal wel dat krachttraining de moeite waard is. Het probleem zit zelden in de kennis. Het zit in de agenda. Een training van anderhalf uur op een vaste avond is het eerste wat sneuvelt als een klant belt of een kind ziek thuis zit.",
        en: "If you run a business, hold down a job and have a family at home, you probably already know that strength training is worth it. The problem is rarely knowledge. It is the diary. A ninety-minute session on a fixed evening is the first thing to go when a client calls or a child is home sick.",
      },
      {
        nl: "In ons artikel over [hoe weinig krachttraining genoeg is](/nl/blog/minimale-effectieve-dosis-krachttraining) schreven we dat u klein mag beginnen. Dit artikel gaat over de vraag daarna: als vaststaat hoeveel u ongeveer wilt doen, hoe verdeelt u dat over een week die nooit hetzelfde is? Twee analyses uit 2026 helpen daarbij, samen met eerder onderzoek naar volume en frequentie.",
        en: "In our article on [how little strength training is enough](/en/blog/minimale-effectieve-dosis-krachttraining) we explained that you can start small. This article deals with the next question: once you know roughly how much you want to do, how do you fit it into a week that is never the same twice? Two analyses from 2026 help here, together with earlier research on volume and frequency.",
      },
      {
        nl: "## De week telt, niet de losse training",
        en: "## The week counts, not the single session",
      },
      {
        nl: "Pelland en collega's bundelden 67 studies met samen 2.058 deelnemers in een reeks meta-regressies. Meer sets per week ging samen met meer spiergroei en meer krachttoename, maar met afnemende meeropbrengst. Bij kracht vlakte die opbrengst duidelijk sterker af dan bij spiergroei. De samenvatting staat in onze bibliotheek onder [de dosis-respons van krachttraining](/nl/onderzoeken/dosis-respons-krachttraining-volume-frequentie).",
        en: "Pelland and colleagues pooled 67 studies with a combined 2,058 participants in a series of meta-regressions. More sets per week went with more muscle growth and greater strength gains, but with diminishing returns. For strength, those returns levelled off considerably more than for muscle growth. The summary is in our library under [the resistance training dose response](/en/onderzoeken/dosis-respons-krachttraining-volume-frequentie).",
      },
      {
        nl: "Over hoe vaak per week u traint, liepen de uitkomsten uiteen. Voor spiergroei was vaker trainen niet duidelijk beter: de uitkomst paste bij een verwaarloosbaar effect. Voor kracht nam de winst wel toe met een hogere frequentie, ook daar met afnemende meeropbrengst. Een eerdere meta-analyse van Schoenfeld en collega's uit 2019, met 25 studies, vond bij gelijk wekelijks volume geen significant verschil in spiergroei tussen vaker en minder vaak trainen. Hun conclusie was dat u bij een gegeven volume de frequentie kunt kiezen op basis van persoonlijke voorkeur. Zie [trainingsfrequentie en spiergroei](/nl/onderzoeken/trainingsfrequentie-optimum-hypertrofie).",
        en: "On how often you train each week, the findings diverged. For muscle growth, training more often was not clearly better: the result was compatible with a negligible effect. For strength, gains did rise with higher frequency, again with diminishing returns. An earlier meta-analysis of 25 studies by Schoenfeld and colleagues, published in 2019, found no significant difference in muscle growth between training more or less often when weekly volume was equal. Their conclusion was that, for a given volume, you can choose your frequency based on personal preference. See [training frequency and muscle growth](/en/onderzoeken/trainingsfrequentie-optimum-hypertrofie).",
      },
      {
        nl: "Voor wie weinig ruimte heeft, is dat bruikbaar. Voor spiergroei lijkt vooral het totaal over de week te tellen, en veel minder hoe u dat in stukken knipt.",
        en: "If your time is tight, that is useful to know. For muscle growth it is mainly the weekly total that seems to count, and much less how you cut it into pieces.",
      },
      {
        nl: "## Hoeveel sets in één training nog iets toevoegen",
        en: "## How many sets in one session still add something",
      },
      {
        nl: "Remmert en collega's, deels dezelfde onderzoeksgroep, keken in een systematische review naar sets per training in plaats van per week. Ook daar gaven meer sets meer kracht en meer spiergroei, met afnemende meeropbrengst. De onderzoekers zochten het punt waarna een extra set in dezelfde training geen aantoonbaar groter resultaat meer gaf. Voor kracht lag dat rond 2 directe sets. Voor spiergroei lag het rond 11 sets, waarbij een indirecte set als een halve set meetelde. U vindt dit onderzoek onder [setvolume per training](/nl/onderzoeken/setvolume-per-training-kracht-spiergroei-2026).",
        en: "Remmert and colleagues, partly the same research group, ran a systematic review that looked at sets per session rather than per week. Here too, more sets brought more strength and more muscle growth, with diminishing returns. The researchers looked for the point beyond which one more set in the same session no longer produced a detectably larger result. For strength, that point was around 2 direct sets. For muscle growth it was around 11 sets, with each indirect set counted as half a set. You can find this study under [set volume per session](/en/onderzoeken/setvolume-per-training-kracht-spiergroei-2026).",
      },
      {
        nl: "Een directe set traint precies wat er gemeten werd, bijvoorbeeld een kniebuiging als de kracht in de kniebuiging wordt getest. Een indirecte set raakt dezelfde spieren minder specifiek. Dat een indirecte set als een halve set telt, is een aanname van de onderzoekers en niet vastgesteld. Met een andere waarde schuiven de drempels op. Er waren ook weinig gegevens over zeer veel sets per training. De auteurs vragen zelf om voorzichtigheid bij deze getallen, en die voorzichtigheid nemen wij over.",
        en: "A direct set trains exactly what was measured, for example a squat when squat strength is being tested. An indirect set works the same muscles less specifically. Counting an indirect set as half a set is an assumption by the researchers, not something they established. A different value would move the thresholds. There was also little data on very high numbers of sets per session. The authors themselves urge caution with these figures, and we do the same.",
      },
      {
        nl: "## Wat dat betekent voor een volle agenda",
        en: "## What this means for a packed schedule",
      },
      {
        nl: "Leg de twee analyses naast elkaar en er ontstaat een praktisch beeld. Het weekvolume bepaalt veel. Binnen één training neemt de opbrengst van elke volgende set af, en voor kracht gebeurt dat al na een paar sets. Wie zijn sets over twee of drie kortere trainingen verdeelt, doet er minder op het punt waar ze weinig meer toevoegen. Dat is een afleiding uit deze cijfers en geen uitkomst van een onderzoek: geen van beide analyses heeft korte trainingen bij drukbezette mensen getest.",
        en: "Put the two analyses side by side and a practical picture emerges. Weekly volume matters a great deal. Within a single session each additional set returns less, and for strength that happens after only a few sets. If you spread your sets over two or three shorter sessions, fewer of them land at the point where they add little. That is an inference from these figures, not a research finding: neither analysis tested short sessions in busy people.",
      },
      {
        nl: "Een voorbeeld ter illustratie, geen voorschrift. Stel dat u voor kracht zes sets per week van dezelfde beenoefening doet. In één lange training liggen vier daarvan voorbij het punt dat Remmert en collega's vonden. Verdeeld over drie korte trainingen van twee sets blijft elke training rond dat punt. Voor spiergroei ligt het omslagpunt veel hoger, rond 11 sets, dus daar maakt de verdeling binnen een gewone week minder uit.",
        en: "An illustration, not a prescription. Suppose you do six sets a week of the same leg exercise with strength as your goal. In one long session, four of those sets fall beyond the point Remmert and colleagues identified. Split across three short sessions of two sets, each session stays around that point. For muscle growth the turning point is much higher, at around 11 sets, so the split within an ordinary week matters less there.",
      },
      {
        nl: "Een korte training heeft nog een voordeel dat niet in deze studies staat: hij past tussen twee afspraken, en u hoeft er geen avond voor vrij te maken.",
        en: "A short session has another advantage that is not in these studies: it fits between two appointments, and you do not have to clear an evening for it.",
      },
      {
        nl: "## Ochtend of avond maakt weinig uit",
        en: "## Morning or evening makes little difference",
      },
      {
        nl: "Dan het tijdstip. Er gaan verhalen rond dat trainen voor het ontbijt beter is, of juist 's avonds. Zhang en collega's bundelden 21 trials met samen 737 deelnemers met overgewicht of obesitas. Trainen in de ochtend verschilde niet significant van trainen later op de dag. Alleen in verkennende deelanalyses van duurtraining zagen ze kleine verschillen, in beide richtingen: de ochtend voor cholesterol, de avond voor de onderdruk. Nuchter trainen verlaagde de triglyceriden, een bloedvet, iets meer dan trainen na het eten. Dat resultaat hield geen stand in de gevoeligheidsanalyses en de zekerheid van het bewijs was laag. De auteurs vinden het bewijs onvoldoende om een bepaald tijdstip aan te raden. Zie [het tijdstip van trainen](/nl/onderzoeken/tijdstip-van-trainen-overgewicht-2026).",
        en: "Then there is the time of day. You will hear that training before breakfast is better, or that the evening is. Zhang and colleagues pooled 21 trials with a combined 737 participants living with overweight or obesity. Morning training did not differ significantly from training later in the day. Only in exploratory subgroup analyses of aerobic exercise did they see small differences, pointing both ways: mornings for cholesterol, evenings for diastolic blood pressure. Fasted exercise lowered triglycerides, a type of blood fat, slightly more than exercise after eating. That result did not hold up in sensitivity analyses and the certainty of the evidence was low. The authors consider the evidence insufficient to recommend any particular time of day. See [the timing of exercise](/en/onderzoeken/tijdstip-van-trainen-overgewicht-2026).",
      },
      {
        nl: "Twee kanttekeningen. Het onderzoek ging over mensen met overgewicht of obesitas, en over lichaamssamenstelling en hart- en stofwisselingswaarden, niet over kracht of spiergroei. Voor kracht zegt deze analyse dus niets. Wat ze wel geeft, is ruimte: er is geen goed bewijs dat u een vast uur moet afdwingen. Lukt de ochtend niet, dan is er op grond van dit onderzoek geen reden om de avond als tweede keus te zien. Heeft u een vast moment dat werkt, houd het dan vast. Waarom, leest u in ons artikel over [gewoontes vormen](/nl/blog/gewoontes-vormen-voor-consistentie).",
        en: "Two caveats. The research concerned people with overweight or obesity, and its outcomes were body composition and cardiometabolic markers, not strength or muscle growth. On strength, this analysis says nothing. What it does give you is latitude: there is no good evidence that you need to force a fixed hour. If the morning does not work, this research gives no reason to treat the evening as second best. If you already have a fixed time that works, keep it. Our article on [forming habits](/en/blog/gewoontes-vormen-voor-consistentie) explains why.",
      },
      {
        nl: "## Een moment dat van u is",
        en: "## A moment that is yours",
      },
      {
        nl: "Voor mij is dat moment de vroege ochtend. Elke dag sta ik tussen kwart over vijf en zes uur in de gym, voordat mijn dames wakker zijn, het werk begint en kantoor aan mij trekt. In die drie kwartier hoeft de buitenwereld even niets van mij. De uren daarna voel ik me fris genoeg om goed door te werken, en de dag is al van mij voordat hij voor een ander begint.",
        en: "For me, that moment is early morning. Every day I am in the gym between a quarter past five and six, before my girls wake up, before work starts and before the office starts pulling at me. For those forty-five minutes the outside world wants nothing from me. In the hours after, I feel fresh enough to work well, and the day is already mine before it belongs to anyone else.",
      },
      {
        nl: "Dat is mijn ervaring, geen uitkomst van onderzoek, en de vroege ochtend is niet voor iedereen het juiste moment. Het onderzoek hierboven laat juist zien dat het tijdstip weinig uitmaakt. Kies daarom een moment in de dag dat van u is: een tijd waarop niemand iets van u hoeft. Of dat nu vroeg in de ochtend is, in de lunchpauze of als de kinderen in bed liggen.",
        en: "That is my experience, not a research finding, and early morning is not the right time for everyone. The research above shows that the time of day matters little. So choose a moment in your day that is yours: a time when nobody needs anything from you. Whether that is early in the morning, at lunchtime or once the children are in bed.",
      },
      {
        nl: "## Een plan B voor de week die misloopt",
        en: "## A plan B for the week that goes wrong",
      },
      {
        nl: "Iedereen met een eigen bedrijf kent de week waarin alles tegelijk komt. Dat een verkorte training dan beter is dan niets, schreven we al in het artikel over de minimale dosis. De vraag is wat u in die korte training houdt, en daar helpen de cijfers hierboven.",
        en: "Anyone who runs a business knows the week when everything arrives at once. We already noted in the article on the minimum dose that a shortened session beats none at all. The question is what to keep in that short session, and this is where the figures above help.",
      },
      {
        nl: "Bepaal op een rustig moment wat de kern van elke training is: de eerste sets van de belangrijkste oefeningen. Omdat de opbrengst per training afneemt naarmate er sets bij komen, leveren juist de eerste sets relatief het meest op. Wat erna komt, kan in een krappe week vervallen. Ook dat is een afleiding en geen geteste aanpak.",
        en: "Decide at a calm moment what the core of each session is: the first sets of the most important exercises. Because returns within a session shrink as sets are added, it is precisely those first sets that deliver the most, relatively speaking. What comes after can be dropped in a tight week. That too is an inference, not a tested approach.",
      },
      {
        nl: "Valt een training uit, dan hoeft u de gemiste sets niet allemaal in de volgende training te proppen. Voor spiergroei telde in het onderzoek vooral het weekvolume en maakte de frequentie bij gelijk volume weinig uit. U kunt ze dus over de resterende trainingen van die week verdelen. Een training die 's ochtends niet lukt, kan 's avonds. En lukt het een hele week niet, dan pakt u de week erna het plan op dat er al lag.",
        en: "If a session falls through, there is no need to cram all the missed sets into the next one. For muscle growth, the research found that weekly volume mattered most and that frequency made little difference when volume was equal. So you can spread those sets over the remaining sessions that week. A session that does not happen in the morning can happen in the evening. And if a whole week is lost, you pick up the plan you already had the week after.",
      },
      {
        nl: "Schrijf dat plan B op voordat u het nodig heeft. In een volle week is er weinig ruimte om opnieuw na te denken over wat er moet.",
        en: "Write that plan B down before you need it. In a full week there is little room to think again about what has to be done.",
      },
      {
        nl: "## Voor wie dit onderzoek geldt",
        en: "## Who this research applies to",
      },
      {
        nl: "De deelnemers in de analyse van Pelland en collega's waren gemiddeld 25 jaar en voor 79 procent man. Het abstract van Remmert en collega's noemt geen leeftijden en geen aantallen deelnemers. Zhang en collega's onderzochten mensen met overgewicht of obesitas, en ook het abstract van Schoenfeld en collega's noemt geen leeftijden. Voor iemand tussen de 40 en 70 zijn dit dus aanwijzingen en geen direct bewijs. Het zijn bovendien groepsgemiddelden. Onderzoek bij 60-plussers bespraken we in het artikel over de minimale dosis.",
        en: "Participants in the analysis by Pelland and colleagues averaged 25 years of age, and 79 percent were men. The abstract by Remmert and colleagues reports neither ages nor participant numbers. Zhang and colleagues studied people with overweight or obesity, and the abstract by Schoenfeld and colleagues does not report ages either. For someone between 40 and 70 these are therefore pointers, not direct evidence. They are also group averages. We covered research in people over 60 in the article on the minimum dose.",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Heeft u een hart- of vaatziekte, een te hoge bloeddruk, gewrichts- of rugklachten of een blessure, of gebruikt u medicatie? Overleg dan met uw arts of fysiotherapeut voordat u met krachttraining begint of uw schema verandert. Wilt u vaker op een nuchtere maag trainen en heeft u diabetes of gebruikt u medicijnen die uw bloedsuiker beïnvloeden, bespreek dat dan eerst met uw arts.",
        en: "Do you have a heart or vascular condition, high blood pressure, joint or back complaints or an injury, or do you take medication? Then talk to your doctor or physiotherapist before you start strength training or change your routine. If you are thinking of training on an empty stomach more often and you have diabetes or take medication that affects your blood sugar, discuss it with your doctor first.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en naar een schema dat in uw week past. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_volle_agenda). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and at a routine that fits your week. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["minimale-effectieve-dosis-krachttraining", "gewoontes-vormen-voor-consistentie"],
    evidenceSlugs: [
      "setvolume-per-training-kracht-spiergroei-2026",
      "tijdstip-van-trainen-overgewicht-2026",
      "dosis-respons-krachttraining-volume-frequentie",
      "trainingsfrequentie-optimum-hypertrofie",
    ],
    aanvullendeBronnen: [],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_volle_agenda",
    status: "published",
    // Gepubliceerd 14-12-2026 op verzoek en met akkoord van Roberto Djaló in de sessie ("Akkoord op alle vier. Ik wil ze alle vier nu LIVE").
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-14",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De analyses over volume en frequentie gingen grotendeels over jonge volwassenen of noemen geen leeftijd; het onderzoek naar het tijdstip ging over mensen met overgewicht of obesitas en over stofwisselingsuitkomsten, niet over kracht. De drempels per training hangen af van een niet vastgestelde rekenregel voor indirecte sets. Het verdelen over korte trainingen is een afleiding, geen geteste aanpak. Het artikel schrijft geen persoonlijk schema voor.",
        en: "The analyses on volume and frequency mostly involved young adults or report no age; the research on timing involved people with overweight or obesity and metabolic outcomes, not strength. The per-session thresholds depend on an unvalidated rule for counting indirect sets. Spreading training over short sessions is an inference, not a tested approach. The article does not prescribe a personal programme.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u met krachttraining begint of uw training aanpast, zeker bij gewrichts- of rugklachten, een blessure, een hart- of vaatziekte, een te hoge bloeddruk, diabetes of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or physiotherapist before starting strength training or changing your training, especially if you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure, diabetes or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-14",
    laatstBijgewerktOp: "2026-12-14",
  },
  // ---- December 2026 (oorspronkelijk gepland 22-12): twee weken minder trainen. Gepubliceerd 14-12-2026 met akkoord van Roberto. ----
  // December 2026: Training, korte trainingspauze in de feestdagen. Bronnen: alleen de PubMed-abstracts gelezen op 14-12-2026
  // (Bosquet 2013, Hwang 2017, Ogasawara 2011 en 2013, Grgic 2022, Yang 2022, Spiering 2021, Sharples 2023, Rahmati 2022, Borde 2015);
  // auteurs, jaargang, nummer en pagina's van de citaten zijn vergeleken met het PubMed-record.
  {
    "slug": "twee-weken-minder-trainen-wat-verliest-u",
    "categorie": {
      "nl": "Training",
      "en": "Training"
    },
    "titel": {
      "nl": "Twee weken minder trainen in december: wat verliest u echt?",
      "en": "Training less for two weeks in December: what do you actually lose?"
    },
    "samenvatting": {
      "nl": "Een korte trainingspauze liet in kleine studies geen aantoonbare daling in kracht zien; langer stoppen kost wel. Wat meta-analyses zeggen over stoppen, en hoe weinig training nodig is om vast te houden wat u heeft.",
      "en": "In small studies a short training break showed no measurable drop in strength; stopping for longer does cost you. What meta-analyses say about stopping, and how little training it takes to hold on to what you have."
    },
    "auteur": {
      "naam": "Roberto",
      "rol": {
        "nl": "Oprichter, REZA Health & Performance",
        "en": "Founder, REZA Health & Performance"
      }
    },
    "seoTitle": {
      "nl": "Twee weken minder trainen: wat verliest u? | REZA Health & Performance",
      "en": "Two weeks of less training: what do you lose? | REZA Health & Performance"
    },
    "seoDescription": {
      "nl": "Wat kost een trainingspauze in december aan kracht en spiermassa, en hoe weinig training is genoeg om het vast te houden? Wat het onderzoek laat zien.",
      "en": "What does a December training break cost in strength and muscle, and how little training is enough to keep it? What the research shows, and what it does not."
    },
    "ogImage": "/og/reza-og-nl.png",
    "inhoud": [
      {
        "nl": "In december schuift de training vaak naar achteren. Er zijn etentjes, het werk moet voor de jaarwisseling af, de kinderen zijn thuis en de sportschool heeft andere openingstijden. Voor veel mensen worden het een of twee weken waarin ze minder trainen, of helemaal niet.",
        "en": "In December, training often slides down the list. There are dinners, work has to be wrapped up before the new year, the children are home and the gym keeps different hours. For many people that adds up to a week or two of training less, or not at all."
      },
      {
        "nl": "Dan rijst de vraag of u daarmee kwijtraakt wat u het afgelopen jaar heeft opgebouwd. Het onderzoek geeft een geruststellend antwoord, maar geen vrijblijvend.",
        "en": "Which raises the question of whether you lose what you built up over the past year. The research gives a reassuring answer, though not a free pass."
      },
      {
        "nl": "Over de feestdagen zelf, het eten en de weegschaal schreven we al in [Ik word 33](/nl/blog/spierverlies-begint-rond-dertig-feestdagen). Dit artikel gaat alleen over de training: wat een korte pauze kost en hoe weinig nodig is om vast te houden wat u heeft.",
        "en": "We already wrote about the holidays themselves, the food and the scales in [I am turning 33](/en/blog/spierverlies-begint-rond-dertig-feestdagen). This article is only about training: what a short break costs, and how little it takes to hold on to what you have."
      },
      {
        "nl": "## Wat stoppen kost",
        "en": "## What stopping costs"
      },
      {
        "nl": "De grootste analyse over dit onderwerp is een meta-analyse van Bosquet en collega's uit 2013. Zij bundelden 103 studies waarin mensen stopten met krachttraining. Het stoppen ging ten koste van elke gemeten vorm van spierkracht, van maximale kracht tot explosief vermogen. Hoe langer de pauze duurde, hoe groter het verlies.",
        "en": "The largest analysis on this question is a 2013 meta-analysis by Bosquet and colleagues. They pooled 103 studies in which people stopped strength training. Stopping took its toll on every type of muscular strength that was measured, from maximal strength to explosive power. The longer the break, the bigger the loss."
      },
      {
        "nl": "Twee groepen leverden meer in. Bij mensen ouder dan 65 was het effect groter. Ook mensen die verder weinig actief waren, verloren meer maximale kracht en explosief vermogen dan recreatieve sporters. De samenvatting noemt geen termijn in weken waarna het verlies begint. Voor een vraag over twee weken moeten we dus naar kleinere studies kijken.",
        "en": "Two groups lost more. In people over 65 the effect was larger. People who were otherwise inactive also lost more maximal strength and explosive power than recreational athletes. The abstract gives no number of weeks after which the decline sets in. For a question about two weeks, then, we have to look at smaller studies."
      },
      {
        "nl": "## Twee tot drie weken pauze",
        "en": "## A break of two to three weeks"
      },
      {
        "nl": "Die studies bestaan, maar ze zijn klein en gaan over jonge mannen. In een gerandomiseerde studie van Hwang en collega's uit 2017 trainden twintig mannen van rond de 21 jaar met trainingservaring vier weken, stopten twee weken en trainden daarna weer vier weken. Het onderzoek ging eigenlijk over een eiwitsupplement, maar de uitkomst over de pauze is het noemen waard: hun beenperskracht nam na de twee weken rust niet af.",
        "en": "Those studies exist, but they are small and involve young men. In a 2017 randomised study by Hwang and colleagues, twenty trained men of around 21 trained for four weeks, stopped for two weeks and then trained for another four. The study was really about a protein supplement, but its finding on the break is worth noting: their leg press strength did not drop after the two weeks off."
      },
      {
        "nl": "Ogasawara en collega's lieten in 2011 vijftien jonge mannen die nog niet trainden bankdrukken. De ene groep trainde vijftien weken door, de andere stopte na zes weken voor drie weken. Na die drie weken waren spieromvang en maximale kracht niet aantoonbaar gedaald, en na vijftien weken was de winst in beide groepen vergelijkbaar. In een vervolgstudie uit 2013 met veertien jonge mannen wisselden zes weken training en drie weken pauze elkaar af. Na 24 weken waren spieromvang en kracht net zo toegenomen als in de groep die steeds doortrainde.",
        "en": "In 2011, Ogasawara and colleagues had fifteen young men who did not yet train do the bench press. One group trained for fifteen weeks straight; the other stopped for three weeks after the first six. After those three weeks, muscle size and maximal strength had not dropped measurably, and after fifteen weeks the gains in both groups were similar. In a 2013 follow-up with fourteen young men, six weeks of training alternated with three weeks off. After 24 weeks, muscle size and strength had increased as much as in the group that trained without a break."
      },
      {
        "nl": "Dit zijn kleine studies bij jonge mannen, twee ervan met maar één oefening. Voor iemand van 55 bewijzen ze niets. Ze laten wel zien dat een pauze van twee of drie weken in deze groepen geen aantoonbare daling gaf.",
        "en": "These are small studies in young men, two of them using a single exercise. For someone of 55 they prove nothing. What they do show is that a break of two or three weeks produced no measurable decline in these groups."
      },
      {
        "nl": "## Oudere volwassenen en langere pauzes",
        "en": "## Older adults and longer breaks"
      },
      {
        "nl": "Voor oudere volwassenen bundelde Grgic in 2022 zes studies naar spieromvang. Na negen tot 24 weken training waren de spieren gegroeid; na het stoppen namen ze weer af. Bij een pauze van 12 tot 24 weken was die afname niet significant, bij 31 tot 52 weken wel. De auteur concludeert dat het verlies waarschijnlijk samenhangt met de duur van de pauze, en dat het precieze verloop in de tijd nog moet worden onderzocht.",
        "en": "For older adults, Grgic pooled six studies on muscle size in 2022. After nine to 24 weeks of training the muscles had grown; after stopping they shrank again. With a break of 12 to 24 weeks that decrease was not significant; with 31 to 52 weeks it was. The author concludes that the loss is probably linked to how long the break lasts, and that the exact time course still needs to be studied."
      },
      {
        "nl": "Yang en collega's keken in 2022 naar vijftien gerandomiseerde studies met 383 mensen van middelbare en oudere leeftijd, en naar hun beenkracht. Wie korter dan 24 weken had getraind en daarna niet langer stopte dan de trainingsperiode, hield de winst vast, maar alleen na zware training. Was de pauze langer dan de trainingsperiode, dan bleef de winst ook na zware training niet behouden. Wie 24 weken of langer had getraind, hield de winst vast, ook na een pauze die even lang of langer duurde en ook na training met een gemiddelde of lichte intensiteit.",
        "en": "In 2022, Yang and colleagues looked at fifteen randomised trials involving 383 middle-aged and older people, and at their leg strength. Those who had trained for less than 24 weeks and then stopped for no longer than they had trained kept their gains, but only after high-intensity training. When the break was longer than the training period, the gains were not maintained, even after high-intensity training. Those who had trained for 24 weeks or more kept their gains, even after a break as long as or longer than the training period, and even after moderate or low-intensity training."
      },
      {
        "nl": "Wie het hele jaar heeft getraind, zet twee weken in december dus af tegen maanden opbouw. Dat is mijn optelsom van deze studies, geen uitkomst die iemand precies zo heeft gemeten.",
        "en": "If you have trained all year, two weeks in December sit against months of build-up. That is my reading of these studies taken together, not a result anyone has measured in exactly that form."
      },
      {
        "nl": "## Hoe weinig genoeg is om vast te houden",
        "en": "## How little is enough to hold on"
      },
      {
        "nl": "Kunt u wel iets doen, maar minder dan normaal? Spiering en collega's schreven in 2021 een kort overzichtsartikel, geen systematische review, over de kleinste hoeveelheid training die nodig is om prestaties te behouden. Ze beginnen bij iets herkenbaars: bijna iedereen die sport, heeft periodes waarin de tijd ontbreekt door persoonlijke, familie- of werkverplichtingen.",
        "en": "What if you can do something, just less than usual? In 2021, Spiering and colleagues wrote a brief narrative review, not a systematic one, on the smallest amount of training needed to maintain performance. They start from something familiar: almost everyone who exercises has periods when personal, family or work commitments leave little time."
      },
      {
        "nl": "Hun samenvatting: kracht en spieromvang bleven, in elk geval bij jongere mensen, tot 32 weken behouden met één krachttraining per week en één set per oefening, zolang de relatieve belasting gelijk bleef. Bij ouderen kan het voor spieromvang nodig zijn om tot twee keer per week te trainen, met twee tot drie sets per oefening, opnieuw met dezelfde belasting. De auteurs noemen de intensiteit de belangrijkste factor. Frequentie en volume kunnen flink omlaag; de zwaarte van de training moet blijven.",
        "en": "Their summary: strength and muscle size were maintained for up to 32 weeks, at least in younger people, with a single strength session a week and one set per exercise, as long as the relative load stayed the same. In older people, maintaining muscle size may take up to two sessions a week with two to three sets per exercise, again at the same load. The authors single out intensity as the key factor. Frequency and volume can come down a long way; how hard the training is should stay."
      },
      {
        "nl": "Die twee keer per week met twee tot drie sets komt ook terug in een meta-analyse over het opbouwen van kracht bij gezonde 65-plussers, met de kanttekening dat de onderliggende studies van lage kwaliteit waren. U vindt die in onze bibliotheek onder [dosis-respons bij oudere volwassenen](/nl/onderzoeken/dosis-respons-krachttraining-gezonde-oudere-volwassenen). Hoe klein u kunt beginnen, leest u in ons artikel over [hoe weinig krachttraining genoeg is](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        "en": "Those two sessions a week with two to three sets also appear in a meta-analysis on building strength in healthy adults over 65, with the caveat that the underlying studies were of low quality. You can find it in our library under [dose-response in older adults](/en/onderzoeken/dosis-respons-krachttraining-gezonde-oudere-volwassenen). How small you can start is covered in our article on [how little strength training is enough](/en/blog/minimale-effectieve-dosis-krachttraining)."
      },
      {
        "nl": "## Wat dit kan betekenen voor december",
        "en": "## What this can mean for December"
      },
      {
        "nl": "Vertaald naar een volle decemberweek: één korte training met een paar grote oefeningen, op het gewicht dat u gewend bent, past bij wat het overzicht van Spiering beschrijft. Minder sets en minder dagen zijn daarin niet het probleem. Wat de auteurs wel benadrukken, is dat de zwaarte gelijk blijft.",
        "en": "Translated to a busy week in December: one short session with a few big exercises, at the weight you are used to, fits what the Spiering review describes. Fewer sets and fewer days are not the issue there. What the authors do stress is keeping the load the same."
      },
      {
        "nl": "Lukt ook dat niet, dan wijzen de kleine studies hierboven erop dat een pauze van twee weken weinig meetbaar verlies geeft, al gaan ze over jonge mannen. Het belangrijkste is dan dat de pauze een pauze blijft. Over het weer oppakken van een vaste routine schreven we in [gewoontes vormen](/nl/blog/gewoontes-vormen-voor-consistentie).",
        "en": "If even that does not work out, the small studies above suggest that a two-week break leads to little measurable loss, although they involve young men. What matters most then is that the break stays a break. We wrote about getting back into a fixed routine in [building habits](/en/blog/gewoontes-vormen-voor-consistentie)."
      },
      {
        "nl": "## Onthouden spieren eerdere training?",
        "en": "## Do muscles remember earlier training?"
      },
      {
        "nl": "Daar lijkt het op. Sharples en Turner beschrijven in een overzichtsartikel uit 2023, geen systematische review, onderzoek waaruit blijkt dat spierweefsel door eerdere training kan worden 'voorbereid', zodat het later beter reageert op opnieuw trainen, ook na een flinke periode zonder training. In de studie van Ogasawara uit 2011 groeiden de spieren na de pauze van drie weken net zo goed als in de eerste trainingsperiode.",
        "en": "It looks that way. In a 2023 narrative review, not a systematic one, Sharples and Turner describe research showing that muscle tissue can be 'primed' by earlier training, so that it responds better to retraining later, even after a substantial period without exercise. In the 2011 Ogasawara study, the muscles grew as well after the three-week break as they had in the first training phase."
      },
      {
        "nl": "Hoe dat geheugen werkt, is nog niet duidelijk. Een veelgenoemde verklaring is dat spiercellen de extra celkernen die ze bij training aanmaken blijvend bewaren. Een meta-analyse van Rahmati en collega's uit 2022 vond dat bij mensen niet terug: bij spierafname en met het ouder worden gingen celkernen verloren. De auteurs denken dat andere mechanismen, zoals epigenetische veranderingen in hoe genen worden afgelezen, een grotere rol spelen.",
        "en": "How this memory works is not yet clear. A popular explanation is that muscle cells permanently keep the extra nuclei they gain through training. A 2022 meta-analysis by Rahmati and colleagues did not find that in humans: nuclei were lost when muscle shrank and with ageing. The authors suggest that other mechanisms, such as epigenetic changes in how genes are read, play a bigger role."
      },
      {
        "nl": "## Wat dit artikel niet zegt",
        "en": "## What this article does not say"
      },
      {
        "nl": "Het zegt niet dat een pauze voor iedereen onschuldig is. De studies over korte pauzes gingen over jonge mannen, en volgens de meta-analyse van Bosquet verliezen 65-plussers bij stoppen meer. Gedwongen rust door ziekte, een operatie of bedrust is een andere situatie, die hier niet is besproken. En het zijn groepsgemiddelden: hoe het bij u uitpakt, hangt onder meer af van hoe lang en hoe zwaar u trainde.",
        "en": "It does not say that a break is harmless for everyone. The studies on short breaks involved young men, and according to the Bosquet meta-analysis people over 65 lose more when they stop. Enforced rest because of illness, surgery or bed rest is a different situation that is not covered here. And these are group averages: how it works out for you depends, among other things, on how long and how hard you had been training."
      },
      {
        "nl": "## Wanneer u beter eerst overlegt",
        "en": "## When to check first"
      },
      {
        "nl": "Pakt u de training weer op na ziekte, een blessure of een operatie, heeft u een hart- of vaatziekte of een te hoge bloeddruk, of gebruikt u medicatie? Overleg dan met uw arts of fysiotherapeut voordat u de belasting weer opvoert. Een uitkomst bij onderzochte groepen zegt niets over uw situatie.",
        "en": "Are you returning to training after illness, an injury or surgery, do you have a heart or vascular condition or high blood pressure, or do you take medication? Then talk to your doctor or physiotherapist before you increase your loading again. A result in the groups studied says nothing about your situation."
      },
      {
        "nl": "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en naar hoe u na een drukke periode weer opbouwt. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_trainingspauze). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        "en": "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and at how you build back up after a busy period. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training)."
      }
    ],
    "gerelateerdeSlugs": [
      "spierverlies-begint-rond-dertig-feestdagen",
      "minimale-effectieve-dosis-krachttraining"
    ],
    "evidenceSlugs": [
      "dosis-respons-krachttraining-gezonde-oudere-volwassenen"
    ],
    "aanvullendeBronnen": [
      {
        "citaat": "Bosquet L, Berryman N, Dupuy O, Mekary S, et al. Effect of training cessation on muscular performance: a meta-analysis. Scand J Med Sci Sports 2013;23(3):e140-e149.",
        "doi": "10.1111/sms.12047",
        "pmid": "23347054"
      },
      {
        "citaat": "Hwang PS, Andre TL, McKinley-Barnard SK, Morales Marroquín FE, et al. Resistance Training-Induced Elevations in Muscular Strength in Trained Men Are Maintained After 2 Weeks of Detraining and Not Differentially Affected by Whey Protein Supplementation. J Strength Cond Res 2017;31(4):869-881.",
        "doi": "10.1519/JSC.0000000000001807",
        "pmid": "28328712"
      },
      {
        "citaat": "Ogasawara R, Yasuda T, Sakamaki M, Ozaki H, Abe T. Effects of periodic and continued resistance training on muscle CSA and strength in previously untrained men. Clin Physiol Funct Imaging 2011;31(5):399-404.",
        "doi": "10.1111/j.1475-097X.2011.01031.x",
        "pmid": "21771261"
      },
      {
        "citaat": "Ogasawara R, Yasuda T, Ishii N, Abe T. Comparison of muscle hypertrophy following 6-month of continuous and periodic strength training. Eur J Appl Physiol 2013;113(4):975-985.",
        "doi": "10.1007/s00421-012-2511-9",
        "pmid": "23053130"
      },
      {
        "citaat": "Grgic J. Use It or Lose It? A Meta-Analysis on the Effects of Resistance Training Cessation (Detraining) on Muscle Size in Older Adults. Int J Environ Res Public Health 2022;19(21):14048.",
        "doi": "10.3390/ijerph192114048",
        "pmid": "36360927"
      },
      {
        "citaat": "Yang Y, Chen SC, Chen CN, Hsu CW, et al. Training Session and Detraining Duration Affect Lower Limb Muscle Strength Maintenance in Middle-Aged and Older Adults: A Systematic Review and Meta-Analysis. J Aging Phys Act 2022;30(3):552-566.",
        "doi": "10.1123/japa.2020-0493",
        "pmid": "34510028"
      },
      {
        "citaat": "Spiering BA, Mujika I, Sharp MA, Foulis SA. Maintaining Physical Performance: The Minimal Dose of Exercise Needed to Preserve Endurance and Strength Over Time. J Strength Cond Res 2021;35(5):1449-1458.",
        "doi": "10.1519/JSC.0000000000003964",
        "pmid": "33629972"
      },
      {
        "citaat": "Sharples AP, Turner DC. Skeletal muscle memory. Am J Physiol Cell Physiol 2023;324(6):C1274-C1294.",
        "doi": "10.1152/ajpcell.00099.2023",
        "pmid": "37154489"
      },
      {
        "citaat": "Rahmati M, McCarthy JJ, Malakoutinia F. Myonuclear permanence in skeletal muscle memory: a systematic review and meta-analysis of human and animal studies. J Cachexia Sarcopenia Muscle 2022;13(5):2276-2297.",
        "doi": "10.1002/jcsm.13043",
        "pmid": "35961635"
      }
    ],
    "profielCtaUrl": "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_trainingspauze",
    status: "published",
    // Gepubliceerd 14-12-2026 op verzoek en met akkoord van Roberto Djaló in de sessie ("Akkoord op alle vier. Ik wil ze alle vier nu LIVE").
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-14",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "Korte pauzes van een tot twee weken zijn alleen onderzocht in kleine groepen jonge mannen; de meta-analyses gaan over langere pauzes en geven groepsgemiddelden. De samenvattingen noemen geen aparte uitkomsten voor mensen van 40 tot 70 jaar. Het artikel schrijft geen persoonlijke trainingsdosis voor.",
        en: "Short breaks of one to two weeks have only been studied in small groups of young men; the meta-analyses cover longer breaks and report group averages. The abstracts report no separate results for people aged 40 to 70. The article does not prescribe a personal training dose.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u met krachttraining begint of uw training aanpast, zeker bij gewrichts- of rugklachten, een blessure, een hart- of vaatziekte, een te hoge bloeddruk, diabetes of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or physiotherapist before starting strength training or changing your training, especially if you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure, diabetes or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-14",
    laatstBijgewerktOp: "2026-12-14"
  },
  // ---- December 2026 (oorspronkelijk gepland 29-12): goede voornemens. Gepubliceerd 14-12-2026 met akkoord van Roberto. ----
  // Bronnen: alleen de PubMed-abstracts gelezen op 14-12-2026 (Norcross 2002, Oscarsson 2020, Peng 2022, Lin 2022, Kompf 2020, Michie 2009, French 2014, plus Ma 2023 uit de bibliotheek);
  // auteurs, jaargang, nummer en pagina's van de citaten zijn vergeleken met het PubMed-record. Concept: gaat pas live na lezing door Roberto via de PR.
  {
    slug: "goede-voornemens-die-januari-overleven",
    categorie: { nl: "Gedrag & Gewoontes", en: "Behaviour & Habits" },
    titel: {
      nl: "Goede voornemens die januari overleven",
      en: "New Year's resolutions that outlast January",
    },
    samenvatting: {
      nl: "Een voornemen om meer te bewegen is niet zinloos, maar de manier waarop u het opschrijft lijkt ertoe te doen. Wat onderzoek zegt over iets gaan doen in plaats van iets laten, over als-dan-plannen en over bijhouden, en waar dat onderzoek ophoudt.",
      en: "A resolution to be more active is not pointless, but the way you write it down seems to matter. What research says about aiming to do something rather than avoid something, about if-then plans and about keeping track, and where that research stops.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Goede voornemens die januari overleven | REZA Health & Performance",
      en: "New Year's resolutions that outlast January | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Iets gaan doen werkt vaker dan iets laten, en een plan voor wanneer en waar helpt. Wat onderzoek zegt over voornemens rond bewegen, en wat niet.",
      en: "Aiming to do something works more often than aiming to avoid something, and a plan for when and where helps. What research says about exercise resolutions.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Een voornemen voor het nieuwe jaar maakt u meestal op een rustige avond tussen kerst en oud en nieuw. Dan lijkt drie keer per week trainen goed te doen. In de tweede week van januari is de agenda weer vol, ligt er werk dat af moet en staat er een ouderavond op school. Het voornemen was niet verkeerd. Het was alleen gemaakt voor een week die zelden bestaat.",
        en: "Most people make a New Year's resolution on a quiet evening somewhere between Christmas and New Year's Eve. On that evening, training three times a week looks perfectly doable. By the second week of January the diary is full again, there is work that has to be finished and one of the children has a parents' evening. The resolution was not wrong. It was simply made for a week that rarely exists.",
      },
      {
        nl: "Dit artikel gaat niet over discipline. Het gaat over hoe u een voornemen rond bewegen opschrijft, zodat het een drukke week aankan. Daar is meer onderzoek naar dan u misschien verwacht, al is niet al dat onderzoek even stevig.",
        en: "This article is not about discipline. It is about how you write down a resolution to be more active so that it can survive a busy week. There is more research on this than you might expect, although not all of it is equally solid.",
      },
      {
        nl: "## Heeft een goed voornemen zin?",
        en: "## Is a resolution worth making?",
      },
      {
        nl: "Norcross en collega's volgden 159 mensen met een goed voornemen voor het nieuwe jaar een half jaar lang, en daarnaast 123 vergelijkbare mensen die ook iets wilden veranderen maar daar later mee wilden beginnen. Afvallen, beginnen met een trainingsprogramma en stoppen met roken waren de meest gekozen doelen. Na zes maanden was het 46 procent van de mensen met een voornemen zonder onderbreking gelukt. Bij de mensen zonder voornemen was dat 4 procent. Wie vóór 1 januari al vertrouwen had in eigen kunnen, wist hoe hij het moest aanpakken en er klaar voor was, had meer kans van slagen.",
        en: "Norcross and colleagues followed 159 people with a New Year's resolution for six months, alongside 123 comparable people who also wanted to change something but planned to start later. Losing weight, starting an exercise programme and quitting smoking were the most common goals. After six months, 46 percent of those with a resolution had succeeded without interruption, compared with 4 percent of those without one. People who, before 1 January, already felt confident they could do it, knew how they would go about it and felt ready, were more likely to succeed.",
      },
      {
        nl: "Dat is één kleine studie uit 2002, met telefonische interviews en uitkomsten die de deelnemers zelf rapporteerden. De twee groepen leken op elkaar in achtergrond en doelen, maar ze waren niet door loting ingedeeld. Het zegt dus niet dat de jaarwisseling het verschil maakte.",
        en: "This is one small study from 2002, based on telephone interviews and on outcomes the participants reported themselves. The two groups were similar in background and goals, but they were not assigned at random. So it does not show that the turn of the year made the difference.",
      },
      {
        nl: "Een grotere studie verscheen in 2020. Oscarsson en collega's lieten 1.066 mensen uit het algemene publiek zelf een voornemen formuleren. De populairste gingen over lichamelijke gezondheid, afvallen en eetgewoontes. Na een jaar vond 55 procent van de mensen die toen nog reageerden, dat ze hun voornemen hadden volgehouden. Ook dat is zelfrapportage, en wie niet meer reageerde, telt in dat percentage niet mee.",
        en: "A larger study appeared in 2020. Oscarsson and colleagues asked 1,066 members of the general public to formulate a resolution of their own. The most popular ones concerned physical health, weight loss and eating habits. After a year, 55 percent of those who still responded felt they had kept their resolution. That too is self-report, and people who no longer responded are not counted in that percentage.",
      },
      {
        nl: "## Iets gaan doen, of iets laten",
        en: "## Doing something, or avoiding something",
      },
      {
        nl: "In dezelfde studie keken de onderzoekers naar hoe het doel was geformuleerd. Een benaderend doel beschrijft iets wat u gaat doen, bijvoorbeeld twee keer per week krachttraining. Een vermijdend doel beschrijft iets wat u wilt laten, bijvoorbeeld minder op de bank zitten. Mensen met een benaderend doel waren vaker succesvol dan mensen met een vermijdend doel: 58,9 tegenover 47,1 procent.",
        en: "In the same study the researchers looked at how each goal was phrased. An approach goal describes something you will do, such as strength training twice a week. An avoidance goal describes something you want to stop, such as spending less time on the sofa. People with approach goals were more often successful than people with avoidance goals: 58.9 versus 47.1 percent.",
      },
      {
        nl: "De deelnemers kozen hun formulering zelf. Dit is dus een verband en geen bewijs dat het herschrijven van uw voornemen het verschil maakt. Het herschrijven kost wel weinig.",
        en: "Participants chose their own wording. So this is an association, not proof that rewording your resolution will make the difference. Rewording it does cost very little, though.",
      },
      {
        nl: "Een tweede uitkomst krijgt minder aandacht. De deelnemers waren door loting verdeeld over een controlegroep, een groep die wat informatie en oefeningen over doelen stellen kreeg, en een groep met uitgebreide ondersteuning. Alleen de groep met wat ondersteuning deed het beter dan de andere twee. Meer informatie en meer oefeningen leverden in deze studie dus geen beter resultaat op.",
        en: "A second finding gets less attention. Participants were randomly assigned to a control group, a group that received some information and exercises on goal setting, and a group that received extended support. Only the group with some support did better than the other two. In this study, more information and more exercises did not lead to a better result.",
      },
      {
        nl: "## Wanneer, waar, en wat als het tegenzit",
        en: "## When, where, and what if it goes wrong",
      },
      {
        nl: "Een voornemen zegt wat u wilt. Een plan zegt wanneer en waar u het doet. In de gedragswetenschap heet zo'n plan een implementatie-intentie. In gewone taal is het een als-dan-plan: als het dinsdag zeven uur 's ochtends is, dan pak ik mijn tas en ga ik trainen.",
        en: "A resolution says what you want. A plan says when and where you will do it. Behavioural scientists call this an implementation intention. In plain terms it is an if-then plan: if it is seven o'clock on Tuesday morning, then I pick up my bag and go and train.",
      },
      {
        nl: "Peng en collega's zetten in 2022 de gerandomiseerde studies naar zulke planningsinterventies op een rij: 41 studies met samen 5.439 deelnemers, waarvan 35 in de meta-analyse. Wie een plan maakte, bewoog meer dan de controlegroep. De uitkomsten liepen wel uiteen tussen studies. Plannen werkte beter bij mannen en bij patiënten, bij actieplanning, wanneer het plan in een persoonlijk gesprek werd gemaakt en wanneer het later in het traject nog eens werd bekrachtigd.",
        en: "In 2022, Peng and colleagues brought together the randomised trials of these planning interventions: 41 trials with 5,439 participants in total, 35 of which went into the meta-analysis. People who made a plan were more physically active than the control groups, although results varied between trials. Planning worked better in men and in patients, with action planning, when the plan was made in a face-to-face session and when it was reinforced again later on.",
      },
      {
        nl: "Een andere meta-analyse uit 2022, van Lin en collega's, ging over 54 studies bij thuiswonende mensen met een chronische aandoening. Daar hadden als-dan-plannen een klein effect op bewegen. Bij oudere deelnemers was het effect groter.",
        en: "Another meta-analysis from 2022, by Lin and colleagues, covered 54 studies in people with a chronic condition living at home. There, if-then plans had a small effect on physical activity. The effect was larger in older participants.",
      },
      {
        nl: "Voor wie werkt zo'n plan? Kompf zocht dat in 2020 uit in een systematische review van 24 studies, zonder meta-analyse. Zijn conclusie: vooral voor mensen die al echt van plan zijn om te bewegen en erop vertrouwen dat ze het kunnen. Een plan maakt van een vage wens dus geen voornemen. Het helpt een voornemen dat er al is, de week in.",
        en: "Who does such a plan work for? Kompf examined this in a 2020 systematic review of 24 studies, without a meta-analysis. His conclusion: mainly for people who already firmly intend to be active and are confident they can do it. So a plan does not turn a vague wish into a resolution. It helps a resolution you already have to find its place in the week.",
      },
      {
        nl: "In de meta-analyse die we bespreken in ons artikel over [gewoontevorming](/nl/blog/gewoontes-vormen-voor-consistentie) hing één onderdeel samen met een beter resultaat: probleemoplossing. Vooraf één als-dan-plan maken voor het obstakel dat u het vaakst tegenkomt, is daar een eenvoudige vorm van. Dat laatste is mijn vertaling naar de praktijk, geen uitkomst van die studie. De samenvatting van het onderzoek staat in onze bibliotheek onder [gewoontevorming en beweeggedrag](/nl/onderzoeken/gewoontevorming-en-beweeggedrag).",
        en: "In the meta-analysis we discuss in our article on [habit formation](/en/blog/gewoontes-vormen-voor-consistentie), one component was linked to better results: problem solving. Making one if-then plan in advance for the obstacle you run into most often is a simple form of it. That last step is my own translation into practice, not a finding of the study. The summary of the research is in our library under [habit formation and physical activity](/en/onderzoeken/gewoontevorming-en-beweeggedrag).",
      },
      {
        nl: "## Bijhouden, maar niet voor iedereen op dezelfde manier",
        en: "## Keeping track, but not the same way for everyone",
      },
      {
        nl: "Michie en collega's analyseerden in 2009 122 evaluaties van programma's voor meer bewegen en gezonder eten, met samen 44.747 volwassenen. Van alle technieken verklaarde zelfmonitoring, zelf bijhouden wat u doet, het grootste deel van de verschillen tussen de studies. Programma's die bijhouden combineerden met minstens één andere techniek voor zelfsturing, waren effectiever dan de andere programma's.",
        en: "In 2009, Michie and colleagues analysed 122 evaluations of programmes to increase physical activity and healthy eating, involving 44,747 adults in total. Of all the techniques, self-monitoring, keeping track of what you do, explained the largest share of the differences between studies. Programmes that combined self-monitoring with at least one other self-regulation technique were more effective than the others.",
      },
      {
        nl: "Een systematische review van French en collega's uit 2014 zet daar een kanttekening bij. Die ging over 24 studies bij thuiswonende mensen van 60 jaar en ouder zonder medische aandoening. Daar gingen technieken als gedragsdoelen stellen, laten bijhouden, plannen voor terugval en terugkoppeling over prestaties juist samen met minder vertrouwen in eigen kunnen en minder bewegen. De auteurs concluderen dat veel technieken die bij jongere volwassenen werken, bij ouderen mogelijk niet werken.",
        en: "A 2014 systematic review by French and colleagues adds a caveat. It covered 24 studies in community-dwelling people aged 60 and over without a medical condition. In that group, techniques such as setting behavioural goals, prompting self-monitoring, planning for relapses and giving feedback on performance were in fact linked to lower confidence and to less physical activity. The authors conclude that many techniques that work for younger adults may not work for older adults.",
      },
      {
        nl: "Dat is een verband tussen onderdelen van programma's en hun uitkomst, geen bewijs dat bijhouden schaadt. Plannen voor terugval stond in dat rijtje, terwijl probleemoplossing in de meta-analyse over gewoontes juist samenging met een beter resultaat. De onderzoeken wijzen hier niet allemaal dezelfde kant op, en geen ervan zegt waar tussen 40 en 70 jaar een grens zou liggen. Mijn lezing: houd het bijhouden eenvoudig en gebruik het om te zien wat er gebeurt, niet om uzelf te beoordelen. Hoe dagelijks wegen werkte in een studie naar de feestdagen, leest u in ons artikel over [spierverlies en december](/nl/blog/spierverlies-begint-rond-dertig-feestdagen).",
        en: "This is an association between programme components and their outcomes, not proof that keeping track does harm. Planning for relapses was on that list, while problem solving was linked to better results in the meta-analysis on habits. The studies do not all point the same way here, and none of them says where between 40 and 70 a line might lie. My reading: keep the tracking simple and use it to see what is happening, not to judge yourself. How daily weighing worked in a study on the holidays is covered in our article on [muscle loss and December](/en/blog/spierverlies-begint-rond-dertig-feestdagen).",
      },
      {
        nl: "## Wat ik ervan meeneem",
        en: "## What I take from it",
      },
      {
        nl: "Schrijf op wat u gaat doen, niet wat u wilt laten. Zet erbij op welke dagen en waar. Bedenk één als-dan voor de week die tegenzit: als het dinsdag niet lukt, dan train ik donderdag. Zet na elke training een streep in de agenda en kijk aan het eind van de maand terug. Dit is een vertaling van het onderzoek naar de praktijk en geen voorschrift.",
        en: "Write down what you will do, not what you want to stop. Add which days and where. Think of one if-then for the week that goes wrong: if Tuesday doesn't work, then I train on Thursday. Put a mark in your diary after each session and look back at the end of the month. This is a translation of the research into practice, not a prescription.",
      },
      {
        nl: "Een voornemen hoeft ook niet groot te zijn om te tellen. Hoe weinig krachttraining al genoeg is om vooruit te gaan, leest u in ons artikel over [de minimale dosis krachttraining](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        en: "A resolution does not have to be big to count either. How little strength training is already enough to make progress is explained in our article on [the minimum dose of strength training](/en/blog/minimale-effectieve-dosis-krachttraining).",
      },
      {
        nl: "## Wat dit niet zegt",
        en: "## What this does not say",
      },
      {
        nl: "De studies naar goede voornemens rekenen met wat deelnemers zelf rapporteerden. De studies naar plannen en bijhouden gaan over groepen die niet precies uw leeftijd en situatie hebben, van patiënten met een chronische aandoening tot mensen boven de 60. Geen van deze onderzoeken belooft dat uw voornemen februari haalt. Ze laten zien welke manier van formuleren en plannen in groepen vaker samenging met volhouden.",
        en: "The studies on resolutions rely on what participants reported themselves. The studies on planning and keeping track involve groups that do not exactly match your age and situation, from patients with a chronic condition to people over 60. None of this research promises that your resolution will make it to February. It shows which ways of phrasing and planning were, in groups, more often linked to keeping going.",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Bent u lange tijd weinig actief geweest, heeft u een hart- of vaatziekte, een te hoge bloeddruk, klachten aan gewrichten of rug, of gebruikt u medicatie? Overleg dan met uw arts of fysiotherapeut voordat u met krachttraining begint of uw training flink uitbreidt. Een uitkomst bij onderzochte groepen zegt niets over uw situatie.",
        en: "Have you been inactive for a long time, or do you have a heart or vascular condition, high blood pressure, joint or back complaints, or take medication? Then talk to your doctor or physiotherapist before you start strength training or step up your training considerably. A result in the groups studied says nothing about your situation.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw week, uw belastbaarheid en uw doelen, en naar een plan dat daarin past. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_voornemens). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your week, your capacity and your goals, and at a plan that fits them. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["gewoontes-vormen-voor-consistentie", "minimale-effectieve-dosis-krachttraining"],
    evidenceSlugs: ["gewoontevorming-en-beweeggedrag"],
    aanvullendeBronnen: [
      {
        citaat: "Norcross JC, Mrykalo MS, Blagys MD. Auld lang syne: success predictors, change processes, and self-reported outcomes of New Year's resolvers and nonresolvers. J Clin Psychol 2002;58(4):397-405.",
        doi: "10.1002/jclp.1151",
        pmid: "11920693",
      },
      {
        citaat: "Oscarsson M, Carlbring P, Andersson G, Rozental A. A large-scale experiment on New Year's resolutions: Approach-oriented goals are more successful than avoidance-oriented goals. PLoS One 2020;15(12):e0234097.",
        doi: "10.1371/journal.pone.0234097",
        pmid: "33296385",
      },
      {
        citaat: "Peng S, Othman AT, Yuan F, Liang J. The Effectiveness of Planning Interventions for Improving Physical Activity in the General Population: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Int J Environ Res Public Health 2022;19(12):7337.",
        doi: "10.3390/ijerph19127337",
        pmid: "35742582",
      },
      {
        citaat: "Lin H, Yu P, Yang M, Wu D, et al. Making Specific Plan Improves Physical Activity and Healthy Eating for Community-Dwelling Patients With Chronic Conditions: A Systematic Review and Meta-Analysis. Front Public Health 2022;10:721223.",
        doi: "10.3389/fpubh.2022.721223",
        pmid: "35664117",
      },
      {
        citaat: "Kompf J. Implementation Intentions for Exercise and Physical Activity: Who Do They Work For? A Systematic Review. J Phys Act Health 2020;17(3):349-359.",
        doi: "10.1123/jpah.2018-0720",
        pmid: "31923898",
      },
      {
        citaat: "Michie S, Abraham C, Whittington C, McAteer J, Gupta S. Effective techniques in healthy eating and physical activity interventions: a meta-regression. Health Psychol 2009;28(6):690-701.",
        doi: "10.1037/a0016136",
        pmid: "19916637",
      },
      {
        citaat: "French DP, Olander EK, Chisholm A, Mc Sharry J. Which behaviour change techniques are most effective at increasing older adults' self-efficacy and physical activity behaviour? A systematic review. Ann Behav Med 2014;48(2):225-234.",
        doi: "10.1007/s12160-014-9593-z",
        pmid: "24648017",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=december_2026_voornemens",
    status: "published",
    // Gepubliceerd 14-12-2026 op verzoek en met akkoord van Roberto Djaló in de sessie ("Akkoord op alle vier. Ik wil ze alle vier nu LIVE").
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-14",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De studies naar goede voornemens berusten op zelfrapportage. De studies naar plannen en bijhouden gaan over volwassenen, patiënten met een chronische aandoening en mensen boven de 60, niet specifiek over 40 tot 70 jaar. Het artikel schrijft geen persoonlijk plan of trainingsvolume voor en is geen psychologische behandeling.",
        en: "The studies on New Year's resolutions rely on self-report. The studies on planning and self-monitoring involve adults, patients with a chronic condition and people over 60, not specifically 40 to 70. The article does not prescribe a personal plan or training volume and is not psychological treatment.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u met krachttraining begint of uw training aanpast, zeker bij gewrichts- of rugklachten, een blessure, een hart- of vaatziekte, een te hoge bloeddruk, diabetes of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or physiotherapist before starting strength training or changing your training, especially if you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure, diabetes or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-14",
    laatstBijgewerktOp: "2026-12-14",
  },
  // ---- Januari 2027 (oorspronkelijk gepland 05-01): trainingsschema van ChatGPT. Gepubliceerd 14-12-2026 met akkoord van Roberto. ----
  // Bronnen: alleen de PubMed-abstracts gelezen op 14-12-2026 (Wu 2026, Macías-Toronjo 2026; voor de bibliotheeklink ook Currier 2026, ACSM);
  // auteurs, jaargang, nummer, pagina's, DOI en PMID van de citaten zijn overgenomen uit het PubMed-record (E-utilities, efetch XML).
  {
    slug: "trainingsschema-van-chatgpt-wat-onderzoek-zegt",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Een trainingsschema van ChatGPT: wat zegt het onderzoek?",
      en: "A training plan from ChatGPT: what does the research say?",
    },
    samenvatting: {
      nl: "Veel mensen vragen in januari een trainingsschema aan een AI-chatbot. Twee systematische reviews uit december 2026 laten zien wat zo'n schema goed doet, waar het tekortschiet en welke vragen u kunt stellen voordat u ermee begint.",
      en: "In January many people ask an AI chatbot for a training plan. Two systematic reviews from December 2026 show what such a plan gets right, where it falls short and which questions to ask before you start.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Trainingsschema van ChatGPT: wat zegt onderzoek? | REZA Health & Performance",
      en: "A training plan from ChatGPT: what does research say? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Twee systematische reviews over trainingsschema's van AI: herkenbare opbouw, maar zwak in dosis, opbouw, personalisatie en veiligheid. Met zes controlevragen.",
      en: "Two systematic reviews on AI training plans: recognisable structure, but weak on dose, progression, personalisation and safety. Six questions to check.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Het is januari en u wilt weer gaan trainen. Een trainingsschema vragen aan ChatGPT of een andere AI-chatbot kost bijna geen moeite: het is gratis, het antwoord staat er binnen een minuut en het ziet er verzorgd uit. De vraag is of het ook klopt, en of het veilig is voor iemand in uw situatie.",
        en: "It is January and you want to get back into training. Asking ChatGPT or another AI chatbot for a training plan takes almost no effort: it is free, the answer appears within a minute and it looks polished. The question is whether it is also right, and whether it is safe for someone in your situation.",
      },
      {
        nl: "In december 2026 verschenen twee systematische reviews die precies dat onderzochten. Ze komen los van elkaar tot een vergelijkbaar beeld. AI maakt schema's die er goed uitzien en soms ook goed worden beoordeeld. Het gaat mis bij de details die een schema persoonlijk en veilig maken.",
        en: "In December 2026 two systematic reviews were published that looked at exactly this. Working independently, they arrive at a similar picture. AI produces plans that look good and are sometimes rated well. Where it goes wrong is in the details that make a plan personal and safe.",
      },
      {
        nl: "## Wat er is onderzocht",
        en: "## What was studied",
      },
      {
        nl: "Wu en collega's zochten naar onderzoek uit januari 2022 tot en met oktober 2026 waarin trainingsvoorschriften of trainingsschema's van algemene AI-taalmodellen werden beoordeeld. Van de 9.828 gevonden publicaties voldeden er 52: 12 over trainingsschema's en 40 over trainingsvoorschriften. In 47 daarvan werd de tekst beoordeeld die het model schreef. Slechts zes keken naar wat er gebeurde bij mensen die het advies ook uitvoerden.",
        en: "Wu and colleagues searched for research published from January 2022 through October 2026 that assessed exercise prescriptions or training plans written by general-purpose AI language models. Of the 9,828 records they found, 52 qualified: 12 on training plans and 40 on exercise prescriptions. In 47 of them, the text the model wrote was what got assessed. Only six looked at what happened when people actually followed the advice.",
      },
      {
        nl: "Macías-Toronjo en collega's richtten zich op oefentherapie: oefenadvies en oefenprogramma's van AI voor mensen met een aandoening, zoals in de revalidatie en de fysiotherapie. Zij vonden elf studies, over aandoeningen van spieren en gewrichten, neurologische aandoeningen, longaandoeningen, kanker en stofwisselingsziekten. In de meeste studies ging het om GPT-modellen, vooral GPT-4, de modelfamilie achter ChatGPT.",
        en: "Macías-Toronjo and colleagues focused on therapeutic exercise: exercise advice and programmes from AI for people with a medical condition, as used in rehabilitation and physiotherapy. They found eleven studies, covering musculoskeletal, neurological, respiratory, oncological and metabolic conditions. Most of them tested GPT models, particularly GPT-4, the model family behind ChatGPT.",
      },
      {
        nl: "Geen van beide samenvattingen noemt aparte uitkomsten voor mensen van 40 tot 70 jaar. De tweede review gaat over patiënten, niet over gezonde mensen die willen gaan trainen. Lees de bevindingen dus als een beeld van wat AI-modellen in het algemeen doen, niet als een oordeel over het schema dat u zelf krijgt.",
        en: "Neither abstract reports separate results for people aged 40 to 70. The second review is about patients, not about healthy people who want to start training. So read the findings as a picture of what AI models tend to do, not as a verdict on the plan you will get yourself.",
      },
      {
        nl: "## Wat AI volgens de reviews wel kan",
        en: "## What AI can do, according to the reviews",
      },
      {
        nl: "Het beeld is niet alleen negatief. Volgens Wu en collega's maakten de modellen schema's met een herkenbare opbouw, en gaven deskundigen er soms een gunstig oordeel over. Macías-Toronjo en collega's concluderen dat AI kan helpen bij het opstellen van oefenadvies.",
        en: "The picture is not all negative. According to Wu and colleagues, the models produced plans with a recognisable structure, and experts sometimes rated them favourably. Macías-Toronjo and colleagues conclude that AI may support the drafting of exercise advice.",
      },
      {
        nl: "Ook de vraag die u stelt, doet ertoe. Een uitgebreidere vraag gaf bij sommige taken een beter oordeel, maar dat effect was niet consequent. Meer over uzelf vertellen helpt dus soms, en garandeert niets.",
        en: "The way you ask matters too. A more detailed prompt improved some ratings in some tasks, but the benefit was inconsistent. Telling the chatbot more about yourself sometimes helps, and guarantees nothing.",
      },
      {
        nl: "## Waar het tekortschiet",
        en: "## Where it falls short",
      },
      {
        nl: "Bij Wu en collega's kwamen steeds dezelfde zwakke plekken terug: de dosis (hoeveel en hoe zwaar), de opbouw over de weken, het afstemmen op de persoon en de aanwijzingen voor veiligheid.",
        en: "Wu and colleagues kept running into the same weak spots: the dose (how much and how hard), progression over the weeks, tailoring to the individual, and safety guidance.",
      },
      {
        nl: "Macías-Toronjo en collega's zagen dat de juistheid wisselde. Relevante medische informatie ontbrak vaak, de programma's waren weinig persoonlijk en kwamen niet consequent overeen met wat deskundigen of richtlijnen aanbevelen. Over veiligheid noemden de studies onder meer ontbrekende contra-indicaties (situaties waarin een oefening beter niet gedaan kan worden), te weinig aandacht voor andere aandoeningen die iemand heeft, en weinig aanpassing aan hoe iemand op de oefeningen reageert.",
        en: "Macías-Toronjo and colleagues found that accuracy varied. Relevant clinical information was often missing, the programmes were poorly personalised, and they did not consistently match what experts or guidelines recommend. On safety, the studies reported concerns such as missing contraindications (situations in which an exercise is best avoided), too little attention to other conditions a person has, and little adaptation to how someone responds to the exercises.",
      },
      {
        nl: "Een punt dat minder vaak ter sprake komt, is leesbaarheid. De antwoorden van AI waren vaak moeilijker geschreven dan wordt aanbevolen voor gezondheidsinformatie. Volgens de onderzoekers kan dat het begrip en een veilige uitvoering in de weg zitten.",
        en: "A point that comes up less often is readability. AI answers were often written above the recommended reading level for health information. According to the researchers, that can get in the way of understanding the advice and carrying it out safely.",
      },
      {
        nl: "## Hoe zeker is dit?",
        en: "## How certain is this?",
      },
      {
        nl: "Minder zeker dan de conclusies misschien doen vermoeden. Macías-Toronjo en collega's beoordelen de zekerheid van het bewijs als zeer laag, voor juistheid en voor veiligheid. Veiligheid werd maar in 5 van de 11 studies formeel onderzocht, met uiteenlopende en meestal niet gevalideerde meetinstrumenten. Wu en collega's hebben de zekerheid van het bewijs niet formeel beoordeeld; de studies verschilden te veel om ze in een meta-analyse samen te voegen.",
        en: "Less certain than the conclusions might suggest. Macías-Toronjo and colleagues rate the certainty of the evidence as very low, for both accuracy and safety. Safety was formally assessed in only 5 of the 11 studies, with varied and mostly unvalidated instruments. Wu and colleagues did not formally assess the certainty of the evidence; the studies differed too much to be pooled in a meta-analysis.",
      },
      {
        nl: "De zes studies waarin mensen met het advies aan de slag gingen, waren klein en kort, met onder meer ontbrekende gegevens en een onduidelijke indeling van de groepen. Ze lieten geen consistent voordeel in de vergelijking zien en toonden niet aan dat een AI-schema zonder toezicht veilig is of op langere termijn werkt.",
        en: "The six studies in which people actually used the advice were small and short, with problems such as missing data and unclear group allocation. They did not show a consistent benefit in comparison, nor did they establish that an AI plan without supervision is safe or works over the longer term.",
      },
      {
        nl: "Er speelt nog iets. Veel studies vermeldden niet met welke instellingen het model werkte, wanneer de vraag werd gesteld en of dezelfde vraag vaker is gesteld. Modellen worden bovendien steeds vernieuwd. Wat u vandaag krijgt, is dus niet per se wat in deze studies is beoordeeld, in gunstige of ongunstige zin. Die laatste twee zinnen zijn onze redenering, geen uitkomst van de reviews.",
        en: "There is one more thing. Many studies did not report the model settings, when the question was asked, or whether the same question was asked more than once. Models are also updated all the time. What you get today is therefore not necessarily what these studies assessed, for better or worse. Those last two sentences are our reasoning, not a finding of the reviews.",
      },
      {
        nl: "Beide reviews concluderen dat AI vakmensen op dit moment niet kan vervangen, en dat een AI-schema een concept is dat iemand met kennis van zaken moet nakijken. Dat is ook een conclusie die een trainingsbedrijf als het onze goed uitkomt. Lees haar daarom met dezelfde kritische blik als een AI-schema: ze rust op beperkt bewijs.",
        en: "Both reviews conclude that AI cannot currently replace professionals, and that an AI plan is a draft that someone with the right expertise should review. That is also a conclusion that suits a training business like ours. So read it with the same critical eye as an AI plan: it rests on limited evidence.",
      },
      {
        nl: "## Zes vragen voor een AI-schema",
        en: "## Six questions for an AI plan",
      },
      {
        nl: "Wilt u een schema van AI gebruiken? Leg het dan eerst langs deze vragen. Ze volgen uit de zwakke plekken die de reviews noemen. Een keurmerk zijn ze niet: een schema dat overal goed op scoort, kan voor u nog steeds niet passen.",
        en: "Planning to use a plan from AI? Run it past these questions first. They follow from the weak spots the reviews identify. They are not a seal of approval: a plan that passes all of them can still be wrong for you.",
      },
      {
        nl: "Gaat het over u? Heeft u uw leeftijd, trainingservaring, klachten, medicatie en beschikbare tijd genoemd, en ziet u die terug in het schema? Een schema dat er voor iedereen hetzelfde uit zou zien, is niet op u afgestemd. Vraag anders door. Een uitgebreidere vraag hielp in sommige studies, al niet altijd.",
        en: "Is it about you? Did you mention your age, training experience, complaints, medication and available time, and can you see them reflected in the plan? A plan that would look the same for anyone has not been tailored to you. If not, ask again with more detail. A fuller prompt helped in some studies, though not always.",
      },
      {
        nl: "Staat er hoeveel? Per oefening hoort er te staan hoeveel sets en herhalingen, hoe zwaar of hoe vermoeiend, en hoe vaak per week. Ontbreekt dat, dan heeft u een oefenlijst en geen schema. Hoe weinig al genoeg kan zijn om te beginnen, leest u in [hoe weinig krachttraining genoeg is](/nl/blog/minimale-effectieve-dosis-krachttraining). Over het gewicht schreven we in [moet u zwaar tillen om spier op te bouwen](/nl/blog/zwaar-of-licht-krachttraining-spiergroei).",
        en: "Does it say how much? For each exercise it should state the number of sets and repetitions, how heavy or how tiring, and how often per week. If that is missing, you have a list of exercises, not a plan. How little can be enough to get started is covered in [how little strength training is enough](/en/blog/minimale-effectieve-dosis-krachttraining). We wrote about the weight itself in [do you have to lift heavy to build muscle](/en/blog/zwaar-of-licht-krachttraining-spiergroei).",
      },
      {
        nl: "Hoe gaat het verder? Staat er wat u in week vier of acht anders doet dan in week één, en waaraan u merkt dat het tijd is om te verzwaren? Het ACSM-standpunt in onze bibliotheek adviseert gezonde volwassenen [progressieve krachttraining](/nl/onderzoeken/acsm-position-stand-krachttraining), dus training die geleidelijk zwaarder wordt. Een schema zonder opbouw mist dat.",
        en: "What happens next? Does it say what you will do differently in week four or eight compared with week one, and how you can tell it is time to increase the load? The ACSM position stand in our library advises healthy adults to do [progressive strength training](/en/onderzoeken/acsm-position-stand-krachttraining), meaning training that gradually gets harder. A plan without progression misses that.",
      },
      {
        nl: "Wat als het niet gaat? Zegt het schema wanneer u moet stoppen of aanpassen, bijvoorbeeld bij pijn of duizeligheid? Vraagt het naar aandoeningen en medicijnen, en houdt het er rekening mee als u die noemt? Juist hier vonden de onderzoekers ontbrekende contra-indicaties en weinig aanpassing aan hoe iemand reageert.",
        en: "What if it does not go well? Does the plan say when to stop or adjust, for example if you feel pain or dizziness? Does it ask about conditions and medication, and does it take them into account when you mention them? This is exactly where the researchers found missing contraindications and little adaptation to how a person responds.",
      },
      {
        nl: "Begrijpt u alles? Weet u bij elke oefening hoe die gaat en wat elk woord betekent? Zo niet, vraag dan om uitleg in gewone taal, of laat de oefening liggen tot iemand haar heeft voorgedaan.",
        en: "Do you understand all of it? Do you know how each exercise is done and what every term means? If not, ask for an explanation in plain language, or leave the exercise out until someone has shown it to you.",
      },
      {
        nl: "Klopt het met een betrouwbare bron? De overeenkomst met richtlijnen wisselde in de studies. Leg de grote lijnen daarom naast een bron die u vertrouwt, zoals de onderzoeken in onze Evidence Library of het advies van uw fysiotherapeut.",
        en: "Does it match a reliable source? Agreement with guidelines varied across the studies. So compare the broad lines with a source you trust, such as the studies in our Evidence Library or the advice of your physiotherapist.",
      },
      {
        nl: "## Wat dit artikel niet zegt",
        en: "## What this article does not say",
      },
      {
        nl: "Het zegt niet dat een schema van AI gevaarlijk of waardeloos is, en ook niet dat een schema van een mens altijd beter is. De meeste studies beoordeelden tekst op papier, niet mensen die maandenlang trainden. Of AI-hulp naast professionele begeleiding iets toevoegt, moet volgens Wu en collega's nog met goed vergelijkend onderzoek worden uitgezocht.",
        en: "It does not say that a plan from AI is dangerous or worthless, nor that a plan written by a person is always better. Most studies assessed text on paper, not people training for months. Whether AI assistance adds anything to professional care, according to Wu and colleagues, still needs to be tested in proper comparative research.",
      },
      {
        nl: "## Wanneer u beter eerst overlegt",
        en: "## When to check first",
      },
      {
        nl: "Heeft u een hart- of vaatziekte, een te hoge bloeddruk, gewrichts- of rugklachten of een blessure, of gebruikt u medicatie? Overleg dan met uw arts of fysiotherapeut voordat u met een schema begint, ook als het van AI komt. Een chatbot weet alleen wat u hem vertelt, en een uitkomst bij onderzochte groepen zegt niets over uw situatie.",
        en: "Do you have a heart or vascular condition, high blood pressure, joint or back complaints or an injury, or do you take medication? Then talk to your doctor or physiotherapist before starting any plan, including one from AI. A chatbot only knows what you tell it, and a result in the groups studied says nothing about yours.",
      },
      {
        nl: "Dit artikel is algemene uitleg. Persoonlijke begeleiding gaat verder: daar wordt gekeken naar uw situatie, uw belastbaarheid en uw doelen, en naar wat voor u de volgende stap is. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_ai_schema). Dat kost ongeveer vier minuten en laat zien welke factor uw vooruitgang op dit moment het meest begrenst. Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen), of bij de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education. Personal coaching goes further: it looks at your situation, your capacity and your goals, and at what the next step is for you. Would you like to train with a coach? See the [group classes](/en/groepslessen), or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["minimale-effectieve-dosis-krachttraining", "zwaar-of-licht-krachttraining-spiergroei"],
    evidenceSlugs: ["acsm-position-stand-krachttraining"],
    aanvullendeBronnen: [
      {
        citaat: "Wu J, Yu X, Ho IMK, Poon ET, et al. Large Language Model-Generated Exercise Prescriptions and Training Plans: A Systematic Review of Content Evaluation and Implementation Evidence. J Sports Sci Med 2026;25(4):1078-1108.",
        doi: "10.52082/jssm.2026.1078",
        pmid: "43129713",
      },
      {
        citaat: "Macías-Toronjo I, Fagundo-Rivera J, Allande-Cussó R, El-Khoury-Moreno L, et al. Accuracy and Safety of Therapeutic Exercise Recommendations and Programs Provided by Large Language Models: Systematic Review. J Med Internet Res 2026;28:e107244.",
        doi: "10.2196/107244",
        pmid: "43137929",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_ai_schema",
    status: "published",
    // Gepubliceerd 14-12-2026 op verzoek en met akkoord van Roberto Djaló in de sessie ("Akkoord op alle vier. Ik wil ze alle vier nu LIVE").
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-14",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De zekerheid van het bewijs is in beide reviews zeer laag of niet formeel beoordeeld. De review naar oefentherapie ging over patiënten in revalidatie en fysiotherapie. AI-modellen veranderen snel, dus de bevindingen kunnen verouderen. Het artikel beoordeelt geen specifiek AI-programma.",
        en: "Certainty of evidence is very low or was not formally assessed in both reviews. The review on therapeutic exercise involved patients in rehabilitation and physiotherapy. AI models change quickly, so the findings may date. The article does not assess any specific AI tool.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts of fysiotherapeut voordat u met krachttraining begint of uw training aanpast, zeker bij gewrichts- of rugklachten, een blessure, een hart- of vaatziekte, een te hoge bloeddruk, diabetes of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor or physiotherapist before starting strength training or changing your training, especially if you have joint or back complaints, an injury, a heart or vascular condition, high blood pressure, diabetes or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-14",
    laatstBijgewerktOp: "2026-12-14",
  },
  // ---- December 2026: jaaroverzicht "Wat er in 2026 veranderde in fitness". Gepubliceerd 17-12-2026 op verzoek van Roberto ----
  // (sessie 17-12-2026: "relevante onderzoeken van dit jaar ... als afsluiter een blog"). Bronnen: de acht records van de ronde van
  // 17-12-2026 (PubMed-abstracts via E-utilities; Yao & Niu volledige tekst bij Frontiers, nog geen PMID) plus de ACSM position stand.
  // Creatine: alleen de EU-geautoriseerde claim (Verordening (EU) nr. 432/2012), letterlijk, bij 3 g per dag. Eindredactie 17-12-2026 verwerkt.
  {
    slug: "wat-er-in-2026-veranderde-in-fitness",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Wat er in 2026 veranderde in fitness",
      en: "What changed in fitness in 2026",
    },
    samenvatting: {
      nl: "Geen magische nieuwe methode, wel een stille verschuiving: minder dogma, meer duidelijkheid over wat werkt na uw veertigste. Vijf inzichten uit het onderzoek van 2026, met de kanttekeningen erbij, en wat er over creatine wel en niet te zeggen valt.",
      en: "No magic new method, but a quiet shift: less dogma, more clarity about what works after forty. Five insights from the 2026 research, caveats included, and what can and cannot be said about creatine.",
    },
    auteur: {
      naam: "Roberto",
      rol: {
        nl: "Oprichter, REZA Health & Performance",
        en: "Founder, REZA Health & Performance",
      },
    },
    seoTitle: {
      nl: "Wat er in 2026 veranderde in fitness | REZA Health & Performance",
      en: "What changed in fitness in 2026 | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Geen magische nieuwe methode, wel minder dogma: vijf inzichten uit het fitnessonderzoek van 2026, met kanttekeningen. Kracht, falen, conditie, slaap en creatine.",
      en: "No magic new method, but less dogma: five insights from 2026 fitness research, with caveats. Strength, failure, endurance, sleep and creatine.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Even eerlijk: een echte doorbraak is in fitness zeldzaam. Niemand heeft in 2026 de spier opnieuw uitgevonden. Wat wel gebeurde, is nuttiger: een aantal grote overzichtsstudies zette dogma's op losse schroeven waar u misschien nog steeds door wordt gestuurd. Ik loop er vijf met u langs, met de kanttekeningen erbij. Een kanttekening is in dit vak geen zwaktebod, maar hoort bij het antwoord.",
        en: "Let me be honest: a real breakthrough is rare in fitness. Nobody reinvented muscle in 2026. What did happen is more useful: several large reviews challenged long-held beliefs that may still be steering you. I will walk you through five of them, caveats included. In this field a caveat is not a sign of weakness, but part of the answer.",
      },
      {
        nl: "## 1. Te oud blijkt minder snel een reden dan gedacht",
        en: "## 1. Being too old is less of a reason than thought",
      },
      {
        nl: "Isenmann en collega's bundelden 126 studies met samen 4.019 gezonde vrouwen, gemiddeld rond de 51 jaar, van wie twee derde na de overgang. Krachttraining maakte vrouwen sterker, en dat gold voor vrouwen voor en na de overgang in vrijwel dezelfde mate. Leeftijd, trainingsfrequentie en trainingsduur hingen niet samen met de uitkomst. De auteurs schrijven dat algemene richtlijnen ook voor vrouwen kunnen gelden, en dat individualisering belangrijker is dan een strikte indeling op leeftijd of overgang. U leest de samenvatting in de bibliotheek bij [krachttraining bij vrouwen over de levensloop](/nl/onderzoeken/krachttraining-vrouwen-levensloop-kracht-lichaamssamenstelling-2026).",
        en: "Isenmann and colleagues pooled 126 studies with a total of 4,019 healthy women, on average around 51 years old, two thirds of them postmenopausal. Strength training made women stronger, and it did so to almost the same degree before and after menopause. Age, training frequency and training duration were not associated with the outcome. The authors write that general guidelines can also apply to women, and that individualisation matters more than strict divisions by age or menopause. You can read the summary in the library under [strength training in women across the lifespan](/en/onderzoeken/krachttraining-vrouwen-levensloop-kracht-lichaamssamenstelling-2026).",
      },
      {
        nl: "De kanttekening: dit zijn groepsgemiddelden uit studies van wisselende kwaliteit, en een gemiddelde is geen belofte voor u. Maar de boodschap \"daar bent u te oud voor\" is in elk geval niet wat de data zeggen.",
        en: "The caveat: these are group averages from studies of varying quality, and an average is not a promise for you. But the message \"you are too old for that\" is certainly not what the data say.",
      },
      {
        nl: "## 2. Tot het gaatje gaan hoeft niet",
        en: "## 2. You do not have to go all the way",
      },
      {
        nl: "Een meta-analyse van 20 studies met 556 deelnemers vergeleek trainen tot spierfalen met trainen met een paar herhalingen over. Voor spiergroei en spieruithoudingsvermogen vonden de onderzoekers geen verschil. Voor dynamische kracht was stoppen vóór falen zelfs een klein beetje beter. Voor wie 's ochtends een vergadering heeft en 's avonds een gezin, is dat goed nieuws: u hoeft zich niet leeg te trainen om resultaat te zien. Zie [niet tot falen versus tot falen](/nl/onderzoeken/krachttraining-niet-tot-falen-versus-falen-2026).",
        en: "A meta-analysis of 20 studies with 556 participants compared training to muscular failure with stopping a few repetitions short. For muscle growth and muscular endurance the researchers found no difference. For dynamic strength, stopping before failure was even slightly better. If you have a meeting in the morning and a family in the evening, that is good news: you do not have to empty the tank to see results. See [non-failure versus failure](/en/onderzoeken/krachttraining-niet-tot-falen-versus-falen-2026).",
      },
      {
        nl: "De kanttekening: het ging om gezonde volwassenen, en de auteurs vragen zelf om onderzoek bij andere groepen en trainingsniveaus. \"Nooit tot falen\" is dus ook geen wet. Het is gereedschap, geen gebod.",
        en: "The caveat: the participants were healthy adults, and the authors themselves call for research in other groups and training levels. \"Never to failure\" is not a law either. It is a tool, not a rule.",
      },
      {
        nl: "## 3. Geen trucje verslaat de basis",
        en: "## 3. No trick beats the basics",
      },
      {
        nl: "Dropsets, rest-pauzeschema's, flywheeltraining: de sportwereld is dol op geavanceerde methoden. Een Bayesiaanse netwerkmeta-analyse van Cowley en collega's vond voor kracht en vermogen geen aantoonbaar verschil tussen de methoden, en voor spiergroei geen methode die steeds beter was dan gewone, goed uitgevoerde krachttraining. Alleen bij springen deed flywheeltraining het beter. De conclusie van de auteurs: bij onervaren tot gemiddeld getrainde mensen hebben de geavanceerde varianten geen duidelijk voordeel. Ze kunnen nuttig zijn, maar ze zijn niet zaligmakend. Zie [geavanceerde trainingsmethoden](/nl/onderzoeken/geavanceerde-krachttrainingsmethoden-netwerk-meta-analyse-2026).",
        en: "Drop sets, rest-pause schemes, flywheel training: the sports world loves advanced methods. A Bayesian network meta-analysis by Cowley and colleagues found no demonstrable difference between methods for strength and power, and for muscle growth no method that was consistently better than ordinary, well-executed strength training. Only for jumping did flywheel training do better. The authors' conclusion: in untrained to moderately trained people the advanced variants have no clear advantage. They can be useful, but they are no cure-all. See [advanced training methods](/en/onderzoeken/geavanceerde-krachttrainingsmethoden-netwerk-meta-analyse-2026).",
      },
      {
        nl: "Dat sluit aan bij de [position stand van het ACSM uit 2026](/nl/onderzoeken/acsm-position-stand-krachttraining), het vertrekpunt van de bibliotheek. Begin bij de basis. Regelmaat wint het van vernuft.",
        en: "That fits the [2026 ACSM position stand](/en/onderzoeken/acsm-position-stand-krachttraining), the starting point of the library. Start with the basics. Consistency beats cleverness.",
      },
      {
        nl: "## 4. Conditie: kort en pittig of lang en rustig",
        en: "## 4. Cardiovascular fitness: short and hard, or long and easy",
      },
      {
        nl: "De Cochrane-review over intervaltraining (58 studies, 2.075 gezonde, inactieve volwassenen van 18 tot 64 jaar) is een mooi voorbeeld van eerlijk bewijs. Vergeleken met niet bewegen verbeterde intervaltraining de conditie duidelijk: gemiddeld bijna 6 ml/min/kg meer VO2max, met bewijs van gemiddelde zekerheid. Vergeleken met matig intensieve duurtraining was het verschil klein, ongeveer 1,4 ml/min/kg, en de zekerheid daarvan is laag. Alle studies waren onder begeleiding uitgevoerd. Zie [intervaltraining bij inactieve volwassenen](/nl/onderzoeken/hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026).",
        en: "The Cochrane review on interval training (58 trials, 2,075 healthy, sedentary adults aged 18 to 64) is a good example of honest evidence. Compared with no exercise, interval training clearly improved cardiorespiratory fitness: on average almost 6 mL/min/kg more VO2max, with moderate-certainty evidence. Compared with moderate-intensity continuous training the difference was small, about 1.4 mL/min/kg, and the certainty of that is low. All studies were supervised. See [interval training in sedentary adults](/en/onderzoeken/hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026).",
      },
      {
        nl: "Daarnaast is er een Finse meta-analyse over rustig, laagintensief duurwerk bij werkende volwassenen tot 65 jaar. Ook dat verbeterde de conditie, met een groot effect (effectgrootte 0,94), al liepen de resultaten tussen studies sterk uiteen. Hogere intensiteit ging wel samen met meer winst. Beide lijken dus te werken. Welke u kiest, hangt af van uw agenda, uw knieën en uw geduld, niet van een goeroe. Zie [laagintensieve duurtraining](/nl/onderzoeken/laagintensief-duurtraining-conditie-cardiometabool-werkende-volwassenen-2026).",
        en: "There is also a Finnish meta-analysis on easy, low-intensity endurance work in working-age adults up to 65. That also improved fitness, with a large effect (effect size 0.94), although results varied strongly between studies. Higher intensity did go with greater gains. So both appear to work. Which one you choose depends on your diary, your knees and your patience, not on a guru. See [low-intensity endurance training](/en/onderzoeken/laagintensief-duurtraining-conditie-cardiometabool-werkende-volwassenen-2026).",
      },
      {
        nl: "## 5. Slaap: beweging hielp, volgens de studies",
        en: "## 5. Sleep: exercise helped, according to the studies",
      },
      {
        nl: "Een netwerkmeta-analyse van 132 studies (10.872 deelnemers van 50 jaar en ouder met slaapproblemen) vergeleek 25 aanpakken zonder medicijnen. Het grootste verschil in slaapkwaliteit zag men bij een combinatie van duurtraining en krachttraining, gevolgd door acupressuur en duurtraining alleen. Let op: het gaat om mensen mét slaapklachten, en om slaapkwaliteit gemeten met een vragenlijst. Aanhoudende slaapproblemen bespreekt u met uw huisarts, niet met een blog. Maar het is een mooi tegengeluid voor wie denkt dat trainen alleen vermoeit. Zie [slaapkwaliteit na uw vijftigste](/nl/onderzoeken/slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026).",
        en: "A network meta-analysis of 132 trials (10,872 participants aged 50 and over with sleep problems) compared 25 approaches without medication. The largest difference in sleep quality was seen with a combination of endurance and strength training, followed by acupressure and endurance training alone. Note: this concerns people with sleep complaints, and sleep quality measured with a questionnaire. Persistent sleep problems are something to discuss with your GP, not a blog. But it is a welcome counterpoint for anyone who thinks training only tires you out. See [sleep quality after 50](/en/onderzoeken/slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026).",
      },
      {
        nl: "## En creatine? Bemoedigend, niet bewezen",
        en: "## And creatine? Encouraging, not proven",
      },
      {
        nl: "Begin december verscheen in Frontiers in Nutrition een meta-analyse van Yao en Niu over creatine naast krachttraining bij mensen van middelbare leeftijd en ouder. Vijf studies leverden bruikbare gegevens over opstaan uit een stoel (sit-to-stand): een effect van gemiddelde grootte (Hedges' g = 0,50; 95%-betrouwbaarheidsinterval 0,09 tot 0,91). Het interval is breed, bij alle vijf de studies waren er \"enige zorgen\" over vertekening, en over lopen, balans en vallen was het bewijs te beperkt om iets te zeggen. Zie [creatine en opstaan uit een stoel](/nl/onderzoeken/creatine-krachttraining-sit-to-stand-middelbaar-oud-2026).",
        en: "In early December Frontiers in Nutrition published a meta-analysis by Yao and Niu on creatine alongside strength training in middle-aged and older adults. Five trials provided usable data on rising from a chair (sit-to-stand): a moderate effect (Hedges' g = 0.50; 95% confidence interval 0.09 to 0.91). The interval is wide, all five trials had \"some concerns\" about bias, and for walking, balance and falls the evidence was too limited to say anything. See [creatine and rising from a chair](/en/onderzoeken/creatine-krachttraining-sit-to-stand-middelbaar-oud-2026).",
      },
      {
        nl: "Een umbrella review in Nutrients (45 reviews) zegt hetzelfde met een grotere bril op: gunstige effecten op sommige maten van kracht, vermogen, vetvrije massa en fysieke functie, vooral samen met krachttraining. Maar geen enkele review haalde een hoge betrouwbaarheid, en bijna de helft werd als kritisch laag beoordeeld. Zie [45 reviews over creatine](/nl/onderzoeken/creatine-umbrella-review-gezondheid-prestatie-2026).",
        en: "An umbrella review in Nutrients (45 reviews) says the same through a wider lens: favourable effects on some measures of strength, power, lean mass and physical function, mainly alongside strength training. But no review reached high confidence, and almost half were rated critically low. See [45 reviews on creatine](/en/onderzoeken/creatine-umbrella-review-gezondheid-prestatie-2026).",
      },
      {
        nl: "Wat mag ik als aanbieder zeggen? De EU staat voor creatine één gezondheidsclaim toe: \"Creatine verhoogt de fysieke prestaties bij opeenvolgende korte, zeer intensieve inspanningen.\" Die geldt bij een dagelijkse inname van 3 gram creatine. Meer mag ik er niet over zeggen. Heeft u een nieraandoening of gebruikt u medicijnen, overleg dan eerst met uw arts of apotheker. En de training zelf blijft het belangrijkste deel.",
        en: "What may I say as a provider? The EU authorises one health claim for creatine: \"Creatine increases physical performance in successive bursts of short-term, high intensity exercise.\" It applies to a daily intake of 3 grams of creatine. That is all I may say about it. If you have kidney disease or take medication, talk to your doctor or pharmacist first. And the training itself remains the most important part.",
      },
      {
        nl: "## Wat u hiermee doet",
        en: "## What to do with this",
      },
      {
        nl: "Wat ik u meegeef. Plan vaste krachtsessies in uw week en houd ze vol. De methode waar u het langst mee doorgaat, is voor u de beste. Stop soms een paar herhalingen voor het gaatje. Dat is geen luiheid, het geeft uw lichaam ruimte om te herstellen. En kies conditiewerk dat bij uw week past. Kort en pittig of lang en rustig, voor allebei is er bewijs.",
        en: "What I would leave you with. Plan regular strength sessions into your week and keep them up. The method you stick with longest is the best one for you. Sometimes stop a few repetitions short of the limit. That is not laziness, it gives your body room to recover. And choose endurance work that fits your week. Short and hard or long and easy, there is evidence for both.",
      },
      {
        nl: "## Liever niet alleen?",
        en: "## Rather not on your own?",
      },
      {
        nl: "Dit artikel geeft algemene uitleg. Uw situatie vraagt soms om meer. Wilt u persoonlijke begeleiding, 1-op-1 en in de buitenlucht? Dan kunt u terecht bij [Yin Yang Health](https://yinyanghealth.nl), in de regio Amersfoort en Baarn. Traint u liever in een groep? Dan zijn er ook de [groepslessen](/nl/groepslessen). En wilt u gewoon verder lezen? Alle onderzoeken uit dit artikel staan in de [onderzoeksbibliotheek](/nl/onderzoeken).",
        en: "This article offers general information. Your situation sometimes calls for more. Would you like personal coaching, one-on-one and outdoors? Then you are welcome at [Yin Yang Health](https://yinyanghealth.nl) in the Amersfoort and Baarn area. Prefer to train in a group? Then there are also the [group classes](/en/groepslessen). And if you simply want to read on: every study in this article is in the [research library](/en/onderzoeken).",
      },
    ],
    gerelateerdeSlugs: ["trainen-tot-falen-of-niet", "trainingsschema-van-chatgpt-wat-onderzoek-zegt"],
    evidenceSlugs: [
      "krachttraining-vrouwen-levensloop-kracht-lichaamssamenstelling-2026",
      "krachttraining-niet-tot-falen-versus-falen-2026",
      "geavanceerde-krachttrainingsmethoden-netwerk-meta-analyse-2026",
      "acsm-position-stand-krachttraining",
      "hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026",
      "laagintensief-duurtraining-conditie-cardiometabool-werkende-volwassenen-2026",
      "slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026",
      "creatine-krachttraining-sit-to-stand-middelbaar-oud-2026",
      "creatine-umbrella-review-gezondheid-prestatie-2026",
    ],
    status: "published",
    // Gepubliceerd 17-12-2026 op verzoek van Roberto Djaló; eindredactie door de redactie, cijfers tegen de abstracts gecontroleerd.
    review: {
      status: "gereviewd",
      reviewerNaam: "Redactie REZA Health",
      gereviewdOp: "2026-12-17",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "Het artikel bespreekt systematische reviews en meta-analyses; de zekerheid van het bewijs wisselt per uitkomst van hoog tot zeer laag. De meeste studies gingen over gezonde volwassenen; de slaapstudie alleen over 50-plussers met slaapklachten. Bij de creatinestudie van Yao en Niu ging het om vijf kleine studies met enige zorgen over vertekening. Groepsgemiddelden zeggen niets over uw persoonlijke uitkomst.",
        en: "The article discusses systematic reviews and meta-analyses; certainty of evidence ranges from high to very low depending on the outcome. Most studies involved healthy adults; the sleep study only adults aged 50 and over with sleep complaints. The creatine study by Yao and Niu rested on five small trials with some concerns about bias. Group averages say nothing about your personal outcome.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch-, voedings- of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts voordat u met krachttraining of intervaltraining begint of een supplement gebruikt, zeker bij een hart- of vaatziekte, een nieraandoening, slaapklachten, een blessure of medicatiegebruik.",
        en: "This article is intended solely as general educational information. It is not medical, nutritional or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor before starting strength or interval training or using a supplement, especially if you have a heart or vascular condition, kidney disease, sleep complaints, an injury or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-17",
    laatstBijgewerktOp: "2026-12-17",
  },
  // ---- Concept 19-12-2026: krachttraining tijdens afvallen, met of zonder medicatie. ----
  // Bronnen: PubMed-abstracts gelezen op 19-12-2026; van Green 2026 ook de volledige tekst (leeftijd, begeleiding, belangen).
  {
    slug: "afvallen-met-of-zonder-medicatie-krachttraining",
    categorie: { nl: "Krachttraining & Voeding", en: "Strength Training & Nutrition" },
    titel: {
      nl: "Afvallen met of zonder afslankspuit: waarom uw spieren mee moeten trainen",
      en: "Losing weight with or without medication: why your muscles need training too",
    },
    samenvatting: {
      nl: "Wie veel gewicht verliest, verliest niet alleen vet. Een nieuwe studie bij mensen van 50 tot 70 jaar laat zien wat krachttraining daaraan verandert, en wat niet.",
      en: "People who lose a lot of weight do not lose only fat. A new trial in people aged 50 to 70 shows what strength training changes about that, and what it does not.",
    },
    auteur: {
      naam: "Roberto",
      rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" },
    },
    seoTitle: {
      nl: "Afvallen en spierbehoud: wat krachttraining doet | REZA Health & Performance",
      en: "Weight loss and muscle: what strength training does | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Met krachttraining bleef in een nieuwe studie ongeveer 1 kilo meer vetvrije massa behouden en nam de kracht toe. Wat dat betekent als u afvalt.",
      en: "In a new trial, strength training preserved about 1 kilo more lean mass and strength went up. What that means if you are losing weight.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "De weegschaal geeft één getal. Dat getal zegt niet wat u kwijt bent. Wie flink afvalt, verliest vooral vet, maar ook een deel vetvrije massa, en daar horen uw spieren bij. Door de medicijnen die in de volksmond afslankspuit heten, stellen meer mensen de vraag hoe erg dat is en wat u eraan kunt doen.",
        en: "The scale gives you one number. That number does not tell you what you have lost. People who lose a lot of weight lose mostly fat, but also some lean mass, and that includes muscle. Because of the new weight-loss injections, more people are asking how much that matters and what they can do about it.",
      },
      {
        nl: "Dit artikel gaat over training. Of medicatie bij u past, bespreekt u met uw arts. Wij raden geen medicijn aan en ook geen medicijn af.",
        en: "This article is about training. Whether medication is right for you is something to discuss with your doctor. We do not recommend any medicine, nor advise against one.",
      },
      { nl: "## Wat de nieuwe studie liet zien", en: "## What the new trial showed" },
      {
        nl: "Green en collega's volgden 120 volwassenen met overgewicht of obesitas, 50 tot 70 jaar oud en gemiddeld bijna 58. Iedereen kreeg 40 weken lang tirzepatide. De helft deed daarnaast drie keer per week krachttraining onder begeleiding, de andere helft hield het gewone leven aan. Het lot bepaalde wie in welke groep kwam.",
        en: "Green and colleagues followed 120 adults with overweight or obesity, aged 50 to 70 and almost 58 on average. Everyone received tirzepatide for 40 weeks. Half of them also did supervised strength training three times a week, while the other half carried on as usual. Who ended up in which group was decided at random.",
      },
      {
        nl: "Beide groepen vielen ruim 22 kilo af. Op de weegschaal was er dus geen verschil. Daaronder wel: zonder training ging er 4,67 kilo vetvrij weefsel af, met training 3,57 kilo. Dat scheelt ongeveer 1 kilo.",
        en: "Both groups lost just over 22 kilos, so the scale showed no difference. Underneath there was one: without training people lost 4.67 kilos of lean tissue, with training 3.57 kilos. That is a difference of about 1 kilo.",
      },
      {
        nl: "Bij kracht was het contrast groter. Wie niet trainde, werd zwakker: bij het strekken van de benen ging er 4,42 kilo af. Wie wel trainde, werd sterker, met 5,88 kilo erbij op dezelfde oefening, terwijl het lichaamsgewicht net zo hard daalde.",
        en: "The contrast in strength was larger. Those who did not train became weaker, losing 4.42 kilos on the leg extension. Those who did train became stronger, gaining 5.88 kilos on the same exercise, while their body weight fell just as fast.",
      },
      { nl: "## En zonder medicatie?", en: "## And without medication?" },
      {
        nl: "Daar wijst het onderzoek dezelfde kant op. Deller en collega's bundelden in 2026 34 gerandomiseerde studies met 1.455 mensen met overgewicht die minder aten. Wie daarbij ook trainde, hield gemiddeld 0,87 kilo meer vetvrije massa over. Krachttraining en de combinatie met duurtraining kwamen er het gunstigst uit, maar het verschil tussen de trainingsvormen was niet overtuigend. Het onderzoek staat in onze bibliotheek onder [afvallen, training en vetvrije massa](/nl/onderzoeken/caloriebeperking-training-vetvrije-skeletspiermassa).",
        en: "The research there points in the same direction. In 2026, Deller and colleagues pooled 34 randomised trials in 1,455 people with overweight who were eating less. Those who also exercised kept 0.87 kilos more lean mass on average. Strength training and its combination with endurance training had the most favourable estimates, but the difference between types of training was not convincing. The study is in our library under [weight loss, training and lean mass](/en/onderzoeken/caloriebeperking-training-vetvrije-skeletspiermassa).",
      },
      {
        nl: "Genoeg eiwit helpt ook, al is het effect kleiner dan vaak wordt beweerd: gemiddeld 0,26 kilo extra behoud in [33 studies](/nl/onderzoeken/hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026). Meer daarover leest u in ons artikel over [eiwitinname](/nl/blog/eiwitinname-hoeveelheid-timing).",
        en: "Enough protein helps too, although the effect is smaller than often claimed: 0.26 kilos of extra lean mass preserved on average across [33 trials](/en/onderzoeken/hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026). Read more in our article on [protein intake](/en/blog/eiwitinname-hoeveelheid-timing).",
      },
      { nl: "## Kost medicatie meer spier dan gewoon afvallen?", en: "## Does medication cost more muscle than dieting?" },
      {
        nl: "Dat is nog niet duidelijk. Eisa en Barood vergeleken in 2026 20 gerandomiseerde studies. Van het verloren gewicht was bij de medicijnen 25 tot 39 procent vetvrije massa, afhankelijk van het middel. Bij een leefstijlprogramma was dat ongeveer 26 procent, en bij een leefstijlprogramma met krachttraining 17,5 procent.",
        en: "That is not clear yet. In 2026, Eisa and Barood compared 20 randomised trials. With the medicines, 25 to 39 percent of the weight lost was lean mass, depending on the drug. With a lifestyle programme it was about 26 percent, and with a lifestyle programme that included strength training 17.5 percent.",
      },
      {
        nl: "Die percentages komen grotendeels uit verschillende studies met verschillende deelnemers. U kunt ze dus niet zomaar naast elkaar leggen alsof het één wedstrijd was.",
        en: "Those percentages largely come from different trials with different participants. So you cannot simply line them up as if it had been one contest.",
      },
      { nl: "## Wat dit niet zegt", en: "## What this does not say" },
      {
        nl: "Vetvrije massa is niet hetzelfde als spier. De scan telt ook water en organen mee. Krachttraining remde het verlies in de nieuwe studie, maar voorkwam het niet. De deelnemers hadden geen diabetes of hart- en vaatziekte en trainden drie keer per week een uur met een begeleider. Of minder training hetzelfde doet, is hier niet onderzocht. Ook weten we niet of die ene kilo jaren later verschil maakt.",
        en: "Lean mass is not the same as muscle. The scan also counts water and organs. In the new trial, strength training slowed the loss but did not prevent it. Participants had no diabetes or cardiovascular disease and trained for an hour three times a week with a supervisor. Whether less training does the same was not tested here. Nor do we know whether that one kilo makes a difference years later.",
      },
      {
        nl: "Goed om te weten: fabrikant Eli Lilly leverde het medicijn, las het onderzoeksplan en een conceptversie van het artikel. Volgens de onderzoekers had het bedrijf geen rol in de uitvoering. Enkele auteurs kregen eerder sprekersvergoedingen van fabrikanten van deze middelen.",
        en: "Good to know: the manufacturer, Eli Lilly, supplied the drug and reviewed the protocol and a draft of the paper. According to the researchers the company had no role in conducting the trial. Several authors have received speaker fees from manufacturers of these medicines.",
      },
      { nl: "## Eén stap voor morgen", en: "## One step for tomorrow" },
      {
        nl: "Bent u aan het afvallen? Zet dan twee vaste momenten voor krachttraining in uw agenda en schrijf per oefening op welk gewicht u gebruikt. Blijft dat gelijk of gaat het omhoog terwijl de weegschaal daalt, dan weet u iets wat de weegschaal niet laat zien. Twee keer is een haalbaar begin en niet de hoeveelheid uit de studie. Hoe weinig al zin heeft, leest u in ons artikel over [de minimale dosis krachttraining](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        en: "Are you losing weight? Put two fixed strength sessions in your diary and write down the weight you use for each exercise. If that holds steady or goes up while the scale goes down, you know something the scale does not show. Twice a week is a manageable start, not the amount used in the trial. How little is already worthwhile is covered in our article on [the minimum dose of strength training](/en/blog/minimale-effectieve-dosis-krachttraining).",
      },
      { nl: "## Wanneer u eerst overlegt", en: "## When to check first" },
      {
        nl: "Gebruikt u afslankmedicatie of andere medicijnen, eet u door de medicatie erg weinig, voelt u zich duizelig of zwak, of heeft u een aandoening? Overleg dan met uw arts voordat u begint met krachttraining. Verander nooit zelf iets aan uw medicatie op basis van een artikel.",
        en: "Are you taking weight-loss medication or other medicines, eating very little because of it, feeling dizzy or weak, or do you have a medical condition? Then talk to your doctor before you start strength training. Never change your medication because of an article.",
      },
      {
        nl: "Dit artikel is algemene uitleg en geen medisch advies. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_afvallen_spierbehoud). Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen) of de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education, not medical advice. Would you like to train with a coach? See the [group classes](/en/groepslessen) or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["eiwitinname-hoeveelheid-timing", "minimale-effectieve-dosis-krachttraining"],
    evidenceSlugs: ["caloriebeperking-training-vetvrije-skeletspiermassa", "hogere-eiwitinname-vetvrije-massa-bij-afvallen-2026"],
    aanvullendeBronnen: [
      {
        citaat: "Green DJ, Haynes A, Underwood DR, Winterton ER, et al. Resistance exercise to attenuate lean mass loss during tirzepatide therapy for obesity: a randomized controlled trial. Nat Med 2026 (online 9 november 2026).",
        doi: "10.1038/s41591-026-04752-5",
        pmid: "43003902",
      },
      {
        citaat: "Eisa N, Barood O. Lean Mass Changes With Incretin Therapy Versus Lifestyle Intervention: A Systematic Review and Meta-Analysis of Randomised Controlled Trials. Diabetes Obes Metab 2026;28(6):4818-4827.",
        doi: "10.1111/dom.70666",
        pmid: "41877354",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_afvallen_spierbehoud",
    status: "published",
    // Gepubliceerd 19-12-2026 na lezing en juridisch akkoord van Roberto Djaló (Geneesmiddelenwet). Cijfers tegen de bronnen en Engels tegen Nederlands gecontroleerd door de redactie.
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-19",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De nieuwe studie had 120 deelnemers van 50 tot 70 jaar zonder diabetes of hart- en vaatziekte, die onder begeleiding trainden; de fabrikant leverde het medicijn. Vetvrije massa is niet hetzelfde als spiermassa. De percentages per middel komen grotendeels uit verschillende studies en zijn niet rechtstreeks te vergelijken. Van die overzichtsstudie is alleen de samenvatting gelezen.",
        en: "The new trial had 120 participants aged 50 to 70 without diabetes or cardiovascular disease, who trained under supervision; the manufacturer supplied the drug. Lean mass is not the same as muscle mass. The percentages per drug largely come from different studies and cannot be compared directly. Only the abstract of that review was read.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch-, voedings- of trainingsadvies, geen aanbeveling van een geneesmiddel en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Bespreek medicatie altijd met uw arts en overleg ook voordat u met krachttraining begint als u medicijnen gebruikt of een aandoening heeft.",
        en: "This article is intended solely as general educational information. It is not medical, nutritional or training advice, does not recommend any medicine and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Always discuss medication with your doctor, and also check before starting strength training if you take medication or have a medical condition.",
      },
    },
    gepubliceerdOp: "2026-12-19",
    laatstBijgewerktOp: "2026-12-19",
  },
  // ---- 19-12-2026: 's avonds trainen en slaap. ----
  // Bronnen: alleen de PubMed-abstracts gelezen op 19-12-2026.
  {
    slug: "s-avonds-trainen-en-slaap",
    categorie: { nl: "Herstel & Slaap", en: "Recovery & Sleep" },
    titel: {
      nl: "Alleen 's avonds tijd om te trainen? Dit weten we over uw slaap",
      en: "Only have time to train in the evening? What we know about your sleep",
    },
    samenvatting: {
      nl: "'s Avonds trainen zou slecht zijn voor de nachtrust. Nieuwe overzichtsstudies vinden daar weinig bewijs voor, al spreken ze elkaar op één punt tegen.",
      en: "Evening training is said to be bad for sleep. New reviews find little evidence for that, although they contradict each other on one point.",
    },
    auteur: {
      naam: "Roberto",
      rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" },
    },
    seoTitle: {
      nl: "'s Avonds trainen en slaap: wat we weten | REZA Health & Performance",
      en: "Evening training and sleep: what we know | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Slaapt u slechter als u 's avonds traint? Gemiddeld niet duidelijk, blijkt uit nieuwe overzichtsstudies. Wat dat betekent als alleen de avond vrij is.",
      en: "Do you sleep worse after training in the evening? On average not clearly, new reviews show. What that means if evenings are all you have.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Het werk is klaar, er is gegeten en om half acht is er eindelijk ruimte. Dan komt de twijfel: lig ik straks wakker als ik nu nog ga trainen? Voor veel mensen met een volle dag is dat geen detail. Als de avond afvalt, valt de training af.",
        en: "Work is done, dinner is over and at half past seven there is finally some room. Then comes the doubt: will I lie awake tonight if I train now? For many people with full days that is no small matter. If the evening is ruled out, so is the training.",
      },
      { nl: "## Ochtend en avond naast elkaar", en: "## Morning and evening side by side" },
      {
        nl: "Souabni en collega's zetten in 2026 25 studies op een rij die trainen in de ochtend vergeleken met trainen in de avond. Voor de meeste slaapmaten vonden ze geen duidelijk voordeel van de ochtend.",
        en: "In 2026, Souabni and colleagues reviewed 25 studies comparing morning with evening exercise. For most measures of sleep they found no clear advantage for the morning.",
      },
      {
        nl: "Op één punt was er wel verschil. Na trainen in de avond lagen mensen 's nachts wat langer wakker nadat ze eerst in slaap waren gevallen. De onderzoekers noemen dat een bescheiden effect en manen tot voorzichtigheid, omdat kleine studies het beeld kunnen vertekenen. Het verschil leek groter bij intensieve training.",
        en: "On one point there was a difference. After evening exercise, people spent somewhat more time awake during the night after first falling asleep. The researchers call this a modest effect and urge caution, because small studies may be distorting the picture. The difference seemed larger with intense exercise.",
      },
      { nl: "## Een tweede overzicht zegt iets anders", en: "## A second review says something different" },
      {
        nl: "Jiao en collega's bundelden in december 2026 22 studies bij gezonde volwassenen naar één avondtraining en de nacht erna. Zij vonden juist een iets efficiëntere slaap: van de tijd in bed werd een groter deel geslapen. De totale slaapduur, de tijd om in slaap te vallen en de ervaren slaapkwaliteit veranderden niet aantoonbaar.",
        en: "In December 2026, Jiao and colleagues pooled 22 studies in healthy adults on a single evening session and the night that followed. They found slightly more efficient sleep: a larger share of the time in bed was spent asleep. Total sleep time, time to fall asleep and perceived sleep quality did not demonstrably change.",
      },
      {
        nl: "Dat lijkt te botsen met het eerste overzicht. Een deel van de verklaring kan zijn dat de vraag anders was: het ene overzicht vergelijkt avond met ochtend, het andere kijkt naar de nacht na één avondtraining. Dat is mijn lezing en geen uitkomst van de studies. Over de hoofdlijn zijn ze het eens: geen van beide laat zien dat trainen in de avond de nacht gemiddeld bederft.",
        en: "That seems to clash with the first review. Part of the explanation may be that the question differed: one review compares evening with morning, the other looks at the night after one evening session. That is my reading, not a finding of the studies. On the main point they agree: neither shows that evening training ruins the night on average.",
      },
      { nl: "## En als u al slecht slaapt?", en: "## And if you already sleep badly?" },
      {
        nl: "Onderzoekers van het Leids Universitair Medisch Centrum lieten mensen van 60 tot 80 jaar met slapeloosheidsklachten twee weken 's ochtends bewegen en twee weken 's avonds, tussen half acht en half negen. Van 31 deelnemers waren er slaapgegevens. De ernst van de klachten verschilde niet aantoonbaar tussen de twee periodes. Na ochtendbeweging lag de nacht wel iets vroeger.",
        en: "Researchers at Leiden University Medical Center had people aged 60 to 80 with symptoms of insomnia exercise in the morning for two weeks and in the evening, between half past seven and half past eight, for another two. Sleep data were available for 31 participants. The severity of their symptoms did not demonstrably differ between the two periods. After morning exercise the night did shift slightly earlier.",
      },
      {
        nl: "Het is een kleine studie, dus een klein verschil kan gemist zijn. Breder gekeken hangt bewegen bij 50-plussers met slaapproblemen samen met een betere ervaren slaap. Dat onderzoek vindt u in onze bibliotheek onder [slaapkwaliteit na uw vijftigste](/nl/onderzoeken/slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026).",
        en: "It is a small trial, so a small difference may have been missed. More broadly, exercise in people over 50 with sleep problems is linked to better perceived sleep. You can find that research in our library under [sleep quality after fifty](/en/onderzoeken/slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026).",
      },
      { nl: "## Maakt het tijdstip uit voor het resultaat?", en: "## Does the time of day matter for results?" },
      {
        nl: "Bij mensen met overgewicht maakte het voor de lichaamssamenstelling weinig uit of ze 's ochtends of later op de dag trainden. Dat leest u bij [tijdstip van trainen](/nl/onderzoeken/tijdstip-van-trainen-overgewicht-2026). Hoe u training in een drukke week past, staat in ons artikel over [krachttraining in een volle agenda](/nl/blog/krachttraining-volle-agenda-ondernemers).",
        en: "In people with overweight it made little difference to body composition whether they trained in the morning or later in the day. See [time of day and training](/en/onderzoeken/tijdstip-van-trainen-overgewicht-2026). How to fit training into a busy week is covered in our article on [strength training with a full diary](/en/blog/krachttraining-volle-agenda-ondernemers).",
      },
      { nl: "## Wat dit niet zegt", en: "## What this does not say" },
      {
        nl: "Dit zijn gemiddelden van groepen. Sommige mensen slapen na een late, zware training echt slechter, en dan telt uw eigen ervaring. De samenvattingen geven geen grens in uren waarna trainen onverstandig wordt. Ze gaan bovendien over bewegen in het algemeen en niet alleen over krachttraining.",
        en: "These are group averages. Some people really do sleep worse after a late, hard session, and then your own experience counts. The abstracts give no cut-off in hours after which training becomes unwise. They also cover exercise in general, not only strength training.",
      },
      { nl: "## Eén stap voor morgen", en: "## One step for tomorrow" },
      {
        nl: "Is de avond uw enige moment, gebruik het dan. Noteer twee weken lang elke ochtend een cijfer voor uw nacht en zet erbij of u de avond ervoor trainde. Ziet u een patroon, begin dan eerder of plan de zwaarste training op een andere dag. Ziet u niets, dan hoeft u er niet over te piekeren.",
        en: "If the evening is your only slot, use it. For two weeks, write down a score for your night each morning and note whether you trained the evening before. If you see a pattern, start earlier or move the hardest session to another day. If you see nothing, there is no need to worry about it.",
      },
      { nl: "## Wanneer u beter eerst overlegt", en: "## When to check first" },
      {
        nl: "Slaapt u al weken slecht, snurkt u zwaar met ademstops of bent u overdag zo moe dat het gevaarlijk wordt? Ga dan naar uw huisarts. Dat geldt ook als u een hart- of vaatziekte heeft of medicijnen gebruikt en met zwaardere training wilt beginnen.",
        en: "Have you been sleeping badly for weeks, do you snore heavily with pauses in breathing, or are you so tired during the day that it becomes dangerous? Then see your GP. The same applies if you have a heart or vascular condition or take medication and want to start harder training.",
      },
      {
        nl: "Dit artikel is algemene uitleg en geen medisch advies. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_avondtraining_slaap). Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen) of de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education, not medical advice. Would you like to train with a coach? See the [group classes](/en/groepslessen) or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["krachttraining-volle-agenda-ondernemers", "slaaptekort-en-prestatie"],
    evidenceSlugs: ["slaapkwaliteit-niet-medicamenteuze-interventies-50-plus-netwerk-2026", "tijdstip-van-trainen-overgewicht-2026"],
    aanvullendeBronnen: [
      {
        citaat: "Souabni M, Del Sordo GC, Saurel M, Peyrel P, et al. Effects of morning versus evening exercise on sleep: a systematic review of comparative studies with a meta-analysis of randomized controlled trials. Sleep Med Rev 2026;90:102358.",
        doi: "10.1016/j.smrv.2026.102358",
        pmid: "42632303",
      },
      {
        citaat: "Jiao M, Bao Z, Li Z, Huang F, Peng X, Wang S. Effects of Acute Evening Exercise on Same-Night Sleep in Healthy Adults: A Systematic Review and Meta-Analysis. Behav Sleep Med 2026:1-19 (online 16 december 2026).",
        doi: "10.1080/15402002.2026.2775485",
        pmid: "43196447",
      },
      {
        citaat: "Albalak G, Noordam R, van der Elst M, Drop T, et al. The effect of physical activity timing on insomnia and sleep quality: a randomized cross-over trial in older adults. Sleep Med 2027;149:109332 (online 23 oktober 2026).",
        doi: "10.1016/j.sleep.2026.109332",
        pmid: "42945713",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_avondtraining_slaap",
    status: "published",
    // Gepubliceerd 19-12-2026 na lezing en akkoord van Roberto Djaló. Cijfers tegen de abstracts en Engels tegen Nederlands gecontroleerd door de redactie.
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-19",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "Van de drie nieuwe studies zijn alleen de samenvattingen gelezen. De overzichtsstudies gaan over bewegen in het algemeen en spreken elkaar op één punt tegen. De Leidse studie was klein en ging over mensen van 60 tot 80 jaar met slapeloosheidsklachten. Groepsgemiddelden zeggen niets over uw persoonlijke nacht.",
        en: "Only the abstracts of the three new studies were read. The reviews cover exercise in general and contradict each other on one point. The Leiden trial was small and involved people aged 60 to 80 with symptoms of insomnia. Group averages say nothing about your personal night.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg een arts bij aanhoudende slaapklachten, en voordat u met zwaardere training begint als u een hart- of vaatziekte heeft of medicijnen gebruikt.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult a doctor if sleep complaints persist, and before starting harder training if you have a heart or vascular condition or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-19",
    laatstBijgewerktOp: "2026-12-19",
  },
  // ---- 19-12-2026: beweegpauzes op het werk. ----
  // Bronnen: PubMed-abstracts gelezen op 19-12-2026; van Zhuang 2026 ook delen van de volledige tekst (duur en frequentie van de pauzes).
  {
    slug: "beweegpauzes-op-het-werk-hoofd-en-nek",
    categorie: { nl: "Gedrag & Gewoontes", en: "Behaviour & Habits" },
    titel: {
      nl: "Even opstaan van uw bureau: wat het wel en niet doet voor uw hoofd en uw nek",
      en: "Getting up from your desk: what it does and does not do for your head and neck",
    },
    samenvatting: {
      nl: "Korte pauzes tijdens het zitten lijken plannen en geheugen een klein beetje te helpen. Voor aandacht is dat niet aangetoond, en een andere stoel of een ander bureau lost nekklachten meestal niet op.",
      en: "Short breaks from sitting seem to help planning and memory a little. For attention this has not been shown, and a different chair or desk usually does not solve neck complaints.",
    },
    auteur: {
      naam: "Roberto",
      rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" },
    },
    seoTitle: {
      nl: "Beweegpauzes op het werk: wat helpt echt? | REZA Health & Performance",
      en: "Movement breaks at work: what really helps? | REZA Health & Performance",
    },
    seoDescription: {
      nl: "Korte beweegpauzes geven een klein effect op plannen en geheugen, met lage zekerheid. Wat onderzoek zegt over uw hoofd, uw nek en uw werkplek.",
      en: "Short movement breaks have a small effect on planning and memory, with low certainty. What research says about your head, your neck and your desk.",
    },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      {
        nl: "Het is drie uur 's middags. U zit sinds de lunch achter uw scherm, leest dezelfde alinea voor de derde keer en trekt ongemerkt uw schouders op. Even opstaan voelt dan als een goed idee. Is het dat ook?",
        en: "It is three in the afternoon. You have been at your screen since lunch, you are reading the same paragraph for the third time and your shoulders have crept up without you noticing. Getting up for a moment feels like a good idea. Is it?",
      },
      { nl: "## Voor uw hoofd: een klein effect", en: "## For your head: a small effect" },
      {
        nl: "Zhuang en collega's bundelden in 2026 21 experimenten met samen 433 deelnemers. Iedereen zat een keer lang achter elkaar en een andere keer met korte onderbrekingen om te staan of te bewegen. Met onderbrekingen ging het iets beter bij taken voor geheugen en voor wat onderzoekers executieve functies noemen: plannen, schakelen en u niet laten afleiden.",
        en: "In 2026, Zhuang and colleagues pooled 21 experiments with 433 participants in total. Everyone sat for a long stretch on one occasion and, on another, with short breaks to stand or move. With breaks, people did slightly better on tasks for memory and for what researchers call executive function: planning, switching and resisting distraction.",
      },
      {
        nl: "Bij aandacht vonden ze geen duidelijke verbetering. De zekerheid van het bewijs is laag, en de meeste metingen vonden plaats in een laboratorium of een nagebootste werkomgeving, rond één zitperiode. Over uw productiviteit na een maand pauzes nemen zegt dit dus niets.",
        en: "For attention they found no clear improvement. The certainty of the evidence is low, and most measurements took place in a laboratory or a simulated workplace, around a single period of sitting. So this says nothing about your productivity after a month of taking breaks.",
      },
      { nl: "## Hoe lang en hoe vaak?", en: "## How long and how often?" },
      {
        nl: "Een vast recept is er niet. De pauzes in de experimenten duurden van een halve minuut tot een kwartier, en een onderbreking per halfuur kwam het vaakst voor. Wandelen gaf een redelijk constant beeld. De onderzoekers zeggen er zelf bij dat dit te weinig is voor een voorschrift.",
        en: "There is no fixed recipe. The breaks in the experiments lasted from half a minute to a quarter of an hour, and one break every half hour was the most common. Walking gave a fairly consistent picture. The researchers themselves add that this is not enough for a prescription.",
      },
      { nl: "## Voor uw nek: verwacht niet te veel van een nieuwe stoel", en: "## For your neck: do not expect too much from a new chair" },
      {
        nl: "Bij nek- en schouderklachten op het werk denken veel mensen eerst aan een betere stoel of een ander bureau. Cochrane, bekend om strenge overzichtsstudies, bekeek in oktober 2026 20 studies met 2.478 deelnemers naar zulke ergonomische aanpassingen, waaronder meubilair en voorlichting. Vergeleken met niets doen of de gebruikelijke zorg maakten ze mogelijk weinig tot geen verschil voor pijn, en waarschijnlijk weinig tot geen verschil voor hoe goed mensen konden functioneren.",
        en: "For neck and shoulder complaints at work, many people first think of a better chair or a different desk. In October 2026, Cochrane, known for its strict reviews, examined 20 studies with 2,478 participants on such ergonomic measures, including furniture and education. Compared with doing nothing or usual care, they may make little to no difference to pain, and probably make little to no difference to how well people could function.",
      },
      {
        nl: "Dat is een oordeel over mensen die al klachten hebben, en over aanpassingen van de werkplek. Het bewijst niet dat opstaan zinloos is voor uw nek. Het betekent wel dat een duur bureau geen behandeling is.",
        en: "That verdict concerns people who already have complaints, and changes to the workplace. It does not prove that getting up is pointless for your neck. It does mean that an expensive desk is not a treatment.",
      },
      { nl: "## Pauzes vervangen geen training", en: "## Breaks do not replace training" },
      {
        nl: "Opstaan is een aanvulling. De [richtlijn van de Wereldgezondheidsorganisatie](/nl/onderzoeken/who-richtlijnen-fysieke-activiteit-2020) adviseert volwassenen 150 tot 300 minuten matig intensief bewegen per week, en daarnaast op minstens twee dagen spierversterkende oefeningen. Hoe u dat klein begint, leest u in ons artikel over [de minimale dosis krachttraining](/nl/blog/minimale-effectieve-dosis-krachttraining).",
        en: "Getting up is an addition. The [World Health Organization guideline](/en/onderzoeken/who-richtlijnen-fysieke-activiteit-2020) advises adults to do 150 to 300 minutes of moderate activity a week, plus muscle-strengthening exercise on at least two days. How to start small is covered in our article on [the minimum dose of strength training](/en/blog/minimale-effectieve-dosis-krachttraining).",
      },
      { nl: "## Eén stap voor morgen", en: "## One step for tomorrow" },
      {
        nl: "Koppel het opstaan aan iets wat u toch al doet. Loop tijdens elk telefoongesprek, of haal na elke vergadering zelf water. Zo hoeft u geen wekker te zetten. Waarom zo'n vaste koppeling helpt, staat in ons artikel over [gewoontes](/nl/blog/gewoontes-vormen-voor-consistentie).",
        en: "Link getting up to something you already do. Walk during every phone call, or fetch your own water after every meeting. That way you do not need an alarm. Why such a fixed link helps is explained in our article on [habits](/en/blog/gewoontes-vormen-voor-consistentie).",
      },
      { nl: "## Wanneer u beter hulp zoekt", en: "## When to seek help" },
      {
        nl: "Houdt nek- of schouderpijn aan, straalt de pijn uit naar uw arm, of heeft u tintelingen of krachtverlies? Ga dan naar uw huisarts of fysiotherapeut. Werkt u in loondienst, dan kunt u ook bij de bedrijfsarts terecht.",
        en: "Does neck or shoulder pain persist, does it radiate into your arm, or do you have tingling or loss of strength? Then see your GP or physiotherapist. If you are employed, you can also turn to your occupational physician.",
      },
      {
        nl: "Dit artikel is algemene uitleg en geen medisch advies. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_beweegpauzes). Wilt u trainen onder begeleiding? Kijk dan bij de [groepslessen](/nl/groepslessen) of de [1-op-1 training](/nl/personal-training).",
        en: "This article is general education, not medical advice. Would you like to train with a coach? See the [group classes](/en/groepslessen) or [one-on-one training](/en/personal-training).",
      },
    ],
    gerelateerdeSlugs: ["gewoontes-vormen-voor-consistentie", "minimale-effectieve-dosis-krachttraining"],
    evidenceSlugs: ["who-richtlijnen-fysieke-activiteit-2020"],
    aanvullendeBronnen: [
      {
        citaat: "Zhuang M, Yin M, Liu Z, Xiao N, et al. Acute cognitive effects of interruptions to prolonged sitting with brief standing or physical activity breaks: a systematic review and three-level meta-analysis. Int J Behav Nutr Phys Act 2026;23(1).",
        doi: "10.1186/s12966-026-01953-6",
        pmid: "42443952",
      },
      {
        citaat: "Mehta P, Stubbs PW, Tamminga SJ, Trøstrup J, et al. Ergonomic interventions for treating work-related complaints of the arm, neck or shoulder in adults. Cochrane Database Syst Rev 2026;10(10):CD014644.",
        doi: "10.1002/14651858.CD014644.pub2",
        pmid: "42946017",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_beweegpauzes",
    status: "published",
    // Gepubliceerd 19-12-2026 na lezing en akkoord van Roberto Djaló. Cijfers tegen de abstracts en Engels tegen Nederlands gecontroleerd door de redactie.
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-19",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De experimenten over beweegpauzes waren kortdurend en vonden vooral plaats in een laboratorium of nagebootste werkomgeving; de zekerheid van het bewijs is laag. De Cochrane-review gaat over ergonomische aanpassingen bij mensen met klachten, niet over beweegpauzes, en daarvan is alleen de samenvatting gelezen.",
        en: "The experiments on movement breaks were short and mostly took place in a laboratory or simulated workplace; the certainty of the evidence is low. The Cochrane review covers ergonomic measures in people with complaints, not movement breaks, and only its abstract was read.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Raadpleeg uw huisarts of fysiotherapeut bij aanhoudende of uitstralende pijn, tintelingen of krachtverlies.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult your GP or physiotherapist if you have persistent or radiating pain, tingling or loss of strength.",
      },
    },
    gepubliceerdOp: "2026-12-19",
    laatstBijgewerktOp: "2026-12-19",
  },
  {
    slug: "korte-sprints-of-doorfietsen",
    categorie: { nl: "Conditie", en: "Fitness" },
    titel: { nl: "Weinig tijd voor uw conditie: korte sprints of gewoon doorfietsen?", en: "Short on time for your fitness: brief sprints or steady cycling?" },
    samenvatting: { nl: "Een paar sprints of een half uur doorfietsen? Een vergelijking van 44 studies geeft een klein voordeel voor sprints, bij vooral jonge volwassenen. Wat u daar op latere leeftijd aan heeft.", en: "A few sprints or half an hour of steady cycling? A comparison of 44 trials shows a small advantage for sprints, mostly in young adults. What that means for you later in life." },
    auteur: {
      naam: "Roberto",
      rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" },
    },
    seoTitle: { nl: "Sprints of duurtraining bij weinig tijd | REZA Health & Performance", en: "Sprints or endurance training when time is short | REZA Health & Performance" },
    seoDescription: { nl: "Korte sprints of doorfietsen voor uw conditie? Wat 44 studies laten zien, hoeveel tijd het echt scheelt en hoe u verstandig begint.", en: "Short sprints or steady cycling for your fitness? What 44 trials show, how much time it really saves and how to start sensibly." },
    ogImage: "/og/reza-og-nl.png",
    inhoud: [
      { nl: "Een fietstocht van een uur past niet in elke week. Dan klinkt het aantrekkelijk: een paar sprints van dertig seconden en u bent klaar. Dit najaar verscheen een grote vergelijking van die twee manieren van trainen. De sprints komen er goed uit, maar minder overtuigend dan u misschien verwacht.", en: "An hour on the bike does not fit into every week. That makes the alternative sound appealing: a few thirty-second sprints and you are done. A large comparison of these two ways of training was published this autumn. The sprints did well, but less convincingly than you might expect." },
      { nl: "## Wat er vergeleken is", en: "## What was compared" },
      { nl: "Li en collega's verzamelden 44 studies met samen 1.034 gezonde volwassenen. De ene groep deed sprints: voluit of bijna, meestal 10 tot 30 seconden, met rust ertussen. De andere groep trainde meestal 20 tot 60 minuten achter elkaar in een matig tempo. U ademt dan sneller, maar kunt nog praten. De trainingsperiode duurde 2 tot 16 weken.", en: "Li and colleagues gathered 44 trials with 1,034 healthy adults in total. One group did sprints: flat out or close to it, usually for 10 to 30 seconds, with rest in between. The other group usually trained for 20 to 60 minutes at a stretch at a moderate pace. You breathe faster then, but can still talk. The training period lasted 2 to 16 weeks." },
      { nl: "De sprinters gingen iets meer vooruit in VO2max per kilo lichaamsgewicht, een gangbare maat voor conditie. Het verschil was klein. Zonder correctie voor lichaamsgewicht was er geen aantoonbaar verschil. Een volgende studie kan ook geen verschil vinden, of juist een voordeel voor doortrainen in een matig tempo.", en: "The sprinters improved slightly more in VO2max per kilogram of body weight, a common measure of fitness. The difference was small. Without adjusting for body weight there was no clear difference. A future study could also find no difference, or an advantage for training at a moderate pace." },
      { nl: "Prestaties, zoals een tijdrit, zijn maar in enkele kleine studies gemeten. Ook daar was geen aantoonbaar verschil, maar het bewijs is te zwak om te zeggen dat beide vormen gelijk zijn.", en: "Performance, such as a time trial, was measured in only a few small trials. There was no clear difference there either, but the evidence is too weak to say that both approaches are equal." },
      { nl: "## Geldt dat ook als u vijftig of zestig bent?", en: "## Does this apply if you are fifty or sixty?" },
      { nl: "Dat laat deze vergelijking niet zien. De deelnemers waren volgens de onderzoekers 18 tot 48 jaar oud, en de meeste groepen waren gemiddeld in de twintig. Voor mensen van middelbare leeftijd en ouder is er een kleinere overzichtsstudie uit 2021: 14 studies met 429 deelnemers. Ook daar verbeterde de conditie met beide vormen, en iets meer met intervallen. Dat gold ook voor de studies met sprints. Deze overzichtsstudie staat in onze bibliotheek onder [intervaltraining en duurtraining bij ouderen](/nl/onderzoeken/interval-training-versus-matig-intensief-duurtraining-ouderen).", en: "This comparison does not show that. According to the researchers the participants were aged 18 to 48, and most groups were in their twenties on average. For middle-aged and older people there is a smaller review from 2021: 14 trials with 429 participants. There too, fitness improved with both approaches, and slightly more with intervals. That was also true of the trials that used sprints. You can find this review in our library under [interval and endurance training in older adults](/en/onderzoeken/interval-training-versus-matig-intensief-duurtraining-ouderen)." },
      { nl: "Interval betekent trouwens niet altijd voluit sprinten. Het kan ook gaan om enkele minuten stevig doorwerken, afgewisseld met rustige minuten. Een [Cochrane-review over intervaltraining](/nl/onderzoeken/hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026) bij gezonde, inactieve volwassenen tot 64 jaar vond ten opzichte van duurtraining in een matig tempo mogelijk een klein voordeel. De zekerheid daarvan is laag. Meer over die review leest u in ons [jaaroverzicht](/nl/blog/wat-er-in-2026-veranderde-in-fitness).", en: "Intervals do not always mean sprinting flat out, by the way. They can also be a few minutes of solid work alternated with easy minutes. A [Cochrane review of interval training](/en/onderzoeken/hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026) in healthy, inactive adults up to 64 found that it may have a small advantage over endurance training at a moderate pace. The certainty of that is low. There is more on that review in our [review of the year](/en/blog/wat-er-in-2026-veranderde-in-fitness)." },
      { nl: "## Hoeveel tijd scheelt het echt?", en: "## How much time does it really save?" },
      { nl: "Minder dan u zou denken. Neem een schema dat veel in de studies voorkomt: vier tot zes sprints van dertig seconden, met ruim vier minuten rust ertussen. Dat is twee tot drie minuten hard werken, maar u zit volgens onze eigen rekensom een kwartier tot 25 minuten op de fiets. De warming-up komt daar nog bij.", en: "Less than you would think. Take a schedule that is common in the trials: four to six sprints of thirty seconds, with just over four minutes of rest in between. That is two to three minutes of hard work, but by our own calculation you are on the bike for 15 to 25 minutes. The warm-up comes on top of that." },
      { nl: "Fietst u anders een half uur, dan wint u dus weinig. In de studies met dit schema duurde de duurtraining vaak 40 tot 60 minuten, en er bestaan ook kortere sprintschema's. In die gevallen wint u wel tijd.", en: "So if you would otherwise cycle for half an hour, you gain little. In the trials with this schedule the endurance sessions often lasted 40 to 60 minutes, and there are shorter sprint schedules too. In those cases you do save time." },
      { nl: "## Wat dit niet zegt", en: "## What this does not say" },
      { nl: "De meeste deelnemers bewogen vooraf weinig. Wie al regelmatig traint, kan dus een ander resultaat zien. De onderzoekers noemen de zekerheid van het bewijs voor VO2max matig. Mogelijk zijn kleine studies zonder verschil minder vaak gepubliceerd, en dan lijkt het voordeel iets te gunstig.", en: "Most participants did little exercise beforehand. If you already train regularly, your results may be different. The researchers rate the certainty of the evidence for VO2max as moderate. Small trials that found no difference may have been published less often, which would make the advantage look slightly too good." },
      { nl: "Over de veiligheid zeggen deze studies weinig. In de Cochrane-review vermeldde geen enkele studie of er bijwerkingen waren, en het is onduidelijk of erop werd gelet. Alle trainingen daarin waren onder begeleiding. Of u door sprints langer gezond blijft, is hier niet onderzocht.", en: "These studies say little about safety. In the Cochrane review no trial reported whether there were any adverse events, and it is unclear whether anyone was checking for them. All the training in it was supervised. Whether sprints keep you healthy for longer was not studied here." },
      { nl: "## Eén stap voor morgen", en: "## One step for tomorrow" },
      { nl: "Als u weer begint, zou ik kiezen voor doorfietsen in een matig tempo. Het voordeel van sprints is klein, over de veiligheid is weinig bekend en tegenover een half uur fietsen wint u weinig tijd. Zet twee keer een half uur fietsen of stevig wandelen in uw agenda, in een tempo waarin u nog kunt praten. Gaat dat na een paar weken gemakkelijk, ga dan in één van die twee keer vier keer een minuut steviger door, met steeds twee minuten rustig ertussen. Voluit sprinten hoeft niet. Dit is een praktisch begin en geen schema uit een van de studies.", en: "If you are getting started again, I would choose steady cycling at a moderate pace. The advantage of sprints is small, little is known about their safety, and compared with half an hour of cycling you save little time. Put two half-hour sessions of cycling or brisk walking in your diary, at a pace where you can still talk. Once that feels easy after a few weeks, pick up the pace for one minute, four times, in one of those sessions, with two easy minutes in between. There is no need to sprint flat out. This is a practical start, not a programme from any of the studies." },
      { nl: "Conditietraining vervangt krachttraining niet. Hoe weinig krachttraining al zin heeft, leest u in ons artikel over [de minimale dosis](/nl/blog/minimale-effectieve-dosis-krachttraining).", en: "Endurance training does not replace strength training. Our article on [the minimum dose](/en/blog/minimale-effectieve-dosis-krachttraining) explains how little strength training is already worthwhile." },
      { nl: "## Wanneer u eerst overlegt", en: "## When to check first" },
      { nl: "Voluit sprinten is zwaar voor hart en bloedvaten. Heeft u hartklachten, een hoge bloeddruk of een andere aandoening, of gebruikt u medicijnen? Overleg dan met uw huisarts voordat u begint. Heeft u jaren niet gesport, begin dan rustig en ga niet voluit sprinten zonder overleg.", en: "Sprinting flat out is demanding for your heart and blood vessels. Do you have a heart condition or symptoms, high blood pressure or another condition, or do you take medication? Then talk to your GP before you start. If you have not exercised for years, start gently and do not sprint flat out without checking first." },
      { nl: "Stop bij pijn op de borst, duizeligheid of ongewone benauwdheid. Bel direct 112 als pijn of zware druk op de borst niet weggaat als u gaat zitten. Vaak zweet u dan ook, of bent u misselijk, benauwd of duizelig, maar wacht daar niet op.", en: "Stop if you feel chest pain, dizziness or unusual breathlessness. Call 112 immediately if pain or heavy pressure on your chest does not go away when you sit down. Often you will also be sweating, nauseous, short of breath or dizzy, but do not wait for that." },
      { nl: "Dit artikel is algemene uitleg en geen medisch advies. Wilt u weten waar u nu staat? Maak het [Performance Profile](https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_sprints_of_duur). Liever samen uitzoeken wat bij u past? Lees dan over de [1-op-1 training](/nl/personal-training).", en: "This article is general education, not medical advice. Would you rather work out together what suits you? Read about [one-on-one training](/en/personal-training)." },
    ],
    gerelateerdeSlugs: ["wat-er-in-2026-veranderde-in-fitness", "minimale-effectieve-dosis-krachttraining"],
    evidenceSlugs: [
      "interval-training-versus-matig-intensief-duurtraining-ouderen",
      "hiit-cardiometabole-gezondheid-inactieve-volwassenen-cochrane-2026",
    ],
    aanvullendeBronnen: [
      {
        citaat: "Li Y, Xu H, Wang J, Bi Z. Effects of sprint interval training versus moderate-intensity continuous training on physiological adaptations and exercise performance in healthy adults: a systematic review and meta-analysis. BMC Sports Sci Med Rehabil 2026;18(1) (online 29 oktober 2026).",
        doi: "10.1186/s13102-026-02176-9",
        pmid: "43235263",
      },
    ],
    profielCtaUrl:
      "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=januari_2027_sprints_of_duur",
    status: "published",
    // Gepubliceerd 28-12-2026 na lezing en akkoord van Roberto Djaló. Cijfers tegen de bronnen en Engels tegen Nederlands gecontroleerd door de redactie.
    review: {
      status: "gereviewd",
      reviewerNaam: "Roberto Djaló",
      gereviewdOp: "2026-12-28",
      evidenceGeverifieerd: true,
      vertalingenGeverifieerd: true,
      beperkingen: {
        nl: "De nieuwe vergelijking gaat vooral over jonge, weinig actieve volwassenen en programma's van 2 tot 16 weken. Van die studie is de volledige tekst gelezen, zonder de bijlagen; van de twee andere overzichtsstudies alleen de samenvatting. Over de veiligheid van sprints zonder begeleiding is weinig bekend. Het startschema en de tijdsberekening komen van de redactie en niet uit een studie.",
        en: "The new comparison is mainly about young, largely inactive adults and programmes of 2 to 16 weeks. The full text of that study was read, without its supplements; of the two other reviews only the abstract was read. Little is known about the safety of unsupervised sprints. The starting schedule and the time calculation are ours and do not come from a study.",
      },
      medischeDisclaimer: {
        nl: "Dit artikel is uitsluitend bedoeld als algemene educatieve informatie. Het is geen medisch of trainingsadvies en vervangt geen persoonlijke medische beoordeling, diagnose of behandeling. Resultaten verschillen per persoon en worden niet gegarandeerd. Overleg met uw huisarts voordat u met intensieve training begint als u klachten of een aandoening heeft of medicijnen gebruikt.",
        en: "This article is intended solely as general educational information. It is not medical or training advice and does not replace a personal medical assessment, diagnosis or treatment. Results vary between individuals and are not guaranteed. Consult your GP before starting intensive training if you have symptoms or a medical condition, or take medication.",
      },
    },
    gepubliceerdOp: "2026-12-28",
    laatstBijgewerktOp: "2026-12-28",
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
