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
    studyLinkLabel: "Read the study",
    studies: [
      {
        topic: "Strength training, the big picture",
        conclusion: "Strength training improves strength, muscle mass, power and physical function in healthy adults.",
        body: "The ACSM Position Stand (2026) synthesises 137 systematic reviews and more than 30,000 participants.",
        rating: "A",
        source: {
          label: "ACSM Position Stand, 2026, Medicine & Science in Sports & Exercise",
          url: "https://pubmed.ncbi.nlm.nih.gov/41843416/",
        },
      },
      {
        topic: "Protein and muscle preservation",
        conclusion:
          "Adequate protein intake gives, on average, a small additional improvement in strength and fat-free mass during prolonged strength training.",
        body: "Meta-analysis of 49 studies and 1,863 participants (Morton et al., 2018).",
        rating: "A",
        source: {
          label: "Morton et al., 2018, British Journal of Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/28698222/",
        },
      },
      {
        topic: "Training volume and muscle growth",
        conclusion: "More weekly sets is linked to more muscle growth, though more isn't always better.",
        body: "Meta-analysis of 15 studies (Schoenfeld et al., 2017).",
        rating: "A/B",
        source: {
          label: "Schoenfeld et al., 2017, Journal of Sports Sciences",
          url: "https://pubmed.ncbi.nlm.nih.gov/27433992/",
        },
      },
      {
        topic: "Training to failure",
        conclusion: "Training to muscular failure is not necessary for gains in strength or muscle size.",
        body: "Meta-analysis of 15 studies (Grgic et al., 2022).",
        rating: "B",
        source: {
          label: "Grgic et al., 2022, Journal of Sport and Health Science",
          url: "https://pubmed.ncbi.nlm.nih.gov/33497853/",
        },
      },
      {
        topic: "Training frequency",
        conclusion:
          "At equal weekly training volume, it matters little for muscle growth whether you train a muscle group once, twice or more often per week.",
        body: "Meta-analysis of 25 studies (Schoenfeld, Grgic & Krieger, 2019).",
        rating: "B",
        source: {
          label: "Schoenfeld, Grgic & Krieger, 2019, Journal of Sports Sciences",
          url: "https://pubmed.ncbi.nlm.nih.gov/30558493/",
        },
      },
      {
        topic: "Load: heavy or light",
        conclusion:
          "For strength, heavy training works best; for muscle growth, load matters less, as long as sets are taken to (near) failure.",
        body: "Meta-analysis of 21 studies comparing light and heavy loads (Schoenfeld et al., 2017).",
        rating: "B",
        source: {
          label: "Schoenfeld et al., 2017, Journal of Strength and Conditioning Research",
          url: "https://pubmed.ncbi.nlm.nih.gov/28834797/",
        },
      },
      {
        topic: "Periodization",
        conclusion: "Linear and undulating (daily-varying) periodization produce comparable muscle growth.",
        body: "Meta-analysis of 13 studies on periodization models (Grgic et al., 2017).",
        rating: "B",
        source: {
          label: "Grgic et al., 2017, PeerJ",
          url: "https://pubmed.ncbi.nlm.nih.gov/28848690/",
        },
      },
      {
        topic: "Rest between sets",
        conclusion:
          "Strength gains are possible even with short rest periods, but longer rest (roughly two to three minutes) usually produces more strength gain, especially in trained lifters.",
        body: "Systematic review of rest interval duration and strength (Grgic et al., 2017).",
        rating: "B",
        source: {
          label: "Grgic et al., 2017, Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/28933024/",
        },
      },
      {
        topic: "Full vs. partial range of motion",
        conclusion:
          "Training through a full range of motion appears more favourable for leg muscle growth than training with a limited range.",
        body: "Systematic review of 6 studies (Schoenfeld & Grgic, 2020) — a limited evidence base, so interpret with caution.",
        rating: "C",
        source: {
          label: "Schoenfeld & Grgic, 2020, SAGE Open Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/32030125/",
        },
      },
      {
        topic: "Repetition tempo",
        conclusion:
          "Moving very slowly (more than 10 seconds per repetition) appears less favourable for muscle growth; within a normal tempo, exact speed makes little difference.",
        body: "Systematic review and meta-analysis (Schoenfeld, Ogborn & Krieger, 2015) — the number of controlled studies is limited.",
        rating: "C",
        source: {
          label: "Schoenfeld, Ogborn & Krieger, 2015, Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/25601394/",
        },
      },
      {
        topic: "Eccentric training",
        conclusion:
          "Heavy eccentric training (the phase where the muscle lengthens under load) produces slightly greater strength and mass gains than purely concentric training.",
        body: "Meta-analysis of 20 randomised trials (Roig et al., 2009).",
        rating: "B",
        source: {
          label: "Roig et al., 2009, British Journal of Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/18981046/",
        },
      },
      {
        topic: "Blood flow restriction training",
        conclusion:
          "Training with light loads and partial blood-flow restriction produces muscle growth comparable to heavy training, but less strength gain.",
        body: "Meta-analysis comparing BFR training with heavy training (Lixandrão et al., 2018).",
        rating: "B",
        source: {
          label: "Lixandrão et al., 2018, Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/29043659/",
        },
      },
      {
        topic: "Protein timing",
        conclusion:
          "The exact timing of protein intake around training matters less than long assumed; total daily protein intake carries more weight.",
        body: "Meta-regression of 20 to 23 studies (Schoenfeld, Aragon & Krieger, 2013).",
        rating: "B",
        source: {
          label: "Schoenfeld, Aragon & Krieger, 2013, Journal of the International Society of Sports Nutrition",
          url: "https://pubmed.ncbi.nlm.nih.gov/24299050/",
        },
      },
      {
        topic: "Nutrition during a muscle-building phase",
        conclusion:
          "For muscle growth with limited fat gain, a modest calorie surplus (roughly 10-20%) with sufficient protein spread across the day is enough.",
        body: "Narrative review of the literature on nutrition for bodybuilders in the off-season (Iraki et al., 2019).",
        rating: "C",
        source: {
          label: "Iraki et al., 2019, Sports",
          url: "https://pubmed.ncbi.nlm.nih.gov/31247944/",
        },
      },
      {
        topic: "Sports nutrition, the basics",
        conclusion:
          "Adequate carbohydrate, protein and fluid around training support performance and recovery; a varied diet is the foundation, supplements are a supplement.",
        body: "Joint position statement by ACSM, the Academy of Nutrition and Dietetics and Dietitians of Canada (Thomas, Erdman & Burke, 2016).",
        rating: "A",
        source: {
          label: "Thomas, Erdman & Burke, 2016, Medicine & Science in Sports & Exercise",
          url: "https://pubmed.ncbi.nlm.nih.gov/26891166/",
        },
      },
      {
        topic: "Sleep and athletic performance",
        conclusion:
          "Insufficient sleep can negatively affect sport-specific performance, though the effect on maximal strength is inconsistent.",
        body: "Systematic review of the literature on sleep loss and athletic performance (Fullagar et al., 2015).",
        rating: "C",
        source: {
          label: "Fullagar et al., 2015, Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/25315456/",
        },
      },
      {
        topic: "Foam rolling",
        conclusion:
          "Foam rolling before exercise gives a small positive effect on sprint performance and flexibility; the effect on strength and jump performance is negligible.",
        body: "Meta-analysis of studies on foam rolling and performance/recovery (Wiewelhove et al., 2019).",
        rating: "B",
        source: {
          label: "Wiewelhove et al., 2019, Frontiers in Physiology",
          url: "https://pubmed.ncbi.nlm.nih.gov/31024339/",
        },
      },
      {
        topic: "Cold water immersion after strength training",
        conclusion:
          "Regularly cooling down with cold water after strength training may actually blunt strength and muscle mass gains — active recovery produced better results in this study.",
        body: "Controlled study of 12 weeks of strength training with cold water immersion versus active recovery (Roberts et al., 2015) — a single study, not yet a broad meta-analysis.",
        rating: "C",
        source: {
          label: "Roberts et al., 2015, The Journal of Physiology",
          url: "https://pubmed.ncbi.nlm.nih.gov/26174323/",
        },
      },
      {
        topic: "Warming up and performance",
        conclusion: "A targeted warm-up generally improves the sporting performance that follows.",
        body: "Systematic review and meta-analysis of 32 studies (Fradkin et al., 2010).",
        rating: "B",
        source: {
          label: "Fradkin et al., 2010, Journal of Strength and Conditioning Research",
          url: "https://pubmed.ncbi.nlm.nih.gov/19996770/",
        },
      },
      {
        topic: "Stretching and injury prevention",
        conclusion: "There is insufficient evidence that routine stretching before or after exercise prevents injury.",
        body: "Systematic review of the literature on stretching and injury risk (Thacker et al., 2004).",
        rating: "C",
        source: {
          label: "Thacker et al., 2004, Medicine & Science in Sports & Exercise",
          url: "https://pubmed.ncbi.nlm.nih.gov/15076777/",
        },
      },
      {
        topic: "Stretching right before exercise",
        conclusion:
          "Prolonged static stretching right before maximal strength or jump exercises can temporarily reduce performance.",
        body: "Meta-analysis of 104 studies (Simic, Sarabon & Markovic, 2013).",
        rating: "A",
        source: {
          label: "Simic, Sarabon & Markovic, 2013, Scandinavian Journal of Medicine & Science in Sports",
          url: "https://pubmed.ncbi.nlm.nih.gov/22316148/",
        },
      },
      {
        topic: "Combining cardio and strength training",
        conclusion:
          "Combining cardio training with strength training can slightly blunt strength gains, but how much depends heavily on the mode, frequency and duration of the cardio training.",
        body: "Meta-analysis of 21 studies (Wilson et al., 2012).",
        rating: "B",
        source: {
          label: "Wilson et al., 2012, Journal of Strength and Conditioning Research",
          url: "https://pubmed.ncbi.nlm.nih.gov/22002517/",
        },
      },
      {
        topic: "HIIT and cardiovascular fitness",
        conclusion:
          "High-intensity interval training (HIIT) generally improves maximal oxygen uptake more than steady-pace endurance training.",
        body: "Meta-analysis of 13 controlled studies (Milanović et al., 2015).",
        rating: "B",
        source: {
          label: "Milanović et al., 2015, Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/26243014/",
        },
      },
      {
        topic: "Caffeine and athletic performance",
        conclusion: "Caffeine generally gives a small improvement in strength, endurance and jump performance.",
        body: "Umbrella review of 21 meta-analyses (Grgic et al., 2020).",
        rating: "A",
        source: {
          label: "Grgic et al., 2020, British Journal of Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/30926628/",
        },
      },
      {
        topic: "Beta-alanine",
        conclusion:
          "Beta-alanine can slightly improve performance in efforts lasting 1 to 4 minutes, particularly during repeated high-intensity exercise.",
        body: "Meta-analysis of 15 studies and 360 participants (Hobson et al., 2012).",
        rating: "B",
        source: {
          label: "Hobson et al., 2012, Amino Acids",
          url: "https://pubmed.ncbi.nlm.nih.gov/22270875/",
        },
      },
      {
        topic: "Strength training in older adults",
        conclusion:
          "Strength training improves physical function in older adults, such as walking speed and the ability to rise from a chair.",
        body: "Cochrane review, the highest standard in evidence synthesis (Liu & Latham, 2009).",
        rating: "A",
        source: {
          label: "Liu & Latham, 2009, Cochrane Database of Systematic Reviews",
          url: "https://pubmed.ncbi.nlm.nih.gov/19588334/",
        },
      },
      {
        topic: "Strength training and bone density",
        conclusion: "Strength training can slightly improve hip and lower-spine bone density in postmenopausal women.",
        body: "Meta-analysis of randomised trials in postmenopausal women (Kelley, Kelley & Kohrt, 2012).",
        rating: "B",
        source: {
          label: "Kelley, Kelley & Kohrt, 2012, BMC Musculoskeletal Disorders",
          url: "https://pubmed.ncbi.nlm.nih.gov/22992273/",
        },
      },
      {
        topic: "Strength training and blood pressure",
        conclusion: "Regular training, including strength training, lowers resting blood pressure on average.",
        body: "Meta-analysis of 93 controlled trials (Cornelissen & Smart, 2013).",
        rating: "A",
        source: {
          label: "Cornelissen & Smart, 2013, Journal of the American Heart Association",
          url: "https://pubmed.ncbi.nlm.nih.gov/23525435/",
        },
      },
      {
        topic: "Strength training and depressive symptoms",
        conclusion:
          "Strength training is associated with a meaningful reduction in depressive symptoms, regardless of age, sex or training volume.",
        body: "Meta-analysis and meta-regression of randomised trials (Gordon et al., 2018).",
        rating: "A",
        source: {
          label: "Gordon et al., 2018, JAMA Psychiatry",
          url: "https://pubmed.ncbi.nlm.nih.gov/29800984/",
        },
      },
      {
        topic: "Exercise and cognitive function",
        conclusion:
          "Regular exercise, including strength training, is associated with better cognitive function in adults over 50.",
        body: "Meta-analysis of 39 studies (Northey et al., 2018).",
        rating: "A",
        source: {
          label: "Northey et al., 2018, British Journal of Sports Medicine",
          url: "https://pubmed.ncbi.nlm.nih.gov/28438770/",
        },
      },
      {
        topic: "Exercise and type 2 diabetes",
        conclusion: "Structured exercise training improves blood sugar control in type 2 diabetes more than activity advice alone.",
        body: "Systematic review and meta-regression of 47 studies (Umpierre et al., 2011).",
        rating: "A",
        source: {
          label: "Umpierre et al., 2011, JAMA",
          url: "https://pubmed.ncbi.nlm.nih.gov/21540423/",
        },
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
