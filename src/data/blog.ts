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
      nl: "Moet je trainen tot spierfalen voor resultaat?",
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
        nl: "Iedereen heeft wel eens een slechte nacht. Maar wat doet dat met je training de volgende dag? Een systematische en meta-analytische review (Craven et al., 2022) bundelde de evidence over acuut slaaptekort — één nacht of een korte periode met onvoldoende slaap — en fysieke prestaties.",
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
