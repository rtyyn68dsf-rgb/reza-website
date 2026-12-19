import type { Dictionary } from "./nl";
import { errorCopy } from "../error-copy";

/**
 * English content. Same structure as `nl`, enforced by the `Dictionary`
 * type and by src/i18n/__tests__/dictionaries.test.ts, so the two never
 * drift apart silently. The tone matches the Dutch copy (precise, calm, no
 * superlatives) rather than translating sentence by sentence.
 *
 * 26 November 2026: one-on-one training is back (REZA Fit is gone). Since 18 December 2026 it runs through Yin Yang Health,
 * and the Strength Tracker and Indoor High Performance Training are off the site. See the
 * comment at the top of `nl.ts` for what the site now does.
 */
export const en: Dictionary = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Research and blog posts on strength, health and performance, translated into practice and expanded every week.",
  },
  nav: {
    home: "Home",
    overReza: "About REZA",
    onderzoeken: "Research library",
    blog: "Blog",
    groepslessen: "Group classes",
    personalTraining: "One-on-one training",
    contact: "Contact",
    privacy: "Privacy statement",
    cookies: "Cookie statement",
    disclaimer: "Disclaimer",
    cookieSettings: "Cookie settings",
    cta: "Read the blog",
    menu: {
      descriptions: {
        onderzoeken: "Open library of research, in plain language",
        groepslessen: "Outdoor training in Baarn and Amersfoort",
        personalTraining: "At Yin Yang Health, one-on-one and outdoors",
        overReza: "Who is behind it and where REZA is heading",
      },
    },
  },
  footer: {
    tagline: "Evidence-based knowledge on strength, health and performance. Open to everyone and expanded every week.",
    rights: "All rights reserved.",
    langSwitchLabel: "Language",
    groups: {
      knowledge: "Knowledge",
      reza: "REZA",
      legal: "Legal",
    },
    locationLabel: "Registered office",
    kvkLabel: "Chamber of Commerce",
    elders: { label: "Also by Roberto Djaló" },
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuLabel: "Menu",
    closeLabel: "Close",
    breadcrumb: "Breadcrumb",
    externalLink: "opens another website",
  },
  facts: {
    formLabel: "Format",
    locationsLabel: "Locations",
    publicationsLabel: "Publications",
    updatedLabel: "Updated",
    articlesLabel: "Blog posts",
    statusLabel: "Status",
  },
  home: {
    meta: {
      title: "Research and blog posts on strength, health and performance | REZA",
      description:
        "REZA Health & Performance, Amersfoort: an open research library and blog posts on training, nutrition and recovery, in plain language.",
    },
    hero: {
      kicker: "Knowledge on strength, health and performance",
      title: "What works, why it works and where the evidence ends.",
      lead: "REZA Health & Performance looks into what research says about training, nutrition and recovery, and writes it up in plain language. The research library and the blog are open to everyone and grow every week.",
      ctaPrimary: "Read the blog",
      ctaSecondary: "See the research library",
      facts: "Free to read · no account needed · a new blog post every month",
      human: "Edited by Roberto Djaló, founder of REZA.",
    },
    routes: {
      label: "Where would you like to start?",
      blogs: { title: "Blog", description: "One question from practice each month, explained clearly.", meta: "{count} articles" },
      library: { title: "Research library", description: "Every study with its strength of evidence, even when it disappoints.", meta: "{count} publications" },
      profile: { title: "Performance Profile", description: "See where your route to a stronger body begins (in Dutch).", meta: "6 minutes" },
    },
    newResearch: {
      badge: "New",
      label: "Research",
      more: "+ {count} more in this round",
    },
    folio: {
      title: "REZA at a glance",
      status: "Live from the data",
      libraryLabel: "Library",
      libraryValue: "{count} publications, updated on {date}",
      articlesLabel: "Blog posts",
      articlesValue: "{count} published, a new one every month",
      groupsLabel: "Group classes",
      groupsValue: "Outdoors, in Baarn and Amersfoort",
      personalLabel: "One-on-one training",
      personalValue: "At Yin Yang Health, outdoors",
      footer: "Library and blog counts update live with every release.",
    },
    research: {
      eyebrow: "Research library",
      title: "Our sources are online, with links",
      lead: "For each study you'll find what was investigated, how strong the evidence is and what it means in practice, with a link to the original publication. Studies that show something other than expected are included too, because they often say more than the confirming ones. New research is added every week.",
      ctaLabel: "See the research library",
      folioStatus: "Live from the library",
      updatedLabel: "Last updated",
      newLabel: "New in the latest round",
      distributionLabel: "Distribution by strength of evidence",
    },
    articles: {
      eyebrow: "Blog",
      title: "Latest blog posts",
      lead: "It often starts with a question someone asks, on Instagram or after a class. Every month we work one out in a blog post, linked to the studies in the library.",
      ctaLabel: "All blog posts",
    },
    groups: {
      eyebrow: "Training together",
      title: "Rather get moving yourself?",
      lead: "Roberto teaches outdoor group classes at Open Air Baarn and Open Air Amersfoort: coached, in a group that counts on you. Rather train one-on-one? Then you train at Yin Yang Health, the training practice of David Otten and Roberto.",
      linkLabel: "About the group classes",
      personalLabel: "About one-on-one training",
    },
  },
  contact: {
    meta: {
      title: "Contact | REZA Health & Performance",
      description:
        "A question about a blog post, a study or a collaboration? Email REZA Health & Performance.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Ask your question by email",
      lead: "A question about a blog post or a study in the library, or an idea for a collaboration? Send an email. You'll get a personal reply.",
      note: "Would you like to train with a coach? Below are the two options: in a group or one-on-one.",
    },
    profileNotice:
      "Thank you for completing your Performance Profile. Would you like to act on your results with a coach? Choose below: training together in a group, or one-on-one training at Yin Yang Health.",
    emailLabel: "Email",
    email: "info@rezahealthandperformance.nl",
    routes: {
      title: "Training with a coach",
      groups: {
        title: "In a group, outdoors",
        description: "Roberto's group classes at Open Air Baarn and Open Air Amersfoort.",
        linkLabel: "See the group classes",
      },
      personal: {
        title: "One-on-one",
        description: "Personal strength training at Yin Yang Health, outdoors in the Amersfoort and Baarn area.",
        linkLabel: "See one-on-one training",
      },
    },
  },
  overReza: {
    meta: {
      title: "About REZA: Roberto Djaló, lawyer and entrepreneur in sport | REZA",
      description:
        "Who is behind REZA Health & Performance, why the knowledge is open to everyone and where you can go to train yourself.",
    },
    eyebrow: "About REZA",
    margin: [
      { label: "Founder", value: "Roberto Djaló" },
      { label: "Background", value: "Lawyer and entrepreneur in sport" },
      { label: "Legal form", value: "Sole proprietorship" },
      { label: "Registered in", value: "Amersfoort" },
    ],
    title: "Why REZA exists",
    heroIntro:
      "There is no shortage of opinions about training, nutrition and recovery. What is scarce is an explanation that shows what advice rests on and where the evidence ends. REZA Health & Performance makes that explanation public, in a research library and in blog posts anyone can read.",
    achtergrond: {
      title: "From legal work to sport",
      body: [
        "Roberto started his career as a lawyer. That profession teaches you to unlearn something: the idea that a strong conviction is enough. A position without support doesn't hold, and anyone who lets a weak argument pass because it sounds good will always come back to it.",
        "That way of thinking came along to the work that drew him more. For years he has been an entrepreneur in sport, with people on the floor every day. He has seen up close what works, and what happens to programmes that look fine on paper but don't fit someone's life.",
        "REZA came about where those two meet: sports science that says what is likely to work, and practical experience that says what someone will actually do.",
      ],
    },
    nu: {
      title: "What REZA is working on now",
      body: [
        "Knowledge comes first. The research library is expanded every week and a new blog post appears every month. Anyone can read it, without an account and without a sales pitch. Where the evidence is thin, it says so.",
        "If you want to train personally, you can go to Yin Yang Health, the training practice of David Otten and Roberto, for one-on-one training outdoors. Roberto is also on the floor every week, teaching group classes at Open Air Baarn and Open Air Amersfoort.",
        "The lawyer has not gone away. With REZA Legal, Roberto helps business owners with the legal side of AI and privacy, and REZA AI Solutions builds automation that takes work off business owners' hands. The same rule applies there as here: first the source, then the advice.",
      ],
    },
    waar: {
      title: "Where to find Roberto",
      lead: "Five places, each with its own purpose. Choose what fits your question. The other websites are in Dutch.",
      items: [
        { key: "kennis", title: "Research and blogs", body: "What research says about training, nutrition and recovery, with the source attached. Here, on REZA Health & Performance.", linkLabel: "Go to the research library" },
        { key: "personal", title: "One-on-one training", body: "Personal training at Yin Yang Health, outdoors in Amersfoort and Baarn, starting with a free trial programme.", linkLabel: "See one-on-one training" },
        { key: "groep", title: "Group classes", body: "Training together at Open Air Baarn and Open Air Amersfoort, where Roberto teaches every week.", linkLabel: "See the group classes" },
        { key: "legal", title: "Law and AI", body: "REZA Legal: the legal side of AI and privacy for business owners, such as rules for employees using AI.", linkLabel: "Go to REZA Legal" },
        { key: "solutions", title: "Automation", body: "REZA AI Solutions: automation that takes over recurring work for business owners, with a person making the decisions.", linkLabel: "Go to REZA AI Solutions" },
      ],
    },
    naam: {
      title: "The name",
      body: "REZA is a family name. It refers to the people this work exists for in the first place. That is why health here goes further than a number on a scale. Staying strong means being able to keep doing what matters to you, for the people who count on you.",
    },
    values: {
      title: "Five values, every day",
      items: [
        { title: "Strength", description: "Growing physically and mentally stronger, at your pace." },
        { title: "Results-driven", description: "Results you feel when lifting and on the stairs." },
        { title: "Family", description: "Health that benefits the people around you too." },
        { title: "Health", description: "Staying healthy in the long run, not a quick fix." },
        { title: "Science", description: "Evidence-based, not assumed." },
      ],
    },
    slot: {
      body: "The best way to get to know REZA is to read what we write. Start with the blog, or look up a topic in the library that's on your mind.",
      ctaPrimary: "Read the blog",
      ctaSecondary: "See the research library",
    },
  },
  personalTraining: {
    meta: {
      title: "One-on-one training at Yin Yang Health in Amersfoort and Baarn | REZA",
      description:
        "Personal strength training, one-on-one and outdoors, at Yin Yang Health, run by David Otten and Roberto Djaló. With their documents and exercise library: every exercise with an explanation and an exercise card.",
    },
    eyebrow: "One-on-one training",
    title: "One-on-one training at Yin Yang Health",
    lead: "Would you like to train one-on-one? You do that at Yin Yang Health: the training practice of David Otten and Roberto Djaló, one-on-one and outdoors, in the Amersfoort and Baarn area. Everything they do is public, from the members' handbook to every exercise card. Their site is in Dutch.",
    facts: {
      formLabel: "Format",
      formValue: "One-on-one, outdoors",
      focusLabel: "Area",
      focusValue: "Amersfoort and Baarn",
      basisLabel: "Coaches",
      basisValue: "David and Roberto",
    },
    whyTitle: "Why strength training",
    why: "The Health Council of the Netherlands advises adults to do muscle- and bone-strengthening activities at least twice a week. Yin Yang Health turns that into a personal plan, with someone beside you who sees every rep and matches the weight to your day.",
    principlesTitle: "How Yin Yang Health works",
    principles: [
      {
        title: "Measure first",
        body: "You start with a baseline assessment. It places you in one of the sixteen training profiles, A1 to D4: who it is for, where the focus lies and what the next step takes. Retests show whether you are progressing.",
      },
      {
        title: "A programme per profile",
        body: "Each profile comes with two workouts from the sixteen training programmes, set out step by step. The basis is strength training: squat, deadlift, bench press and row. Beginners start simpler, with standing up from a bench or a wall push-up.",
      },
      {
        title: "Nutrition and recovery included",
        body: "Alongside the training there are three nutrition routes, Optimized, Guided and Complete, and you choose one together. Your recovery is tracked too: if you need more rest, the training is adjusted.",
      },
    ],
    documentsTitle: "The documents",
    documentsLead: "Read how Yin Yang Health works before you start. All seven documents are public and open as a PDF (in Dutch).",
    documentsMeta: "{paginas} pages · version {versie}",
    documentsLink: "Open the PDF",
    libraryTitle: "Exercise library",
    libraryLead: "The 31 exercises from the sixteen training programmes, grouped by movement pattern. Each name leads to the explanation on yinyanghealth.nl: which muscles do the work, why the exercise works and how to do it. The exercise card is the same explanation as a PDF (in Dutch).",
    libraryCard: "Exercise card (PDF)",
    libraryAll: "See the exercise library on yinyanghealth.nl",
    forWhomTitle: "Who it's for",
    forWhom: [
      "Your doctor or physiotherapist told you to get stronger, and you want to do it well and safely.",
      "You want to keep doing what matters to you: lifting, climbing stairs, playing on the floor with the grandchildren.",
      "You've been inactive for a while and want to start again, with someone keeping an eye on the pace.",
    ],
    sourcesLabel: "From the research library",
    sources: [
      { label: "Momma et al. 2022: muscle-strengthening activity and risk of major diseases", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      { label: "Lee 2020: grip strength and cause-specific mortality in older adults", slug: "knijpkracht-en-sterfte-bij-ouderen" },
    ],
    boundaryTitle: "Limits of the training",
    boundary:
      "The training sits within sport and general health. There is no diagnosis and no treatment of medical conditions, and the training does not replace physiotherapy. If you are under treatment, check with your doctor or physiotherapist first.",
    transparency:
      "Yin Yang Health is an independent business, a partnership of David Otten and Roberto Djaló, with its own offering, rates and terms. You sign up through yinyanghealth.nl.",
    closing: "Wondering whether one-on-one training suits you? On the Yin Yang Health site you'll find the rates and the free trial. Rather ask a question first? Email David and Roberto.",
    cta: "Go to Yin Yang Health",
    ctaSecondary: "See the exercise library",
    microcopy: "You'll go to yinyanghealth.nl, the Yin Yang Health website.",
  },
  groepslessen: {
    meta: {
      title: "Outdoor group classes in Baarn and Amersfoort | REZA",
      description:
        "Coached training, in a group and in the open air: Roberto Djaló's group classes at Open Air Baarn and Open Air Amersfoort. Rather one-on-one? Yin Yang Health offers that.",
    },
    eyebrow: "Group classes",
    title: "Training together, outdoors and coached",
    lead: "Sport is more than work for Roberto. He likes to share that love outdoors, in a group where everyone is welcome. He does so at Open Air Baarn and Open Air Amersfoort. Would you like an easy way to train with him? A group class is the place to start.",
    formValue: "In a group, outdoors",
    locationsValue: "Baarn and Amersfoort",
    locations: {
      title: "Where you can join in",
      note: "Class times, prices and sign-up are on each location's own website.",
      baarn: { place: "Baarn", linkLabel: "Book a trial class in Baarn" },
      amersfoort: { place: "Amersfoort", linkLabel: "Book a trial class in Amersfoort" },
    },
    lessons: {
      eyebrow: "The classes",
      title: "Five classes in Baarn, each with its own structure",
      lead: "At Open Air Baarn you choose the class that fits your goal. Each class follows a set programme of several weeks, so you can see yourself progress. Below is a short outline of each class; the class page itself has more. The class pages are in Dutch.",
      forLabel: "Who it is for",
      linkLabel: "More about {name} at Open Air Baarn (Dutch)",
      items: {
        functionalStrength: {
          name: "Functional Strength",
          tag: "Strength at a high pace",
          forWhom: "For anyone who wants to strengthen the whole body in little time.",
          body: "A 45-minute full-body session in four to five supersets: two exercises back to back, then a short rest. The exercises are deliberately simple, so the pace stays high.",
          facts: ["45 minutes", "Supersets", "A new programme every four weeks"],
        },
        krachttraining: {
          name: "Strength training",
          tag: "Getting stronger, step by step",
          forWhom: "For beginners and experienced trainees who want to get stronger.",
          body: "You train with dumbbells, barbells and weights at the sports container, in eight-week blocks. First many repetitions with a light weight to learn the technique, then heavier. At the end you see how heavy you can lift an exercise well. Technique always comes before weight.",
          facts: ["Eight-week blocks", "Three phases", "Technique before weight"],
        },
        hiit: {
          name: "HIIT",
          tag: "Fitness and strength in intervals",
          forWhom: "For anyone who wants to build fitness and strength, at any level.",
          body: "High Intensity Interval Training: short, intense blocks alternated with lighter exercises or rest. You lift, push, climb, jump and run, with a TRX, tyres and weights among others, in movements you also make in daily life.",
          facts: ["Six-week programme", "Join at any time", "Every session is different"],
        },
        urban: {
          name: "Urban Challenges",
          tag: "A challenge at your own level",
          forWhom: "For anyone who likes a goal and a challenge, without having to compete with others.",
          body: "A mix of strength, fitness, interval and functional training in four different challenges. You first set a baseline score and work to improve it over the following weeks. Everyone trains side by side, each with their own goal.",
          facts: ["Seven-week programme", "Four challenges", "Your own goal and level"],
        },
        bootcamp: {
          name: "Bootcamp (women only)",
          tag: "Women only",
          forWhom: "For women who want to get fit and strong in a group, at any level.",
          body: "A full-body session with your own body weight and whatever the surroundings offer, often in pairs. A new session every week, with extra attention for legs, glutes and core.",
          facts: ["Women only", "A new session every week", "All levels"],
        },
      },
      infoTitle: "Who is Open Air?",
      infoBody: "Open Air Fitness started in 2015 as a family business in Joure, in Friesland, and grew into a franchise: training as you know it from the gym, but in the open air. Roberto teaches there in Baarn and Amersfoort.",
      infoLink: "Read more about Open Air (Dutch)",
    },
    community: {
      eyebrow: "Community",
      title: "Would you like to belong somewhere?",
      body: [
        "What people underestimate most about a group class is the group. You're expected. If you're not there one time, people notice. After a few weeks you know the names, and the names know you.",
        "That makes the difference on the evenings you'd rather stay home. Motivation fluctuates. An appointment with people you know stays put.",
      ],
    },
    benefits: {
      title: "Why an outdoor group class works",
      items: [
        {
          title: "Training outdoors",
          body: "Outdoors there is space, daylight and fresh air, and a session feels less like an obligation between four walls. For many people that is exactly what lowers the threshold to start, and to keep coming.",
        },
        {
          title: "The training itself",
          body: "Population research shows an association between muscle-strengthening activity and a lower risk of serious conditions. That is observational research, so caution about cause and effect is warranted, but the direction is stable enough to take regular training seriously.",
        },
        {
          title: "Coaching",
          body: "A coach who watches sees what you can't see yourself: a knee caving in, a weight that is too heavy or too light. The coach adjusts the exercise to what you can handle at that moment and corrects right away, not afterwards.",
        },
      ],
      sourcesLabel: "Source",
      sources: [
        { label: "Momma et al. 2022: muscle-strengthening activity and risk of serious conditions", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      ],
    },
    personal: {
      eyebrow: "One-on-one training",
      title: "Rather one-on-one?",
      body: "Want personal attention on every rep? Then train one-on-one at Yin Yang Health, the training practice of David Otten and Roberto: focused on getting stronger, outdoors, with someone beside you who keeps an eye on the dose.",
      linkLabel: "See one-on-one training",
    },
    transparency:
      "Open Air Baarn and Open Air Amersfoort are independent businesses with their own offering, prices and terms. You sign up through their own websites.",
    closing: "Not quite there yet? Read what the research says first.",
    ctaPrimary: "Read the blog",
    ctaSecondary: "See the research library",
  },
  onderzoeken: {
    meta: {
      title: "The research behind training, nutrition and recovery | REZA Health & Performance",
      description:
        "{count} selected publications, translated into what you can do with them in practice. Not a scientific paper, but a clear rationale.",
    },
    eyebrow: "Research library",
    title: "What our choices are based on",
    heroIntro: [
      "‘Evidence-based’ is easily said. What rarely happens is that someone shows which sources that actually means and what's in them. This library does. For each study you'll find the conclusion, how strong the evidence is, what REZA does with it, and a link to the original publication.",
      "It also includes studies that show something other than expected. A library where everything confirms its own story isn't a library, it's a sales pitch.",
    ],
    lastUpdated: "Structure last updated: 25 August 2026",
    twoEntries: {
      title: "Two ways to use this library",
      practical: {
        label: "\u201cI mainly want to know what to do.\u201d",
        description:
          "Practice-focused summaries: the conclusion, what it means for your training or nutrition, little methodology.",
      },
      deep: {
        label: "\u201cI want to look at the underlying studies.\u201d",
        description:
          "For anyone who wants the methodology, limitations, evidence rating and direct source link: go via each study's detail page.",
      },
    },
    method: {
      title: "How we appraise research",
      body: [
        "A study isn't good because it's large, and it isn't wrong because it's small. What counts is whether the design can answer the question.",
        "We look at study design, because a randomised trial says something different from an observation. At the control group, because progress without comparison proves nothing. At the size and spread of the effect, because a statistically significant difference can be negligible in practice. And at the participants, because a finding in trained twenty-somethings doesn't automatically apply to a fifty-year-old just starting out.",
        "Systematic reviews and meta-analyses of randomised trials therefore carry more weight than single studies. Position stands from scientific associations carry substantial weight because they've been appraised by multiple researchers. We don't include animal research where the translation to humans is unclear. Research funded by a party with an interest in the outcome is only included with that noted.",
        "What we don't do is select only the sources that suit us. Where the literature is divided on a point, that's stated.",
      ],
    },
    ratingTitle: "REZA's practical assessment of the evidence strength",
    ratings: [
{ grade: "A", label: "High confidence", description: "Multiple consistent meta-analyses or a position stand. Sufficient basis for a firm recommendation." },
      { grade: "B", label: "Reasonable confidence", description: "A solid systematic review with caveats, or consistent indications with a limited scope." },
      { grade: "C", label: "Interpret with caution", description: "Limited, mixed or hard-to-translate evidence. Useful as direction, not as a rule." },
      { grade: "D", label: "Not usable as a basis", description: "Insufficient quality or insufficient applicability to our target group. Included for illustration or refutation." },

    ],
    library: {
      title: "The library",
      /** `{count}` is replaced at render time with the real number of studies. */
      lead: "The library is organised by the five pillars and holds {count} selected publications. This collection keeps growing: new research is added once it genuinely adds to or contradicts existing knowledge.",
      /** Index column headers (Concept 1 pivot, 14-08-2026). */
      columnId: "Year",
      columnTitle: "Study and conclusion",
      columnJournal: "Source and strength of evidence",
      lastUpdatedLabel: "Last updated",
      folioTitle: "State of the library",
      folioStatus: "Live from the data",
      newLabel: "New",
      newValue: "{count} added or revised on {date}",
      newLink: "See what is new",
      pillarsLabel: "By pillar",
      distributionLabel: "Distribution by strength of evidence",
    },
    /** Controls for the research library filter/sort UI. */
    controls: {
      searchLabel: "Search the library",
      searchPlaceholder: "Search by topic, author, journal or year",
      searchClear: "Clear search",
      pillarLabel: "Pillar",
      ratingLabel: "Rating",
      ratingAll: "All ratings",
      sortLabel: "Sort by",
      sortNewest: "Newest first",
      sortOldest: "Oldest first",
      sortEvidence: "Strongest evidence",
      sortAlpha: "Alphabetical",
      showMore: "Show more",
      reset: "Reset filters",
      showingCount: "{shown} of {total} shown",
      emptyTitle: "No results found",
      emptyBody: "This combination of search and filters has no results.",
      activeFiltersLabel: "Active filters",
      clearAll: "Clear all",
      clearFilter: "Remove filter",
      readableOnly: "Only with a plain-language summary",
      readableChip: "Plain-language summary",
      newOnly: "New this round ({count})",
      newChip: "New this round",
      newBadge: "New",
      queryLabel: "Search query",
      shortcutHint: "Press / to search",
      loading: "Loading the library…",
      moreFilters: "Strength of evidence and sorting",
    },
    /** Keys must match `Pillar` in src/data/studies.ts. */
    pillarLabels: {
      training: "Training & movement",
      voeding: "Nutrition",
      mentaal: "Behavior and habits",
      prestatie: "Performance",
      herstel: "Recovery",
    },
    filterAllLabel: "All",
    countSuffixSingular: "study",
    countSuffixPlural: "studies",
    studyLabels: {
      practice: "What this means in practice:",
      limitation: "Limitation:",
      conflict: "Conflict of interest:",
      readMore: "Read the full study →",
      viewDetail: "View the study",
    },
    /** Labels for the individual study detail page (`/onderzoeken/[slug]`). */
    detail: {
      back: "Back to the research library",
      newThisRound: "New this round",
      pillarLabel: "Pillar",
      ratingLabel: "Strength of evidence",
      yearLabel: "Year",
      journalLabel: "Journal",
      authorsLabel: "Authors",
      contextualCta: "Read the blog",
      contextualSecondary: "Getting started yourself? See the group classes",
      discussedIn: "Discussed in",
      methodology: "Methodology",
      essence: "Key conclusion",
      /* Layered study page (11-09-2026); see the Dutch dictionary. */
      plainMeaning: "What this means",
      forWhom: "Who this applies to",
      scale: "Size of the research",
      watchOut: "What to keep in mind",
      deepDive: "View method and source",
      originalTitle: "Subject",
      findings: "Findings",
      limitations: "Limitations",
      conflict: "Conflict of interest",
      practice: "Practical conclusion for REZA",
      source: "Original source",
      doiLabel: "DOI",
      pmidLabel: "PMID",
      externalLink: "View on PubMed",
      /** Used instead of `externalLink` when the study has no PMID/PubMed link (DOI only). */
      externalLinkSource: "View the publication",
      /** Only present for the 100 studies from the 13-08-2026 expansion. */
      population: "Population",
      intervention: "Intervention",
      outcomes: "Outcome measures",
      /** Breadcrumbs + prev/next navigation (Fase 3.3/3.4, technical inventory 20-08-2026 — replaces the Table of Contents dropped there). */
      breadcrumbHome: "Home",
      previousStudy: "Previous study",
      nextStudy: "Next study",
      ratingExplainerToggle: "What does this rating mean?",
    },
    medicalDisclaimer:
      "This information is general education about scientific research. It is not personal medical advice and does not replace diagnosis or treatment by a doctor or other healthcare professional. If you have symptoms, a medical condition or take medication, consult your GP or treating professional before changing your training or nutrition.",
    closing:
      "This library isn't an appendix. It determines what REZA writes and where the limits sit on what we're willing to claim. Where the evidence is strong, we're definite. Where it's thin, we leave room for the idea that it could be different. New research is added every week.",
    ctaPrimary: "Read the blog",
    ctaSecondary: "Getting started yourself? See the group classes",
  },
  blog: {
    meta: {
      title: "Blog posts on training, nutrition and recovery",
      description:
        "A monthly blog post from REZA Health & Performance on strength training, nutrition, recovery and habits, linked to the studies in the research library.",
    },
    hero: {
      eyebrow: "Blog",
      title: "Blog posts on training, nutrition and recovery",
      lead: "Every month one question from practice, explained in plain language and with the studies from the library alongside.",
    },
    searchLabel: "Search the blog",
    categoryLabel: "Category",
    authorLabel: "Author",
    publishedLabel: "Published",
    readLabel: "Read the post",
    latestPost: "Latest post: {date}",
    emptyState: {
      title: "No blog posts published yet",
      body: "No blog posts have been published in this selection yet.",
    },
    searchPlaceholder: "Search by topic…",
    filterAllLabel: "All categories",
    countLabel: "of",
    countSuffixSingular: "post",
    countSuffixPlural: "posts",
    noResults: "No blog posts found for this search.",
    backToBlog: "Back to the blog",
    sourcesTitle: "Sources in the research library",
    extraSourcesTitle: "Additional sources",
    limitationsTitle: "Limitations",
    generalDisclaimer:
      "This blog post is general education and does not replace personal diagnosis or treatment. If you have symptoms, a condition or take medication, consult your GP or treating professional first.",
    relatedTitle: "Related blog posts",
    updatedLabel: "Last updated:",
  },
  notFound: {
    title: "This page doesn't exist",
    lead: "The page you're looking for wasn't found, or has moved.",
    backHome: "Back to home",
  },
  /**
   * Privacy policy (created 29-08-2026: the /[locale]/privacy route was an
   * empty folder — onboarding marked it 'Done' but there was no page).
   * Reflects the actual guard-railed reality: no tracking, no storage
   * without delivery, fail-closed contact form (src/lib/mailer.ts). The
   * controller details are read from src/data/company.ts (KvK 42121379,
   * Stadsring 201, 3817 BA Amersfoort — address changed and confirmed 02-09-2026).
   */
  privacy: {
    eyebrow: "Legal / Privacy",
    title: "Privacy Policy",
    lead: "This statement explains which personal data REZA Health & Performance processes through this website, why, with whom it is shared and what rights you have. We do not sell data or build advertising profiles.",
    sectionsTitle: "What we process and why",
    verantwoordelijkeTitle: "Data Controller",
    verantwoordelijkePrefix: "The data controller under the GDPR is",
    verantwoordelijkeKvkPrefix: "registered with the Dutch Chamber of Commerce (KvK) under number",
    formTitle: "The contact form",
    formBody: "What you enter in the contact form is sent by email to REZA Health & Performance. Only your contact details, interest, and the source of your request are stored in our restricted Lead Desk for follow-up; your message text is not. We use the data only to answer your question and prepare an introductory meeting. Legal basis: steps taken at your request before entering into a contract (Article 6(1)(b) GDPR). Please avoid sharing medical details in the form; we prefer to discuss those in person. Messages that do not lead to coaching are kept no longer than needed to handle them.",
    noTrackingTitle: "Website analytics (only with your consent)",
    noTrackingBody: "Only if you consent does this website use Google Analytics 4 to measure how visitors use the site. Advertising features and Google signals are switched off; no advertising profiles are created. Without consent the script is not loaded and no analytics cookies are set. Legal basis: consent (Article 6(1)(a) GDPR). You can change or withdraw your choice at any time via \"Cookie settings\" at the bottom of every page.",
    hostingTitle: "Hosting and server logs",
    hostingBody: "The website is hosted by Vercel. Technical access data (such as IP address, browser type and visited page) may appear in server logs to keep the website secure (legitimate interest, Article 6(1)(f) GDPR). We use processors for the website and email (Vercel, our business email provider and, only with your consent, Google). Where a processor handles data outside the European Economic Area, this is based on an appropriate transfer mechanism such as an adequacy decision or standard contractual clauses.",
    rechtenTitle: "Your rights",
    rechtenBody: "You have the right to access, rectify and erase your data, to restrict processing, to data portability and to object. You can withdraw consent at any time. Contact us through the contact page; we respond within one month. You may also lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).",
    updatedLabel: "Last updated: September 23, 2026",
  },
  /** error.tsx / global-error.tsx (Fase 5, technical inventory 20-08-2026: missing — visitors saw Next.js' bare error screen on a runtime error). */
  /** Bron: src/i18n/error-copy.ts (ook gebruikt door de client-foutgrenzen). */
  errorPage: errorCopy.en,
};
