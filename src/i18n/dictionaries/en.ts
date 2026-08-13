import type { Dictionary } from "./nl";

/**
 * English content, launched simultaneously with Dutch (Roberto also
 * works with Amsterdam's expat community). Same structure as `nl`,
 * enforced by the `Dictionary` type so the two never drift apart silently.
 */
export const en: Dictionary = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Personal one-on-one and one-on-two coaching in strength, health and performance, for you and for those who count on you.",
    homeTitle: "Personal Training, Nutrition & Mental Coaching — One-on-One",
    homeDescription:
      "Personal one-on-one and one-on-two personal training, nutrition coaching, mental coaching and lifestyle guidance in strength, health and performance. Science-based, built around your schedule.",
  },
  nav: {
    home: "Home",
    overReza: "About REZA",
    begeleiding: "Coaching & Services",
    werkwijze: "Approach",
    strengthLog: "REZA Strength Log",
    onderzoeken: "Research",
    contact: "Contact",
    cta: "Book an introduction",
  },
  footer: {
    tagline: "Personal, science-based coaching for strength, health and performance.",
    rights: "All rights reserved.",
    langSwitchLabel: "Language",
  },
  home: {
    hero: {
      eyebrow: "REZA Health & Performance",
      title: "Perfection in coaching.",
      titleAccent: "For you. For your family.",
      lead: "Personal one-on-one and one-on-two coaching in strength, health and performance. Science-based, and built around a life with work, family and responsibilities.",
      ctaPrimary: "Book a personal introduction",
      ctaSecondary: "Discover our approach",
    },
    forWho: {
      eyebrow: "Who we work with",
      title: "For people with a full life and a clear goal",
      lead: "REZA is for adults who want to invest in strength, health, vitality and lasting results. Not alongside life, but within it.",
      points: [
        {
          title: "A demanding career",
          description: "Coaching that moves with your schedule, not the other way around.",
        },
        {
          title: "A family",
          description: "Getting stronger and healthier without giving up time with the people you love.",
        },
        {
          title: "A clear goal",
          description: "No extremes, just a realistic, science-based path forward.",
        },
      ],
    },
    pillars: {
      eyebrow: "Four pillars",
      title: "One person, four connected pillars",
      lead: "At REZA, training, nutrition, mindset and recovery are never treated in isolation.",
      items: [
        {
          title: "Personal Training",
          description: "Tailored and results-driven. One-on-one or one-on-two, never a group class.",
        },
        {
          title: "Nutrition coaching",
          description: "Practical, realistic and sustainable, built for a real life.",
        },
        {
          title: "Mental coaching",
          description: "Focus, mindset and behaviour change that actually sticks.",
        },
        {
          title: "Performance & recovery",
          description: "Optimising strength and vitality, with genuine attention to recovery.",
        },
      ],
    },
    onboarding: {
      eyebrow: "How to get started",
      title: "Three steps to your goal",
      lead: "No long process before you know where you stand. Three clear steps, from first conversation to weekly coaching.",
      steps: [
        {
          title: "Free introduction",
          description:
            "A no-obligation, free conversation. We discuss where you stand today, what you want to achieve, and whether REZA is the right fit. If it isn't, we'll say so.",
        },
        {
          title: "A plan built for you",
          description:
            "A personal plan for training, nutrition and recovery — tailored to your goal, your capacity and the days you actually have. No standard schedule.",
        },
        {
          title: "Weekly coaching",
          description:
            "Ongoing, personal coaching in the rhythm that fits your schedule. Technique and progress are adjusted in the moment, not after the fact.",
        },
      ],
      ctaLabel: "Book your free introduction",
      modal: {
        title: "Book your free introduction",
        closeLabel: "Close",
        embedLabel: "Pick a time directly in the calendar",
      },
    },
    approach: {
      eyebrow: "Personal approach",
      title: "Perfection in coaching comes first",
      lead: "No mass-produced training schedules and no group-class feel. Every approach is carefully tailored to the person, the goal and their capacity.",
      items: [
        {
          title: "One-on-one",
          description: "Fully individual coaching, fully built around you.",
        },
        {
          title: "One-on-two",
          description: "Train together while keeping personal attention and professional guidance.",
        },
      ],
      note: "REZA does not offer small-group training or group classes. That distinction is deliberate.",
    },
    science: {
      eyebrow: "Science, made visible",
      title: "Science, translated to your practice",
      lead: "REZA works evidence-first: training and nutrition choices are based on current, critically appraised scientific insight, and only then translated into a personal plan.",
      steps: [
        { label: "Science", description: "Current, critically appraised literature." },
        { label: "Personal application", description: "Translated to your situation and goal." },
        { label: "Practical execution", description: "Realistic within a demanding life." },
        { label: "Measurable progress", description: "Tracked, evaluated and adjusted." },
      ],
    },
    research: {
      eyebrow: "Research",
      title: "We don't sell a training method. We can explain it",
      lead: "Our Research page shows where our knowledge and methodology come from: systematic reviews and RCTs weigh more heavily than a single study, and evidence is critically appraised before it reaches your programme.",
      ctaLabel: "View our research",
    },
    results: {
      eyebrow: "Results",
      title: "Progress you can ask us about",
      lead: "At REZA, progress is measured, not assumed. As clients choose to share their results, the numbers will appear here — with their consent, and the timeframe in which they were achieved.",
      beforeLabel: "Before",
      afterLabel: "After",
      items: [] as Array<{
        name: string;
        goal: string;
        durationWeeks: number;
        metrics: Array<{ label: string; before: string; after: string }>;
        quote?: string;
      }>,
    },
    method: {
      eyebrow: "Approach",
      title: "Structured, personal and goal-driven",
      steps: [
        { title: "Intake", description: "We get to know you, your goal and your context." },
        { title: "Analysis", description: "Mapping your capacity, starting point and possibilities." },
        { title: "Plan", description: "A personal plan for training, nutrition and recovery." },
        { title: "Coaching", description: "Personal, professional guidance at every step." },
        { title: "Measuring", description: "Progress is tracked, not assumed." },
        { title: "Adjusting", description: "The plan evolves as your situation does." },
      ],
    },
    family: {
      eyebrow: "The people behind REZA",
      title: "REZA stands for Roberto, Esra and Zeynep Ayah",
      lead: "REZA is a family name. Strength, health and family are inseparable at REZA. The same values we hold at home shape the coaching you receive from us.",
      values: [
        { title: "Strength", description: "Growing physically and mentally stronger, at your pace." },
        { title: "Family", description: "Health that benefits the people around you too." },
        { title: "Health", description: "Lasting vitality, not a quick fix." },
        { title: "Science", description: "Evidence-based, not assumed." },
      ],
    },
    cta: {
      title: "Ready for the next step?",
      lead: "A personal introduction starts with a conversation. No obligations, no sales pitch.",
      ctaPrimary: "Book a personal introduction",
      ctaSecondary: "See our approach",
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "A personal introduction starts with a conversation",
      lead: "Tell us briefly who you are and what you're working towards. We'll get in touch personally to find a suitable time to meet.",
    },
    reassurance: {
      title: "What to expect",
      points: [
        {
          title: "No obligations",
          description: "An introduction is free of commitment, and never a sales pitch.",
        },
        {
          title: "Personal contact",
          description: "You'll speak directly with REZA, not a call centre.",
        },
        {
          title: "A personal reply",
          description: "We'll reach out ourselves to find a time that works for you.",
        },
      ],
    },
    form: {
      name: "Name",
      email: "Email address",
      phone: "Phone number",
      optionalLabel: "optional",
      interest: "What are you interested in?",
      interestPlaceholder: "Choose a topic",
      interestOptions: {
        pt1op1: "Personal Training one-on-one",
        pt1op2: "Personal Training one-on-two",
        voeding: "Nutrition coaching",
        mentaal: "Mental coaching",
        herstel: "Performance & recovery",
        anders: "Something else",
      },
      message: "Your message",
      consent:
        "I agree that REZA Health & Performance may use this information to contact me about this message.",
      submit: "Send message",
      submitting: "Sending…",
      successTitle: "Thank you for your message.",
      successBody: "We've received your enquiry and will get in touch with you personally.",
      errors: {
        required: "This field is required.",
        invalidEmail: "Please enter a valid email address.",
        tooShort: "This field is too short.",
        tooLong: "This field is too long.",
        invalidPhone: "Please enter a valid phone number.",
        rateLimited: "You've already sent a message recently. Please try again in a few minutes.",
        sendFailed: "Something went wrong while sending. Please try again later.",
      },
    },
  },
  overReza: {
    eyebrow: "About REZA",
    title: "About REZA",
    nameSection: {
      title: "The name that says it all",
      body: "REZA Health & Performance is named after the people this work exists for: Roberto, Esra and Zeynep Ayah. Strength, health and family have never been separate things at REZA. What matters at home carries through into the coaching you receive here.",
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
    cta: "Book a personal introduction",
  },
  begeleiding: {
    eyebrow: "Coaching & Services",
    title: "Coaching & Services",
    lead: "Five pillars, one personal approach. At REZA it is never about a fixed schedule, but always about you: your goal, your capacity and your life.",
    services: [
      {
        title: "Personal Training one-on-one",
        description:
          "Fully individual coaching. Training, load, exercises, progression and guidance are tailored to you: your goal, your capacity and the context of your daily life. No standard schedule, no group-class feel.",
      },
      {
        title: "Personal Training one-on-two",
        description:
          "Prefer to train together, with a partner, friend or family member? With one-on-two coaching you train together, while keeping that same personal attention and professional guidance. REZA does not offer small-group training or group classes. That distinction is deliberate: perfection in coaching calls for full attention, not a bigger group.",
      },
      {
        title: "Nutrition coaching",
        description:
          "A healthy life has to fit within a real life. With a demanding career, a family, social commitments and days that rarely look the same, a strict diet you abandon after two weeks is the last thing you need. REZA works with practical, realistic nutrition choices: enough protein and food quality, an energy intake that matches your goal, and strategies that hold up when things get busy. No guilt, no forbidden foods, just a sustainable middle ground you can actually stick to.",
      },
      {
        title: "Mental coaching",
        description:
          "Results often start in the mind, not the gym. Mental coaching at REZA focuses on focus, mindset and behaviour change: building habits that actually stick, handling busy periods and setbacks, and staying consistent when life makes that difficult. This is coaching aimed at behaviour and habits, not a substitute for psychological or medical treatment.",
      },
      {
        title: "Performance & recovery",
        description:
          "Getting stronger is more than training alone. Performance & recovery looks at strength development, training load, recovery and sleep, so you don't just make progress but can sustain it. At REZA, performance doesn't mean becoming an elite athlete. It means staying strong, energetic and functional in the life you lead.",
      },
    ],
    /** Only for a visually-hidden (sr-only) section heading; no new visible copy. */
    servicesTitle: "Our services",
    closing:
      "Curious what this coaching could mean for you? A personal introduction gives you clarity right away, with no obligations.",
    cta: "Book a personal introduction",
  },
  werkwijze: {
    eyebrow: "Approach",
    title: "Approach",
    lead: "Structured, personal and goal-driven. At REZA you always know where you stand and what the next step is.",
    /** Only for a visually-hidden (sr-only) section heading; no new visible copy. */
    stepsTitle: "The steps",
    ctaPrimary: "Book a personal introduction",
    ctaSecondary: "View our research",
  },
  onderzoeken: {
    eyebrow: "Research",
    title: "Research",
    intro: {
      title: "Training and nutrition, backed by research",
      body: "REZA doesn't sell a training method. We can explain why we do what we do. We follow current scientific literature on strength training, hypertrophy, nutrition, recovery, biomechanics and performance, and critically appraise every study before it reaches your programme.",
    },
    method: {
      title: "How REZA appraises research",
      body: "A large study is not automatically a good study, and a single study is rarely the final word. We weigh factors including study design, sample size, the presence of a control group, risk of bias, effect size and applicability to our target group. Systematic reviews and meta-analyses of RCTs carry more weight than a single study.",
    },
    ratingTitle: "REZA Evidence Rating",
    ratings: [
      { grade: "A", label: "High confidence", description: "Multiple consistent studies or a strong evidence overview." },
      { grade: "B", label: "Reasonable confidence", description: "A solid systematic review, with caveats." },
      { grade: "C", label: "Interpret with caution", description: "Limited or mixed evidence." },
      { grade: "D", label: "Not suitable as a basis for REZA guidance", description: "" },
    ],
    studiesTitle: "A few examples from our knowledge library",
    studies: [
      {
        topic: "Strength training, the big picture",
        body: "The ACSM Position Stand (2026) synthesises 137 systematic reviews and more than 30,000 participants. Strength training improves strength, muscle mass, power and physical function in healthy adults.",
        rating: "A",
      },
      {
        topic: "Protein and muscle preservation",
        body: "A meta-analysis of 49 studies and 1,863 participants (Morton et al.) shows that adequate protein intake gives, on average, a small additional improvement in strength and fat-free mass during prolonged strength training.",
        rating: "A",
      },
      {
        topic: "Training volume and muscle growth",
        body: "A meta-analysis of 15 studies (Schoenfeld et al.) shows a relationship between more weekly sets and more muscle growth, though that doesn't mean more is always better.",
        rating: "A/B",
      },
      {
        topic: "Training to failure",
        body: "Research by Grgic et al. (15 studies) shows that training to muscular failure is not necessary for gains in strength or muscle size.",
        rating: "B",
      },
    ],
    closing:
      "New research is added as soon as it genuinely adds to or changes our understanding. Existing insights are not removed automatically; they are replaced once stronger evidence calls for it.",
    ctaPrimary: "Book a personal introduction",
    ctaSecondary: "See our approach",
  },
  strengthLog: {
    eyebrow: "REZA Strength Log",
    title: "REZA Strength Log",
    lead: "REZA Strength Log is the personal training tracker within the REZA ecosystem. Where this website is about personal coaching, Strength Log is about what happens during and after your training: what you train, how much, and how that develops over time.",
    body: "Want to know how REZA Strength Log fits with your personal coaching? Feel free to bring this up during an introduction.",
    cta: "Book a personal introduction",
  },
  notFound: {
    title: "This page doesn't exist",
    lead: "The page you're looking for wasn't found, or has moved.",
    backHome: "Back to home",
  },
};
