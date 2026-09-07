/*
 * REZA Health & Performance — Blogstructuur. Nieuwe contentpijler naast
 * de evidence library (src/data/studies.ts) — zelfde discipline: geen
 * verzonnen artikelen live. Component- en datamodel staan klaar met
 * invulvelden voor SEO-title, meta-description, Open Graph-afbeelding,
 * auteur, categorie, datum (gepubliceerd + laatst bijgewerkt) en
 * tweetalige inhoud (`LocalizedText`, hergebruikt van studies.ts).
 */
import type { LocalizedText } from "@/data/studies";

export type BlogAuthor = {
  /** Persoonsnaam — taalonafhankelijk. */
  naam: string;
  rol: LocalizedText;
};

export type BlogStatus = "draft" | "published";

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
  status: BlogStatus;
};

export type BlogPostDraft = BlogPostBase & {
  status: "draft";
  geplandVoor?: string; // optioneel, ISO-datum, geen publicatiedatum
};

export type BlogPostPublished = BlogPostBase & {
  status: "published";
  gepubliceerdOp: string; // ISO-datum
  laatstBijgewerktOp: string; // ISO-datum
};

export type BlogPost = BlogPostDraft | BlogPostPublished;

export const blogPosts: BlogPost[] = [
  // ---- Concept 1: Training — trainen tot spierfalen ----
  {
    slug: "trainen-tot-falen-of-niet",
    categorie: { nl: "Training", en: "Training" },
    titel: {
      nl: "Moet je trainen tot spierfalen voor resultaat?",
      en: "Do you need to train to muscle failure for results?",
    },
    samenvatting: {
      nl: "Een meta-analyse toont aan dat trainen tot het punt waarop geen herhaling meer lukt niet noodzakelijk is voor kracht- of spiermassa-opbouw. Wat wel telt, is voldoende inspanning — niet per se volledig falen.",
      en: "A meta-analysis shows that training to the point where no further rep is possible is not necessary to build strength or muscle mass. What matters is sufficient effort — not necessarily complete failure.",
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
      nl: "Onderzoek laat zien dat trainen tot volledig falen niet vereist is voor kracht en hypertrofie. Lees wat de evidence zegt over inspanningsgraad en herstel.",
      en: "Research shows training to complete failure isn't required for strength and hypertrophy. Read what evidence says about effort level and recovery.",
    },
    ogImage: "/blog/trainen-tot-falen-og.png",
    inhoud: [
      {
        nl: "Veel sporters geloven dat een set pas 'telt' als je hem tot volledig falen uitvoert — het moment waarop je de gewicht niet meer kunt tillen. De wetenschappelijke literatuur geeft echter een genuanceerder beeld.",
        en: "Many athletes believe a set only 'counts' if taken to complete failure — the moment you can no longer lift the weight. The scientific literature, however, paints a more nuanced picture.",
      },
      {
        nl: "Een systematische review met meta-analyse (Grgic et al., 2022) vergeleek krachttraining tot spierfalen met training die eerder stopte. De kernbevinding in de REZA Evidence Library is bescheiden maar bruikbaar: volledig spierfalen is niet noodzakelijk om kracht of spiermassa op te bouwen.",
        en: "A systematic review with meta-analysis (Grgic et al., 2022) compared resistance training to muscular failure with training that stopped earlier. The key finding in the REZA Evidence Library is modest but useful: complete failure is not necessary to build strength or muscle mass.",
      },
      {
        nl: "In de praktijk hoeft volledig falen dus niet het vaste eindpunt van iedere set te zijn. Hoe dicht iemand bij falen traint, blijft een programmeerkeuze die afhangt van oefening, trainingsfase, ervaring en herstel. Dit artikel schrijft geen individuele intensiteit voor.",
        en: "In practice, complete failure does not need to be the fixed endpoint of every set. How close someone trains to failure remains a programming choice shaped by the exercise, training phase, experience and recovery. This article does not prescribe individual intensity.",
      },
      {
        nl: "Bij REZA hanteren we daarom standaard geen 'elke set tot falen'-instructie. De afstand tot falen wordt per oefening, per fase en per cliënt afgestemd — met als uitgangspunt: voldoende prikkel voor adaptatie, onnodige vermoeidheid vermijden. Let op: dit is geen vrijbrief om 'licht' te trainen. De inspanning moet wel voldoende hoog zijn om een adaptatieprikkel te geven.",
        en: "At REZA we therefore don't use a standard 'every set to failure' instruction. The proximity to failure is tailored per exercise, phase, and client — with the principle: sufficient stimulus for adaptation, avoid unnecessary fatigue. Note: this is not a licence to train 'light'. The effort must still be high enough to provide an adaptive stimulus.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["trainen-tot-spierfalen-kracht-hypertrofie"],
    status: "draft",
    geplandVoor: "2026-09-15",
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
      nl: "Een systematische review analyseert hoeveelheid en timing van eiwitinname in relatie tot lichaamssamenstelling en spierfunctie. In de praktische REZA-vertaling komt totale inname eerst, daarna spreiding en pas dan timing.",
      en: "A systematic review analyses protein amount and timing in relation to body composition and muscle function. In REZA's practical interpretation, total intake comes first, followed by distribution and only then timing.",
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
      nl: "Totale dagelijkse eiwitinname is belangrijker dan timing. Lees wat een meta-analyse zegt over de hiërarchie van eiwitinname voor spierbehoud en -opbouw.",
      en: "Total daily protein intake matters more than timing. Read what a meta-analysis says about the hierarchy of protein intake for muscle preservation and growth.",
    },
    ogImage: "/blog/eiwitinname-timing-og.png",
    inhoud: [
      {
        nl: "Er is veel onderzoek gedaan naar of het moment van eiwitinname (vóór of na training, 's ochtends of 's avonds) een verschil maakt voor spieropbouw en -behoud. Een systematische review met meta-analyse van RCT's (Wirth et al., 2020) onderzocht precies deze vraag.",
        en: "Considerable research has examined whether the timing of protein intake (before or after training, morning or evening) makes a difference for muscle building and preservation. A systematic review with meta-analysis of RCTs (Wirth et al., 2020) investigated precisely this question.",
      },
      {
        nl: "De Evidence Library vat deze bron bewust terughoudend samen: zij bekijkt zowel hoeveelheid als tijdstip in relatie tot lichaamssamenstelling en spierfunctie. De praktische volgorde bij REZA is totaal, spreiding en daarna timing. Dat is een prioritering voor begeleiding, geen universele dosering.",
        en: "The Evidence Library deliberately summarises this source cautiously: it examines both amount and timing in relation to body composition and muscle function. REZA's practical order is total intake, distribution and then timing. This is a coaching priority, not a universal dose.",
      },
      {
        nl: "Kijk daarom eerst naar het dagelijkse totaal en vervolgens naar een haalbare spreiding. Timing rond een training is pas een vervolgvraag. Een passende inname is persoonlijk; bij medische vragen hoort beoordeling door een bevoegde zorgprofessional.",
        en: "Start with the daily total, then consider a workable distribution. Timing around training is a later question. Suitable intake is personal; medical questions require assessment by a qualified healthcare professional.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["eiwitinname-en-timing"],
    status: "draft",
    geplandVoor: "2026-09-22",
  },

  // ---- Concept 3: Herstel — acuut slaaptekort ----
  {
    slug: "slaaptekort-en-prestatie",
    categorie: { nl: "Herstel", en: "Recovery" },
    titel: {
      nl: "Wat één nacht slecht slapen met je prestatie doet",
      en: "What one night of poor sleep does to your performance",
    },
    samenvatting: {
      nl: "Een systematische en meta-analytische review toont aan dat acuut slaaptekort (één nacht of een korte periode te weinig slaap) samenhangt met een meetbare afname in fysieke prestaties. Bij structureel slechte slaap past REZA de trainingsbelasting aan in plaats van op te voeren.",
      en: "A systematic and meta-analytic review shows that acute sleep deprivation (one night or a short period of insufficient sleep) is associated with a measurable drop in physical performance. With structurally poor sleep, REZA adjusts training load rather than increasing it.",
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
      nl: "Acuut slaaptekort verlaagt meetbaar je fysieke prestatie. Lees wat een meta-analyse zegt over slaap, herstel en trainingsbelasting.",
      en: "Acute sleep deprivation measurably reduces physical performance. Read what a meta-analysis says about sleep, recovery and training load.",
    },
    ogImage: "/blog/slaaptekort-prestatie-og.png",
    inhoud: [
      {
        nl: "Iedereen heeft wel eens een slechte nacht. Maar wat doet dat met je training de volgende dag? Een systematische en meta-analytische review (Craven et al., 2022) bundelde de evidence over acuut slaaptekort — één nacht of een korte periode met onvoldoende slaap — en fysieke prestaties.",
        en: "Everyone has a bad night sometimes. But what does that do to your training the next day? A systematic and meta-analytic review (Craven et al., 2022) pooled the evidence on acute sleep deprivation — one night or a short period of insufficient sleep — and physical performance.",
      },
      {
        nl: "De kernbevinding is dat een nacht of korte periode met te weinig slaap samenhangt met een meetbare afname in fysieke prestaties. Dat groepsresultaat voorspelt niet exact wat één persoon op één dag zal ervaren. De bron gaat bovendien niet over het vaststellen of behandelen van een slaapstoornis.",
        en: "The key finding is that a night or short period of insufficient sleep is associated with a measurable decrease in physical performance. That group-level result does not predict exactly what one person will experience on a given day. The source also does not diagnose or treat sleep disorders.",
      },
      {
        nl: "Praktisch betekent dit dat slaap geen bijzaak is in een trainingsgesprek. Na een slechte nacht kan de geplande belasting opnieuw worden afgewogen in plaats van automatisch verhoogd. Bij aanhoudende slaapproblemen geeft een blog geen medisch advies; bespreek die met een bevoegde zorgprofessional.",
        en: "Practically, sleep is not an afterthought in a training conversation. After a poor night, the planned load can be reconsidered rather than increased automatically. A blog cannot advise on persistent sleep problems; discuss those with a qualified healthcare professional.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["acuut-slaaptekort-fysieke-prestaties"],
    status: "draft",
    geplandVoor: "2026-09-29",
  },

  // ---- Concept 4: Gedrag/Gewoontes — gewoontevorming ----
  {
    slug: "gewoontes-vormen-voor-consistentie",
    categorie: { nl: "Gedrag & Gewoontes", en: "Behaviour & Habits" },
    titel: {
      nl: "Hoe je bewegen een gewoonte maakt die blijft",
      en: "How to make exercise a habit that sticks",
    },
    samenvatting: {
      nl: "Een meta-analyse met meta-regressie vond dat interventies gericht op gewoontevorming kunnen ondersteunen dat bewegen automatischer wordt. REZA vertaalt dit naar vaste momenten en koppelingen aan bestaande routines, zonder termijn- of resultaatgarantie.",
      en: "A meta-analysis with meta-regression found that habit-formation interventions can support exercise becoming more automatic. REZA translates this into fixed moments and links to existing routines, without a timeline or outcome guarantee.",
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
        nl: "Motivatie wisselt, gewoontes blijven. Dat is de kern van waarom REZA niet op motivatie inzet, maar op structuur. Een meta-analyse met meta-regressie (Ma et al., 2023) onderzocht welke interventies de gewoontevorming rond beweeggedrag effectief versterken.",
        en: "Motivation fluctuates, habits persist. That's the core of why REZA doesn't rely on motivation but on structure. A meta-analysis with meta-regression (Ma et al., 2023) examined which interventions effectively strengthen habit formation around exercise behaviour.",
      },
      {
        nl: "De kernbevinding is dat interventies die zich op gewoontevorming richten de mate kunnen versterken waarin bewegen een automatisme wordt. De praktische REZA-vertaling gebruikt vaste momenten en koppelingen aan bestaande routines. De bron biedt geen garantie dat dit voor iedereen hetzelfde werkt of binnen een vaste termijn lukt.",
        en: "The key finding is that interventions focused on habit formation can strengthen the degree to which exercise becomes automatic. REZA's practical interpretation uses fixed moments and links to existing routines. The source does not guarantee that this works identically for everyone or within a fixed timeframe.",
      },
      {
        nl: "Bij REZA vertalen we dit naar: samen met de cliënt zoeken we naar een vast moment in de week dat logisch aansluit bij bestaande routines, en bouwen we de planning daaromheen. We beloven geen vaste termijn waarop het 'automatisch' gaat — we bouwen de voorwaarden waarbinnen gewoontevorming kans krijgt. Consistentie is een individueel proces, geen garantie.",
        en: "At REZA we translate this into: together with the client we find a fixed moment in the week that logically connects to existing routines, and build the schedule around it. We promise no fixed timeline when it becomes 'automatic' — we create the conditions in which habit formation gets a chance. Consistency is an individual process, not a guarantee.",
      },
    ],
    gerelateerdeSlugs: [],
    evidenceSlugs: ["gewoontevorming-en-beweeggedrag"],
    status: "draft",
    geplandVoor: "2026-10-06",
  },
];

/** Alleen gepubliceerde posts — voor publieke lijsten, sitemap, static params, metadata. */
export const publishedBlogPosts = blogPosts.filter(
  (post): post is BlogPostPublished => post.status === "published",
);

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
