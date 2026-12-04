import type { Dictionary } from "./nl";
import { errorCopy } from "../error-copy";

/**
 * English content. Same structure as `nl`, enforced by the `Dictionary`
 * type and by src/i18n/__tests__/dictionaries.test.ts, so the two never
 * drift apart silently. The tone matches the Dutch copy (precise, calm, no
 * superlatives) rather than translating sentence by sentence.
 *
 * 26 November 2026: one-on-one training is back (REZA Fit is gone). See the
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
    strengthTracker: "Strength Tracker",
    groepslessen: "Group classes",
    personalTraining: "Personal training",
    contact: "Contact",
    privacy: "Privacy statement",
    cookies: "Cookie statement",
    disclaimer: "Disclaimer",
    cookieSettings: "Cookie settings",
    cta: "Read the blog",
    menu: {
      descriptions: {
        onderzoeken: "Open library of research, in plain language",
        strengthTracker: "The health centre in your pocket · summer 2027",
        groepslessen: "Outdoor training in Baarn and Amersfoort",
        personalTraining: "Strength training based on research",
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
        "An open research library and blog posts on training, nutrition and recovery, in plain language and expanded every week. Plus the REZA Strength Tracker, expected in summer 2027.",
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
      profile: { title: "Performance Profile", description: "See which factor is holding your progress back most right now.", meta: "4 minutes" },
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
      appLabel: "Strength Tracker",
      appValue: "In development, expected in summer 2027",
      groupsLabel: "Group classes",
      groupsValue: "Outdoors, in Baarn and Amersfoort",
      nextLabel: "On the horizon",
      nextValue: "2028",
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
      lead: "Every month a blog post on a question from practice, linked to the studies in the library. It often starts with a question someone asks, on Instagram or after a class.",
      ctaLabel: "All blog posts",
    },
    app: {
      eyebrow: "In development",
      title: "REZA Strength Tracker",
      tagline: "The health centre in your pocket.",
      lead: "Training, nutrition, walking and health in one app. The difference is the link with your coach: your coach sees today's reps and how you felt, and adjusts to what actually happened rather than to what was planned. REZA Health & Performance is building it together with REZA Legal and REZA AI Solutions.",
      pillars: [
        { title: "Training", body: "Sets, reps, records and a plan that adapts to your recovery" },
        { title: "Nutrition", body: "Meals and portions, with a daily overview" },
        { title: "Walking", body: "Steps, distance, time and route" },
        { title: "Health", body: "Measurements, goals, a daily check-in and the research library" },
      ],
      coachLine: "And your coach looks along with you, on all four.",
      status: "Expected in summer 2027",
      linkLabel: "Discover the Strength Tracker",
    },
    groups: {
      eyebrow: "Training together",
      title: "Rather get moving yourself?",
      lead: "Roberto teaches outdoor group classes at Open Air Baarn and Open Air Amersfoort: coached, in a group that counts on you. Rather train one-on-one? REZA offers personal training focused on building strength, based on research.",
      linkLabel: "About the group classes",
      personalLabel: "About one-on-one training",
    },
    next: {
      eyebrow: "On the horizon",
      title: "Indoor High Performance Training",
      lead: "REZA Health & Performance is preparing something new in high performance training, indoors. More on that in 2028.",
      status: "Announced · 2028",
    },
  },
  contact: {
    meta: {
      title: "Contact | REZA Health & Performance",
      description:
        "A question about a blog post, a study, the Strength Tracker or a collaboration? Email REZA Health & Performance.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Contact",
      lead: "A question about a blog post or a study in the library, an idea for a collaboration or an interest in the Strength Tracker? Send an email. You'll get a personal reply.",
      note: "Would you like to train with a coach? Below are the two options: in a group or one-on-one.",
    },
    profileNotice:
      "Thank you for completing your Performance Profile. Would you like to act on your results with a coach? Choose below: training together in a group, or one-on-one training at REZA.",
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
        description: "Personal training focused on building strength, based on research.",
        linkLabel: "See one-on-one training",
      },
    },
  },
  overReza: {
    meta: {
      title: "About REZA: from lawyer to entrepreneur in sport",
      description:
        "Who is behind REZA Health & Performance, why the knowledge is open to everyone and where REZA is heading: the Strength Tracker and, in 2028, something new.",
    },
    eyebrow: "About REZA",
    margin: [
      { label: "Founder", value: "Roberto Djaló" },
      { label: "Background", value: "Lawyer, and entrepreneur in sport" },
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
        "Alongside that, REZA Health & Performance is building the REZA Strength Tracker: the health centre in your pocket, with training, nutrition, walking and health in one app and a coach who looks along with you. It is being developed together with REZA Legal and REZA AI Solutions and is expected in summer 2027.",
        "And more is in preparation, in Indoor High Performance Training. More on that in 2028.",
        "If you want to train personally, REZA offers one-on-one training: focused on building strength and based solely on what research shows. Roberto is also on the floor every week, teaching group classes at Open Air Baarn and Open Air Amersfoort.",
      ],
    },
    naam: {
      title: "The name",
      body: "REZA is a family name. It refers to the people this work exists for in the first place. That's more than a sentimental detail: it's the reason health here goes further than a number on a scale. Staying strong means being able to keep doing what matters to you, for the people who count on you.",
    },
    values: {
      title: "Five values, every day",
      items: [
        { title: "Strength", description: "Growing physically and mentally stronger, at your pace." },
        { title: "Results-driven", description: "Results you feel, in your daily life and beyond." },
        { title: "Family", description: "Health that benefits the people around you too." },
        { title: "Health", description: "Lasting vitality, not a quick fix." },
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
      title: "Personal training, one-on-one or for two, based on research",
      description:
        "Strength training one-on-one or for two, once or twice a week. Including a baseline assessment, nutrition plan, check-ins and support on WhatsApp. Based solely on research.",
    },
    eyebrow: "Personal training",
    title: "Getting stronger, the way the research prescribes",
    lead: "Your doctor or physiotherapist has been saying it for years: work on your strength. REZA turns that into a steady plan. One-on-one or for two, once or twice a week, focused on building muscle strength and based solely on what research shows.",
    facts: {
      formLabel: "Format",
      formValue: "One-on-one or for two",
      rhythmLabel: "Rhythm",
      rhythmValue: "Once or twice a week",
      priceLabel: "Rate",
      priceValue: "{prijs} per session",
    },
    trial: {
      title: "Free trial",
      statusLabel: "This week",
      rows: {
        durationLabel: "Length",
        durationValue: "{weken} weeks, 1 session a week",
        includedLabel: "Included",
        includedValue: "The full package: 2 sessions, baseline assessment, nutrition plan and support on WhatsApp",
        costLabel: "Cost",
        costValue: "Free and without obligation. The trial ends by itself.",
        spotsLabel: "Places",
        spotsValue: "At most {aantal} a week. This week's places run until {datum}.",
      },
      why: "We take on no more than {aantal} new people a week, so everyone gets real attention from the first session.",
    },
    included: {
      title: "Always included",
      lead: "Every option comes with the same package. The aim: that after three to four months you know what you're doing, and can carry on by yourself.",
      items: [
        {
          title: "Thorough baseline assessment and plan",
          body: "We start from where you are now: strength, mobility, what your body can handle and what you want to achieve. Your programme follows from that, before the first session begins.",
        },
        {
          title: "Personalised nutrition plan",
          body: "Tailored to your goal, your week and what you enjoy eating. Not a diet for a medical condition: for that we refer you to a dietitian.",
        },
        {
          title: "Regular check-ins",
          body: "We regularly review together how it's going, what works and what could be better, and adjust the plan accordingly.",
        },
        {
          title: "Ask a question on WhatsApp, 24/7",
          body: "A question about an exercise, a meal or a busy week? Send it whenever suits you. You're not on your own between sessions.",
        },
      ],
    },
    pricing: {
      title: "Rates",
      lead: "One one-on-one session costs {prijs}. Training as a pair, you share the session and the price: {duo} per person. Choose a block of 4, 8 or 12 weeks and you get a discount: the longer the block, the bigger it is.",
      vatNote: "All prices include VAT.",
      blocksTitle: "Blocks of 4, 8 or 12 weeks",
      cardsTitle: "Session cards",
      headlineBlock: "One-on-one, once a week",
      headlineCard: "One-on-one",
      perPerson: "per person",
      timesPerWeek: { 1: "Once a week", 2: "Twice a week" },
      oneOnOne: "One-on-one",
      duo: "For two",
      /** Percentage naar beneden afgerond (src/data/aanbod.ts). */
      discountTag: "{procent}% off",
      savingBlock: "You save {bedrag} ({procent}%) compared with single sessions (once a week; twice a week saves double).",
      savingCard: "You save {bedrag} ({procent}%) compared with single sessions.",
      vormen: {
        vier: { name: "4 weeks", detail: "A fixed rhythm of one or two sessions a week, for four weeks. Paid in advance." },
        acht: { name: "8 weeks", detail: "A fixed rhythm of one or two sessions a week, for eight weeks. Paid in advance." },
        twaalf: { name: "12 weeks", detail: "Three months of steady rhythm, the biggest discount. Paid in advance." },
        tien: { name: "10-session card", detail: "Ten sessions, scheduled whenever suits you." },
        twintig: { name: "20-session card", detail: "Twenty sessions, scheduled whenever suits you." },
      },
    },
    principlesTitle: "How the training works",
    principles: [
      {
        title: "Strength at the core",
        body: "The Health Council of the Netherlands advises adults to do muscle- and bone-strengthening activities at least twice a week. That advice is the starting point: the major muscle groups, with exercises you can still do ten years from now.",
      },
      {
        title: "The dose, watched",
        body: "We start from what you can handle now and build the load step by step. Beside you is someone who sees every rep, corrects technique and adjusts the weight to your day rather than to a schedule.",
      },
      {
        title: "Only what is supported",
        body: "Every choice traces back to research, and that research is public in the library. Where the evidence is thin, we say so. No trends, no promises the science doesn't keep.",
      },
    ],
    forWhomTitle: "Who it's for",
    forWhom: [
      "Your doctor or physiotherapist told you to get stronger, and you want to do it well and safely.",
      "You want to keep doing what matters to you: lifting, climbing stairs, playing on the floor with the grandchildren.",
      "You've been inactive for a while and want to start again, with someone keeping an eye on the pace.",
    ],
    sourcesLabel: "From the library",
    sources: [
      { label: "Momma et al. 2022: muscle-strengthening activity and risk of major diseases", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      { label: "Lee 2020: grip strength and cause-specific mortality in older adults", slug: "knijpkracht-en-sterfte-bij-ouderen" },
    ],
    boundaryTitle: "Limits of the training",
    boundary:
      "REZA trains within sport and general health. We don't diagnose and don't treat medical conditions; the training does not replace physiotherapy. If you're under treatment, we align with what your doctor or physiotherapist advises.",
    cta: "Start with 2 free weeks",
    ctaSecondary: "See the rates",
    microcopy: "No obligation. You'll hear from us within one working day.",
    form: {
      eyebrow: "Getting acquainted",
      title: "Start with two free weeks",
      lead: "Tell us briefly who you are and what you're looking for. We'll contact you within one working day, the way you prefer, to plan your baseline assessment and first session.",
      nameLabel: "Name",
      emailLabel: "Email address",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Phone number",
      phoneHint: "Needed if you'd like a call or a WhatsApp message.",
      optionalLabel: "optional",
      contactLegend: "How would you like us to contact you?",
      contactOptions: { email: "Email", telefoon: "Phone", whatsapp: "WhatsApp" },
      formuleLegend: "What do you have in mind?",
      formuleOptions: { "1-op-1": "One-on-one", "1-op-2": "Two people, with someone else", "weet-niet": "Not sure yet" },
      messageLabel: "Your questions or situation",
      messageHint: "What would you like to achieve, and when could you train? We'd rather discuss medical details in person.",
      submit: "Send my request",
      submitting: "Sending…",
      privacyNote: "We only use your details to contact you about personal training.",
      privacyLinkLabel: "Privacy statement",
      successTitle: "Your request has arrived.",
      successBody: "We'll contact you within one working day.",
      confirmationSent: "A confirmation is on its way to your inbox. If you don't see it, check your spam folder too.",
      confirmationFailed: "Your request has arrived, but the confirmation email could not be sent.",
      errors: {
        required: "This field is required.",
        invalidEmail: "Enter a valid email address.",
        invalidPhone: "Enter a valid phone number.",
        phoneRequired: "Enter your phone number, or choose email.",
        tooLong: "This field is too long.",
        rateLimited: "You've just sent a request. Please try again later.",
        sendFailed: "Sending didn't work just now. Please try again later, or email info@rezahealthandperformance.nl.",
      },
    },
  },
  groepslessen: {
    meta: {
      title: "Outdoor group classes in Baarn and Amersfoort | REZA",
      description:
        "Coached training, in a group and in the open air: Roberto Djaló's group classes at Open Air Baarn and Open Air Amersfoort. Rather one-on-one? REZA offers that too.",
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
    community: {
      eyebrow: "Community",
      title: "Would you like to belong somewhere?",
      body: [
        "The most underrated benefit of a group class isn't the training itself, but the group. You're expected. If you're not there one time, people notice. After a few weeks you know the names, and the names know you.",
        "That makes the difference on the evenings you'd rather stay home. Motivation fluctuates; an appointment with people you know stays put.",
      ],
    },
    benefits: {
      title: "Why this works",
      items: [
        {
          title: "Training outdoors",
          body: "Outdoors there is space, daylight and fresh air, and a session feels less like an obligation between four walls. For many people that is exactly what lowers the threshold to start, and to keep coming.",
        },
        {
          title: "Training as such",
          body: "Population research shows an association between muscle-strengthening activity and a lower risk of serious conditions. That is observational research, so caution about cause and effect is warranted, but the direction is stable enough to take regular training seriously.",
        },
        {
          title: "Coaching",
          body: "A coach who watches sees what you can't see yourself: a knee caving in, a weight that is too heavy or too light. The exercise is adjusted to what you can handle at that moment, and corrections happen in the moment rather than afterwards.",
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
      body: "Want personal attention on every rep? REZA offers one-on-one training focused on getting stronger and based solely on research: the training a doctor or physiotherapist would recommend, with someone beside you who keeps an eye on the dose.",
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
          "For anyone who wants the methodology, limitations, evidence rating and direct source link \u2014 via each study's detail page.",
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
      newValue: "{count} added on {date}",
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
  strengthTracker: {
    meta: {
      title: "REZA Strength Tracker: the health centre in your pocket, expected in summer 2027",
      description:
        "Training, nutrition, walking and health in one app, with a coach who sees what you see. The REZA Strength Tracker is in development with REZA Legal and REZA AI Solutions and is expected in summer 2027.",
    },
    eyebrow: "REZA Strength Tracker",
    title: "The health centre in your pocket",
    lead: "Training, nutrition, walking and health in one app, and a coach who looks along with you. Most apps count reps. The Strength Tracker shows what they mean: how your body is adapting, how you recover and what the next step is. And your coach sees exactly the same picture.",
    scopeNote: "What this page describes is being built and tested now. Some things may still change before launch.",
    pillarsEyebrow: "What's inside",
    pillarsTitle: "Four areas, one picture",
    pillarsLead: "Each part works on its own. The strength is in how they connect: what you eat, how much you walk and how you feel sits next to what you do in training. Only then do you see why a week went well or badly.",
    pillars: [
      {
        title: "Training",
        body: "Every set, every rep and every weight recorded, with your records alongside. When you're less recovered, the app suggests an adjusted plan for the day: never heavier than planned, with every change visible, and always the option to keep the original.",
      },
      {
        title: "Nutrition",
        body: "Record what you eat, with portions you correct yourself and a daily overview. No food bans and no false precision, just insight, plus feedback from your coach.",
      },
      {
        title: "Walking",
        body: "You start a walk yourself and the app tracks steps, distance, time and route. Your coach sees a summary, not exactly where you walked.",
      },
      {
        title: "Health",
        body: "Measurements, goals and records in one place. A short daily check-in on how you feel, a view of how quickly your body is adapting to training, and the same research library as on this website.",
      },
    ],
    coach: {
      eyebrow: "Coach and client",
      title: "Your coach looks along with you",
      lead: "This is where it differs from an ordinary training app. If you train under guidance, you link the app to your coach. Your coach then sees not just what was on the programme, but what actually happened.",
      itemsLabel: "What your coach sees",
      items: [
        "Today's reps and weights, set by set",
        "How you felt: your check-in, and whether pain or illness is involved",
        "What you ate and how much you walked, as a summary",
        "Your measurements, goals and records over time",
      ],
      body: [
        "A coach who sees this doesn't have to guess. A plateau, a week of bad nights or a knee that's playing up stands out before it becomes a setback. The conversation in class or the feedback in the app is then about what is really going on.",
        "Feedback meant for you appears in the app. Notes your coach makes for themselves stay private. And if you report pain or illness, the app doesn't set up a workout for that day.",
      ],
    },
    sections: [
      {
        title: "Why recording is more than keeping track",
        body: [
          "Many people overestimate their own consistency and underestimate how gradually progress happens. That's not a character flaw but a memory problem: after eight weeks, you rarely remember exactly what weight you started with in week two.",
          "With a few months of data you see things that are invisible in the moment. Whether your upper body progresses faster than your legs. Whether your performance drops in the week after a trip. Whether the weeks you felt worst were the weeks with the biggest jump in load. And whether a three-week plateau coincides with something outside the gym.",
          "Those are exactly the patterns you adjust a programme on. Without data, that adjustment is an estimate. With data, it's a decision.",
        ],
      },
      {
        title: "You decide what you share",
        body: [
          "Health data is personal. That's why REZA Legal is involved from the start. A coach only sees the data of clients linked to that coach, and nobody can make themselves a coach. For a walk, the coach sees the summary, not the route.",
        ],
      },
      {
        title: "Who is building it",
        body: [
          "REZA Health & Performance is developing the Strength Tracker together with REZA Legal and REZA AI Solutions. The app is being prepared for iOS and Android and is expected in summer 2027.",
          "Until then there is nothing to download. Would you like to follow the build up close? Join the waitlist at the bottom of this page.",
        ],
      },
    ],
    closing: "Until the app is here: the library covers what research says about progression, training volume and recovery.",
    ctaPrimary: "See the research library",
    ctaSecondary: "Read the blog",
  },
  appLaunch: {
    eyebrow: "The app",
    title: "The Strength Tracker is coming to your phone",
    lead: "The app brings training, nutrition, walking and health together in one place, linked to your coach. It is in development and is being prepared for iOS and Android.",
    dateLabel: "Expected",
    dateValue: "Summer 2027",
    platformLabel: "Platforms",
    platformValue: "iOS and Android, in preparation",
    statusLabel: "Status",
    statusValue: "In development",
    folioTitle: "REZA Strength Tracker",
    folioStatus: "Announced, not yet available",
    previewCaption: "A preview of the sign-in screen. Not a working app, no real data.",
    disclaimer: "There is nothing to download yet and you cannot sign in yet. What you see here is a preview of the sign-in screen, not a working app.",
    screen: {
      portal: "Strength Tracker",
      emailLabel: "Email address",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      show: "SHOW",
      signIn: "Sign in",
      forgot: "Forgot your password?",
      available: "Expected in summer 2027",
      preview: "Preview · not yet in use",
    },
  },
  waitlist: {
    firstNameLabel: "First name",
    optionalLabel: "optional",
    emailLabel: "Email address",
    emailPlaceholder: "name@example.com",
    submitting: "Signing you up…",
    privacyNote: "We only use your email address for these updates and never share it. You can unsubscribe at any time by replying to an update.",
    privacyLinkLabel: "Privacy statement",
    successTitle: "You're on the list.",
    confirmationSent: "A confirmation is on its way to your inbox. Can't find it? Check your spam folder too.",
    confirmationFailed: "Your sign-up has been received, but the confirmation email could not be sent.",
    errors: {
      required: "Please enter your email address.",
      invalidEmail: "Please enter a valid email address.",
      tooLong: "This field is too long.",
      consent: "Tick the box if you'd like to receive the updates.",
      rateLimited: "You've just signed up already. Please try again later.",
      sendFailed: "Signing up didn't work just now. Please try again later, or email info@rezahealthandperformance.nl.",
    },
    app: {
      eyebrow: "Waitlist",
      title: "Watch while we build",
      lead: "The Strength Tracker is being built by REZA Health & Performance, together with REZA Legal and REZA AI Solutions. On the waitlist you get a look behind the scenes: a regular update on new features, the choices we make and sneak peeks of what's coming. And you'll be the first to hear when the app goes live.",
      consent: "Yes, keep me posted on the development of the REZA Strength Tracker.",
      submit: "Put me on the waitlist",
      successBody: "You'll get a regular update on the build, and a message as soon as the app goes live.",
    },
    horizon: {
      eyebrow: "Waitlist",
      title: "Be the first to know what's coming",
      lead: "What happens in 2028 is something we're keeping to ourselves for now. Except for the people on the list: you'll be the first to hear what it is, where and when.",
      consent: "Yes, keep me posted on what REZA Health & Performance is preparing for 2028.",
      submit: "Keep me posted",
      successBody: "You'll be the first to hear as soon as we can say more.",
    },
  },
  blog: {
    meta: {
      title: "Blog posts on training, nutrition and recovery",
      description:
        "Blog posts from REZA Health & Performance on training, nutrition, recovery and behavior and habits.",
    },
    hero: {
      eyebrow: "Blog",
      title: "Blog posts on training, nutrition and recovery",
      lead: "Practical context alongside the research library, written from practice. A new blog post every month.",
    },
    searchLabel: "Search the blog",
    categoryLabel: "Category",
    authorLabel: "Author",
    publishedLabel: "Published",
    readLabel: "Read the post",
    lastUpdated: "Structure last updated: 25 August 2026",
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
