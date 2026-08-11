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
  stub: {
    inDevelopment: "This page is still under development.",
    backNote: "Content follows in a later build phase, per the REZA Website roadmap.",
    backHome: "Back to home",
  },
  notFound: {
    title: "This page doesn't exist",
    lead: "The page you're looking for wasn't found, or has moved.",
    backHome: "Back to home",
  },
};
