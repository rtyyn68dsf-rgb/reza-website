import type { Dictionary } from "./nl";

/**
 * English content, launched simultaneously with Dutch (Roberto also
 * works with Amsterdam's expat community). Same structure as `nl`,
 * enforced by the `Dictionary` type so the two never drift apart silently.
 *
 * Translated from the content-pack of the "REZA Health & Performance
 * content audit" (12 August 2026), which itself only shipped Dutch copy —
 * the content-pack explicitly flagged the English mirror as separate,
 * deliberately-not-included work (content-pack/07: "geen automatische
 * vertaling waard, gezien het toonniveau"). This translation aims to
 * match that tone (precise, calm, no superlatives) rather than translate
 * literally sentence by sentence.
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
    maaltijdbriefing: "Meal Briefing",
    onderzoeken: "Research",
    blog: "Blog",
    contact: "Contact",
    privacy: "Privacy Policy",
    cta: "Book your free trial session",
    kennisbank: "Knowledge base",
    strengthLogShort: "Strength Log",
    menu: {
      overRezaPage: "Why REZA",
      evidenceLibrary: "Evidence library",
      descriptions: {
        overReza: "Who is behind it and why it is so precise",
        begeleiding: "One-on-one or one-on-two, five pillars in one plan",
        werkwijze: "How a programme unfolds, step by step",
        onderzoeken: "Public library of research, in plain language",
        blog: "Articles on training, nutrition and recovery",
        maaltijdbriefing: "Log your nutrition with a photo",
      },
    },
  },
  footer: {
    tagline: "Personal, science-based coaching for strength, health and performance.",
    rights: "All rights reserved.",
    langSwitchLabel: "Language",
  },
  a11y: {
    skipToContent: "Skip to main content",
    /** See the NL dictionary — these were hardcoded in the wrong language before. */
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    breadcrumb: "Breadcrumb",
  },
  home: {
    meta: {
      title: "Personal training, one-on-one and one-on-two | REZA Health & Performance",
      description:
        "Individual coaching in strength, health and recovery. Five pillars, a personal plan and an approach you can question. One-on-one and one-on-two only.",
    },
    hero: {
      eyebrow: "REZA Health & Performance",
      title: "Getting stronger in a way",
      titleAccent: "that fits your life.",
      lead: "Personal coaching in strength, nutrition and recovery. Your programme follows your body, your schedule and what you want to be able to do in daily life.",
      ctaPrimary: "Book your free trial session",
      ctaSecondary: "See the approach",
      profileLink: "Not sure yet? Take the 4-minute check",
    },
    forWho: {
      eyebrow: "Who we work with",
      title: "For people who have already tried something",
      lead: "Most people who come to REZA aren't beginners. They've had a gym membership, sometimes a trainer, often a diet. What was missing wasn't motivation but direction: why this exercise, why this weight, why more now and less later. Those are the questions you get answered here before you start.",
      points: [
        {
          title: "Work that comes first",
          description:
            "Your schedule decides when you train. The programme is built around it, not the other way round. Two good sessions a week that you keep up are worth more than four you drop after a month.",
        },
        {
          title: "A body with a history",
          description:
            "An old knee injury, a back that sometimes acts up, a shoulder that doesn't do everything it used to. That's the starting point, not an obstacle. The programming accounts for it instead of working around it.",
        },
        {
          title: "A reason that goes beyond you",
          description:
            "Staying strong and energetic is rarely just a personal project. It decides what you can still do for the people around you in ten years' time.",
        },
      ],
    },
    pillars: {
      eyebrow: "Five pillars",
      title: "Five areas that constantly influence each other",
      lead: "Training without eating enough gets you little. Eating well without recovering doesn't either. And a programme that looks right on paper but doesn't fit your week isn't right at all. That's why these five areas are considered together at REZA, even if you come in for just one of them.",
      items: [
        {
          title: "Training & movement",
          description: "Technique, load and progression. What you train and how hard follows from what your body can handle right now.",
        },
        {
          title: "Nutrition",
          description: "Energy intake, protein and quality, translated into what you actually eat on an ordinary Tuesday.",
        },
        {
          title: "Behavior and habits",
          description: "Habits that hold up in the weeks things go wrong. Aimed at behaviour, not motivational talk.",
        },
        {
          title: "Performance",
          description: "Strength and function you notice outside the gym: the stairs, lifting a suitcase, getting through a long day.",
        },
        {
          title: "Recovery",
          description: "Sleep and recovery capacity determine how much training is worth doing. Recovery is part of the programme.",
        },
      ],
      linkLabel: "See the five pillars",
    },
    vorm: {
      eyebrow: "How we work",
      title: "One-on-one and one-on-two only",
      lead: "REZA does not offer group classes or small-group training. That's a deliberate limit. With more than two people, a trainer can no longer watch every repetition, and correcting turns into guesswork.",
      items: [
        {
          title: "One-on-one",
          description: "Full attention. The programme, the pace and the corrections are yours alone.",
        },
        {
          title: "One-on-two",
          description: "Train together with a partner, friend or family member. Two programmes, one session, the same level of supervision.",
        },
      ],
    },
    science: {
      eyebrow: "The evidence",
      title: "From research to your Tuesday evening",
      lead: "Scientific literature rarely answers the question you're asking. A meta-analysis says something about the average of hundreds of participants, not about you. Translating that average into one person with one schedule and one training history is the actual work. Here's how that translation happens.",
      steps: [
        { label: "What the research shows", description: "Systematic reviews and meta-analyses carry more weight than a single study. The sources are on this site." },
        { label: "What applies to you", description: "Your age, training years, capacity and goal determine which part of that evidence is relevant." },
        { label: "What's actually doable", description: "A plan that doesn't fit your week isn't a plan. Feasibility matters as much as theory." },
        { label: "What actually happens", description: "What we measure shows whether the assumption held up. If not, the plan changes." },
      ],
    },
    research: {
      eyebrow: "Evidence library",
      title: "Our sources are online, with links",
      lead: "REZA keeps a public library of the research behind the coaching. Each study lists what was studied, how strong the evidence is, and what it means in practice, including studies that show something other than expected, because those often say more than the ones that confirm the story.",
      ctaLabel: "See the evidence library",
    },
    method: {
      eyebrow: "Approach",
      title: "Six steps, then again",
      lead: "You go through the first four steps once. The last two keep repeating for as long as you train at REZA.",
      steps: [
        { title: "Intake", description: "Who you are, what you do, what you've already tried and why it didn't work then." },
        { title: "Analysis", description: "Movement quality, capacity and baseline figures are recorded." },
        { title: "Plan", description: "A programme built around your goal, your level and the number of days you actually have." },
        { title: "Coaching", description: "Every session together. Technique is corrected in the moment, not afterwards." },
        { title: "Measuring", description: "Set moments where we check what's actually changed. Progress is established, not assumed." },
        { title: "Adjusting", description: "If something isn't working, it changes. A programme left untouched for twelve weeks is a programme no one has looked at." },
      ],
      ctaLabel: "See the full approach",
    },
    trial: {
      eyebrow: "Free trial session",
      title: "How your trial session works",
      lead: "One 60-minute appointment, free and without obligation. You experience for yourself how coaching at REZA works, before you commit to anything.",
      steps: [
        {
          title: "Sign up",
          description: "Use the form to tell us who you are and what you want to achieve. Roberto will contact you personally to agree on a time.",
        },
        {
          title: "Short intake",
          description: "We start with your goal, your week and your body's history, so the training fits from the first set.",
        },
        {
          title: "Train together",
          description: "Then we train. Technique, load and corrections, just as they happen in a real session.",
        },
      ],
      facts: [
        { label: "Duration", value: "60 minutes, including intake" },
        { label: "Location", value: "Stadsring 201, Amersfoort" },
        { label: "Together", value: "Feel free to bring a partner, friend or family member" },
        { label: "Cost", value: "Free, without obligation" },
      ],
      ctaLabel: "Book your free trial session",
    },
    kennis: {
      eyebrow: "Knowledge base",
      title: "Evidence-based, and open for anyone to read",
      lead: "What is in your programme can be traced back to research. We keep those sources public, explained in plain language.",
      items: [
        {
          title: "Evidence library",
          description: "For each study: what was researched, how strong the evidence is and what it means in practice.",
          linkLabel: "See the evidence library",
        },
        {
          title: "Blog",
          description: "Practical context alongside the library, written from the coaching itself.",
          linkLabel: "Read the articles",
        },
      ],
      profileTitle: "Performance Profile",
      profileDescription: "Find out in 4 minutes which factor is currently limiting your progress.",
    },
    achterReza: {
      eyebrow: "Behind REZA",
      title: "Why this coaching is so precise",
      body: [
        "Roberto is a lawyer. He spent years working in a field where a conclusion without evidence is worthless, and that didn't go away when he moved his career into sport and health. It's the reason you can always ask why something is in your programme at REZA, and why the answer goes further than experience alone.",
        "He's also been an entrepreneur in sport for years. That teaches you something no textbook does: a feel for what people actually stick with. Most programmes don't fail because they're wrong, but because they don't fit the life of the person who has to carry them out.",
      ],
      values: [
        { title: "Strength", description: "Growing physically and mentally stronger, at your pace." },
        { title: "Results-driven", description: "Results you notice in your daily life." },
        { title: "Family", description: "Health that benefits the people around you too." },
        { title: "Health", description: "Lasting vitality, not a quick fix." },
        { title: "Science", description: "Evidence-based, not assumed." },
      ],
      linkLabel: "Read more about REZA",
    },
    cta: {
      title: "Book your free trial session",
      lead: "A trial session costs nothing and commits you to nothing. We discuss where you stand now, train together and see whether REZA is the right choice for you. If it isn't, we'll say so.",
      ctaPrimary: "Book your free trial session",
      ctaSecondary: "See the research",
    },
  },
  contact: {
    meta: {
      title: "Book your free trial session | REZA Health & Performance",
      description:
        "A free 60-minute trial session in Amersfoort: a short intake and training together. We will also tell you honestly if REZA is not the right choice for you.",
    },
    hero: {
      eyebrow: "Free trial session",
      title: "Book your free trial session",
      lead: "Tell us briefly who you are and what you're working towards. We'll get in touch personally to find a time that works for you. Have a different question? You can ask it here too.",
    },
    reassurance: {
      title: "What to expect",
      points: [
        {
          title: "A personal reply",
          description: "You'll hear from Roberto himself, not an automated system. We'll agree together on a time that suits you.",
        },
        {
          title: "60 minutes, free and without obligation",
          description: "A short intake about your situation and goal, then we train together. At the Stadsring in Amersfoort, and you are welcome to bring someone along.",
        },
        {
          title: "No sales pitch",
          description: "If REZA isn't the right choice for you, we'll say so in this conversation.",
        },
      ],
    },
    form: {
      name: "Name",
      email: "Email address",
      phone: "Phone number",
      optionalLabel: "optional",
      interest: "What would you like to talk about?",
      interestPlaceholder: "Choose whichever comes closest",
      interestOptions: {
        pt1op1: "Personal Training one-on-one",
        pt1op2: "Personal Training one-on-two",
        voeding: "Nutrition coaching",
        mentaal: "Behavior and habits",
        herstel: "Performance & recovery",
        anders: "Something else",
        weetNogNiet: "I don't know yet",
      },
      message: "Where do you stand right now?",
      messagePlaceholder: "A few sentences is enough. What you're doing now, what you want to achieve, and what hasn't worked so far.",
      consent:
        "I have read the privacy statement and understand that REZA Health & Performance uses my details to contact me about this message.",
      submit: "Send message",
      trial: {
        interest: "Who are you training with?",
        interestPlaceholder: "Make a choice",
        interestOptions: {
          pt1op1: "On my own (one-on-one)",
          pt1op2: "With someone else (one-on-two)",
        },
        message: "What do you want to achieve?",
        messagePlaceholder: "A few sentences is enough. For example: getting stronger, getting rid of a recurring complaint, or being able to do what you used to.",
        submit: "Book my free trial session",
        successTitle: "Thank you, your trial session request has been received.",
      },
      submitting: "Sending…",
      successTitle: "Your message has been sent.",
      successBody: "We'll get in touch with you personally to agree on a time.",
      confirmationSent: "You will receive a confirmation by email. If you don't see it, please check your spam folder.",
      confirmationFailed: "The automatic confirmation could not be sent, but your message has been received.",
      errors: {
        required: "This field is required.",
        invalidEmail: "Please enter a valid email address.",
        tooShort: "This field is too short.",
        tooLong: "This field is too long.",
        invalidPhone: "Please enter a valid phone number.",
        rateLimited: "You've already sent a message recently. Please try again in a few minutes.",
        sendFailed: "Something went wrong while sending. Please try again later.",
        timeout: "Receipt could not be confirmed in time. Your details remain in the form; please try again.",
      },
    },
  },
  overReza: {
    meta: {
      title: "About REZA: from legal work to the gym",
      description:
        "Why REZA deliberately coaches fewer people than it could, and what that means for your coaching.",
    },
    eyebrow: "About REZA",
    title: "Why REZA exists",
    heroIntro:
      "The fitness industry has no shortage of supply. What's scarce is coaching where someone can explain why your programme looks the way it does. REZA was set up to make that difference, which means we deliberately coach fewer people than we could.",
    achtergrond: {
      title: "From the law to the gym",
      body: [
        "Roberto began his career as a lawyer. That profession unlearns you of one thing: the idea that a strong conviction is enough. A position without evidence doesn't hold up, and anyone who lets a weak argument slide because it sounds good always comes back to it.",
        "That way of thinking carried over into the work that pulled him more. He's been an entrepreneur in sport for years, with people on the floor every day. He's seen up close what works, and what happens to programmes that look fine on paper but don't fit someone's life.",
        "REZA emerged at the point where those two things meet. Sports science says what's likely to work. Practical experience says what someone will actually do. A good programme accounts for both.",
      ],
    },
    watDatBetekent: {
      title: "What you notice from this",
      body: [
        "Questions get answered. If you want to know why you're doing four sets and not six, or why your protein intake sits at a particular number, you'll get the answer and where it comes from. Where the evidence is thin, you'll hear that too. Projecting certainty that isn't there is the fastest way to lose trust.",
        "Beyond that, little is assumed. Progress is recorded, not estimated. If it turns out after six weeks that the assumption was wrong, the plan changes. That isn't a change of course, it's the whole point of measuring.",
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
      body: "The best way to judge whether this fits you is to look at the approach. It sets out, step by step, what happens from the first conversation onwards.",
      ctaPrimary: "See the approach",
      ctaSecondary: "Book your free trial session",
    },
  },
  begeleiding: {
    meta: {
      title: "Training, nutrition and recovery, tailored | REZA Health & Performance",
      description:
        "Personal coaching with attention to technique, load, nutrition and habits. No standard programme, but a plan you actually stick with.",
    },
    eyebrow: "Coaching & services",
    title: "Five pillars, one plan",
    lead: "You come in with one question. Getting stronger, losing weight, resolving a recurring complaint, being able to do again what you once could. That becomes the starting point, but it rarely stays there: anyone who wants to train better runs into recovery within a few weeks, and anyone who wants to eat better finds it's mostly a matter of planning. That's why these five areas are considered together.",
    services: [
      {
        title: "Training & movement",
        paragraphs: [
          "Training hard is the easy part. The question is what you train, how hard, how often and why exactly that way. That's where the difference lies between progress and lifting the same weight for three years. It starts with the movement itself. How an exercise is performed determines which muscles do the work and which joints take the load. Two people doing the same squat load their hip and knee completely differently, depending on leg length, ankle mobility and how they control the movement. At REZA, we therefore look first at how you move, before adding any weight. Technique isn't an introduction to the training. It is the training.",
          "Then comes progression. Muscles and tendons get stronger by receiving a stimulus that's slightly heavier than what they're used to, then getting time to adapt. Keep the stimulus the same, and adaptation stops. Increase it too fast, and you run into overload. Progressive overload is the skill of keeping that difference exactly right, which can mean more weight, but just as easily more reps, an extra set, better execution or less rest. How much training you need is a question with an answer that differs per person. Research on training volume paints a clear picture: more weekly sets deliver more muscle growth on average, but that relationship flattens out, and there's a point where extra work mostly costs extra recovery. Where that point sits for you depends on your training years, age, sleep, stress and how much else you do in a day. For most people with a demanding job, the optimum sits lower than they think, and the gain lies in better sessions rather than more of them. Intensity works the same way. Training to the point where a rep is no longer possible isn't necessary for strength or muscle growth, and the literature is fairly consistent on that. What is necessary is getting close to that point: a set left with four reps in reserve does demonstrably less than one left with one or two. Pushing everything to the limit every week costs more recovery than it delivers.",
          "All of that gets translated into a programme with direction. What you do in week twelve follows from what happened in week one, not from a template that happened to be available.",
        ],
      },
      {
        title: "Nutrition",
        paragraphs: [
          "Most nutrition advice online isn't wrong. It just isn't yours. \"Eat healthy\" and \"drink more water\" say nothing about how much you need, when, and what to do in a week with three business dinners.",
          "Nutrition coaching at REZA starts with two numbers: how much energy you take in relative to what you burn, and how much protein you eat. Together, those determine most of what happens to your body composition. If you want to lose weight while keeping muscle mass, you need a deficit large enough to do something and small enough not to undermine your training. Research shows that a large energy deficit measurably slows the build-up of muscle mass, while strength gains often hold up better. That's a reason to choose a deficit deliberately rather than as large as possible. Protein is the second lever. The literature is unusually consistent here: for people doing strength training, extra protein delivers a small but real gain in strength and fat-free mass, with a point beyond which more adds almost nothing. That point sits higher than the average person reaches and lower than the fitness industry suggests. For people over fifty there's extra reason to pay closer attention, since muscle building becomes less responsive to the same amount with age. After that comes the quality of what you eat, which is more than a health question. Foods high in fibre, water and volume keep you fuller on the same amount of energy. Get that right and you need less willpower, and willpower is the first thing to run out. What doesn't happen: no forbidden foods, no meal plans down to the gram, no advice that only works in a week without birthdays. What does happen is that we work out what you actually eat, where the room is, and which two or three adjustments deliver the most for the least effort.",
          "Boundary: REZA provides nutrition coaching within sport and health. In the case of a medical condition, a nutrition-related diagnosis, or medication that requires adjustments, REZA refers you to a dietitian or doctor. That's not a formality but a boundary we hold.",
        ],
      },
      {
        title: "Behavior and habits",
        paragraphs: [
          "Almost no one drops out because the programme was wrong. People drop out in week seven, after a busy stretch, when two missed sessions turn into a missed month. That's what this part focuses on. Motivation is the least useful lever here. Motivation shifts with sleep, work pressure and the weather, and anyone who makes their training depend on it ends up training exactly on the days that were easy anyway. What does hold up are commitments so small and so fixed that they stop requiring a decision. Research on habit formation shows behaviour sticks better when it's tied to a fixed moment or an existing routine than when it depends on an intention.",
          "Beyond that, it's about consistency rather than perfection. Someone who hits 80 percent of their sessions over two years gets further than someone who does everything perfectly for three months and then stops. In practice that means a plan with a minimum version for busy weeks, worked out in advance instead of improvised the moment things go wrong. It's also about how you handle load. A stretch where things feel heavier is normal and part of the process, but telling healthy fatigue apart from a signal to scale back is something most people don't do well on their own. That's exactly where an outsider tracking your data makes the difference.",
          "Boundary: this is coaching aimed at behaviour, habits and consistency. It is not psychological treatment and doesn't replace it. Where a concern calls for that, REZA refers you on.",
        ],
      },
      {
        title: "Performance",
        paragraphs: [
          "Performance here doesn't mean showing up at a starting line. It's about what your body can do on an ordinary day: taking the stairs without thinking about it, lifting a suitcase into an overhead locker, getting through a long workday without the evening being a write-off.",
          "Strength is the most useful yardstick here, and not just because it's measurable. Population research shows a consistent link between muscle-strengthening activity and a lower risk of serious conditions, and between grip strength and general health outcomes in older adults. That's observational data, so caution around cause and effect is warranted. But the direction is stable enough to take strength seriously as something that reaches further than the gym.",
          "What gets measured depends on your goal. Usually that's a combination of capacity in the key exercises, body composition and a few functional tests. Those numbers aren't the point in themselves. They're the means to establish whether the approach is working, because that's the only question that matters in week eight.",
        ],
        sources: [
          { label: "Momma et al. 2022: muscle-strengthening activity and risk of serious conditions", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
          { label: "Lee 2020: grip strength and disease-specific mortality in older adults", slug: "knijpkracht-en-sterfte-bij-ouderen" },
        ],
      },
      {
        title: "Recovery",
        paragraphs: [
          "Training is the stimulus. Adaptation happens afterwards. Get that reversed and you reach the point where more training delivers less. Sleep is the heaviest-weighing part of this, and also the most underestimated. Research on acute sleep deprivation shows a measurable drop in physical performance, and among people who train intensively, worse sleep tracks with periods of excessive load. For someone sleeping short four nights a week and wondering why progress has stalled, that's often a more relevant lever than the training programme itself.",
          "The balance between load and recovery is also actively managed. A good programme includes lighter weeks, and they aren't built in because something went wrong. They're built in because adaptation takes time and constantly pushing harder eventually stalls.",
          "What you notice from this in practice: the number of sessions is matched to what you can handle, not to what's theoretically possible. And during a stretch of heavy workload, poor sleep or illness, the programme scales down instead of you dropping it altogether.",
        ],
        sources: [
          { label: "Craven et al. 2022: acute sleep deprivation and physical performance", slug: "acuut-slaaptekort-fysieke-prestaties" },
        ],
      },
    ],
    servicesTitle: "Our services",
    healthBoundary:
      "REZA provides coaching in sport, training and general health. We do not make medical diagnoses and do not treat psychological or medical conditions. If in doubt, we refer you to a doctor, physiotherapist, dietitian or psychologist.",
    vorm: {
      title: "One-on-one or one-on-two",
      lead: "REZA works exclusively with one or two people at a time. No group classes, no small-group training. The reason is practical: with more people you can no longer watch every single rep, and correcting turns into noticing something after the fact.",
      items: [
        {
          title: "One-on-one",
          description: "Full attention for the whole session. The programme, the pace and the corrections are entirely yours.",
        },
        {
          title: "One-on-two",
          description:
            "Train with a partner, friend or family member. Each with their own programme, the same level of supervision. For many people this works better than training alone, because it becomes a commitment shared with someone else.",
        },
      ],
    },
    closing: "What matters most to you here depends on where you stand right now. That's exactly what we work out during a free trial session.",
    cta: "Book your free trial session",
    ctaSecondary: "See the approach",
    microcopy: "We discuss rates in the conversation itself, once it's clear which coaching fits you.",
  },
  werkwijze: {
    meta: {
      title: "How a programme at REZA unfolds | Approach",
      description:
        "Six steps: you go through the first four once, the last two keep repeating for as long as you train. The difference between a schedule and coaching.",
    },
    eyebrow: "Approach",
    title: "How a programme at REZA unfolds",
    lead: "Six steps. You go through the first four once, at the start. The last two keep repeating for as long as you train, and that's exactly the difference between a programme and coaching.",
    stepsTitle: "The steps",
    steps: [
      {
        title: "Intake",
        paragraphs: [
          "The first conversation is only briefly about your goal. That's usually told in two sentences. The rest of the time is about what surrounds it: what your week looks like, how much you actually sleep, what you've tried before and at what point that stalled. What history your body carries, which complaints keep coming back, and what you used to be able to do that you can't anymore.",
          "That last part usually delivers the most information. Someone who has started three times before and stopped three times in the same month doesn't need a new schedule, but a different setup.",
        ],
      },
      {
        title: "Analysis",
        paragraphs: [
          "Before a plan is made, we establish where you stand. That happens across four areas: how you move, what you can handle, what your baseline figures are, and what your context allows.",
          "Movement analysis shows which exercises make sense right now and which variation suits your build best. Capacity determines how much volume we start with, because starting at the level you want to reach in six months is the fastest way to quit again. Baseline figures are the numbers we measure against later. And context, your schedule, determines how much of all this is realistic.",
        ],
      },
      {
        title: "Plan",
        paragraphs: [
          "On that basis comes a programme with a build-up over several months. It sets out not just what you do this week, but where it's heading and when the load increases. Lighter weeks are planned in advance.",
          "Where relevant, nutrition and recovery are part of the same plan. Someone training four times a week on 1,400 kilocalories doesn't have a training problem.",
        ],
      },
      {
        title: "Coaching",
        paragraphs: [
          "Every session happens together with your trainer. Technique is corrected the moment something goes wrong, not afterwards, weights are judged set by set, and when an exercise doesn't feel right that day, something else is chosen on the spot.",
          "This is the part that can't be replaced by an app or a schedule. What happens in the session determines whether the plan on paper actually gets carried out.",
        ],
      },
      {
        title: "Measuring",
        paragraphs: [
          "At set moments, we establish what's changed. Training data shows whether the load is actually increasing. Depending on your goal, that's supplemented with body composition measurements or functional tests.",
          "This is deliberately its own step. Without measurement, progress is a feeling, and feeling is exactly where people go wrong: in a week of poor sleep a session feels heavy even while the weights went up.",
        ],
      },
      {
        title: "Adjusting",
        paragraphs: [
          "The measurements determine what happens next. If things go as expected, the plan continues. If too little happens, we work out why: too little stimulus, too little recovery, too little food, or too little actually carried out. Each of those four calls for a different fix, and telling them apart is half the work.",
          "A programme left unchanged for three months is a programme no one has looked at.",
        ],
      },
    ],
    expect: {
      title: "What to expect",
      body: [
        "Your first appointment is a free 60-minute trial session: a short intake, then we train together. No obligation. You don't need to prepare anything, though it helps if you know what your week looks like on average.",
        "If it turns out REZA isn't the right choice for you, you'll hear that in that conversation. Someone who thrives mainly in a group is in the wrong place here, and it's better to establish that upfront.",
      ],
    },
    ctaPrimary: "Book your free trial session",
    ctaSecondary: "See the research",
  },
  onderzoeken: {
    meta: {
      title: "The research behind training, nutrition and recovery | REZA Health & Performance",
      description:
        "167 selected publications, translated into what you can do with them in practice. Not a scientific paper, but a clear rationale.",
    },
    eyebrow: "Evidence library",
    title: "What our choices are based on",
    heroIntro: [
      "Every provider in this industry calls itself evidence-based. What rarely happens is that someone shows which sources that actually means and what's in them. This library does. For each study you'll find the conclusion, how strong the evidence is, what REZA does with it, and a link to the original publication.",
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
{ grade: "A", label: "High confidence", description: "Multiple consistent meta-analyses or a position stand. Sufficient basis for a fixed choice in the coaching." },
      { grade: "B", label: "Reasonable confidence", description: "A solid systematic review with caveats, or consistent indications with a limited scope." },
      { grade: "C", label: "Interpret with caution", description: "Limited, mixed or hard-to-translate evidence. Useful as direction, not as a rule." },
      { grade: "D", label: "Not usable as a basis", description: "Insufficient quality or insufficient applicability to our target group. Included for illustration or refutation." },

    ],
    library: {
      title: "The library",
      /** `{count}` is replaced at render time with the real number of studies. */
      lead: "The library is organised by the five pillars and holds {count} selected publications. This collection keeps growing: new research is added once it genuinely adds to or contradicts existing knowledge.",
      /** Index column headers (Concept 1 pivot, 14-08-2026). */
      columnId: "ID / Year",
      columnTitle: "Title & topic",
      columnJournal: "Journal / verification",
      lastUpdatedLabel: "Last updated",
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
      back: "Back to the evidence library",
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
      "This library isn't an appendix. Its contents determine how programmes are built and where the limits sit on what we're willing to promise. Where the evidence is strong, the approach is definite. Where it's thin, we leave room for the idea that it could be different.",
    ctaPrimary: "See the five pillars",
    ctaSecondary: "Book your free trial session",
  },
  strengthLog: {
    eyebrow: "REZA Strength Log",
    title: "What you record, you can judge",
    lead: "Almost everyone overestimates their own consistency and underestimates how slowly progress actually happens. That's not a character flaw but a memory problem: after eight weeks, no one remembers exactly what weight they started with in week two. Strength Log solves that by simply recording it.",
    sections: [
      {
        title: "Why this is more than keeping a log",
        body: [
          "A training log isn't a diary. It's the only way to establish whether the approach is working, and that's a different question from whether the training felt heavy.",
          "With a few months of data, you see things that are invisible in the moment. That your upper body progresses faster than your legs. That your performance reliably drops in the week after a trip. That the weeks you felt worst were the weeks with the biggest jump in load. And that a three-week plateau almost always coincides with something outside the gym.",
          "Those are exactly the patterns adjustments get based on. Without data, that adjustment is a guess. With data, it's a decision.",
        ],
      },
      {
        title: "Part of the coaching",
        body: [
          "The log isn't separate from the rest. What goes into it is the starting point for steps five and six of the approach: measuring and adjusting. What happens in the session gets recorded, and what's recorded determines what changes in the next period.",
        ],
      },
    ],
    closing: "Want to know how Strength Log fits into your programme? Bring it up during your free trial session.",
    ctaPrimary: "Discuss this in your free trial session",
    ctaSecondary: "See the approach",
  },
  appLaunch: {
    eyebrow: "The app",
    badge: "Launching 1 January 2027",
    title: "Strength Log is coming to your phone",
    lead: "The REZA app will be where you record your training and where your coach follows along. It is in development and is being prepared for iOS and Android.",
    dateLabel: "Launch date",
    dateValue: "1 January 2027",
    platformLabel: "Platforms",
    platformValue: "iOS and Android, in preparation",
    disclaimer: "There is nothing to download yet and you cannot sign in yet. What you see here is a preview of the sign-in screen, not a working app.",
    ctaPrimary: "Book your free trial session",
    ctaSecondary: "Read about Strength Log",
    screen: {
      portal: "Coaching",
      emailLabel: "Email address",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      show: "SHOW",
      signIn: "Sign in",
      forgot: "Forgot your password?",
      available: "Available from 1 January 2027",
      preview: "Preview · not yet in use",
    },
  },
  maaltijdbriefing: {
    meta: {
      title: "Meal Briefing — logging what you eat with a photo",
      description:
        "You log your eating pattern with a photo. Your coach sees patterns in it and gives you personal follow-up actions — no calorie counter, no chatbot.",
    },
    hero: {
      eyebrow: "Meal Briefing",
      title: "A photo of your plate. No calorie counter.",
      lead: "You log what you eat. Your coach sees patterns in it, not an isolated number, and connects that to your training and recovery.",
    },
    uitleg: {
      title: "How this works",
      body: [
        "For a meal you want to log, you take a photo and add a few tags: time of day, where you ate, how full you felt. No lengthy logging, no scale.",
        "A provisional suggestion appears of what's on the plate, with a confidence marker per item. That suggestion isn't a measurement or a diagnosis. It's a starting point for the conversation with your coach, and your own correction counts for more than the suggestion.",
        "After a number of photos, a pattern emerges: a lunch that's often small, a late dinner, little visible protein. That pattern, not the single photo, decides the follow-up question.",
      ],
    },
    grenzen: {
      title: "What this isn't",
      points: [
        "No calorie counter and no macros down to the gram — there's deliberately no large number at the centre.",
        "No diagnosis and no medical judgement. In case of a medical condition or a nutrition-related diagnosis, REZA refers you to a dietitian or doctor.",
        "No automatic chat towards you. Your coach chooses which question actually reaches you, and nothing is sent automatically.",
      ],
    },
    demo: {
      title: "What a briefing looks like",
      lead: "A fixed, invented example meal — no real photo, no personal data, no real analysis.",
      watermark: "Demo — not personal advice",
      componentsLabel: "Likely components",
      components: [
        { label: "Protein source", confidence: "Medium confidence" },
        { label: "Carbohydrate source", confidence: "High confidence" },
        { label: "Vegetable", confidence: "Low confidence" },
      ],
      disclaimer: "Provisional suggestion · not a measurement · not a diagnosis.",
    },
    klantenOnly: {
      title: "For active clients",
      body: "The weekly pattern, your coach's response, and the link with your training and recovery are part of the coaching — available once you're a client, not in this demo.",
    },
    cta: {
      title: "Discuss this in your free trial session",
      lead: "Want to know how the Meal Briefing fits into your programme?",
      ctaPrimary: "Book your free trial session",
      ctaSecondary: "See the approach",
    },
  },
  blog: {
    meta: {
      title: "Blog",
      description:
        "Articles from REZA Health & Performance on training, nutrition, recovery and behavior and habits.",
    },
    hero: {
      eyebrow: "Blog",
      title: "Articles on Training, Nutrition and Recovery",
      lead: "Practical context alongside the evidence library — written from the coaching itself.",
    },
    lastUpdated: "Structure last updated: 25 August 2026",
    emptyState: {
      title: "No articles published yet",
      body: "No articles have been published in this selection yet.",
    },
    searchPlaceholder: "Search by topic…",
    filterAllLabel: "All categories",
    countLabel: "of",
    countSuffixSingular: "article",
    countSuffixPlural: "articles",
    noResults: "No articles found for this search.",
    backToBlog: "← Back to the blog",
    sourcesTitle: "Sources in the evidence library",
    limitationsTitle: "Limitations",
    generalDisclaimer:
      "This article is general education and does not replace personal diagnosis or treatment. If you have symptoms, a condition or take medication, consult your GP or treating professional first.",
    relatedTitle: "Related articles",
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
  errorPage: {
    title: "Something went wrong",
    lead: "This page couldn't be loaded. Try again, or go back to the homepage.",
    retry: "Try again",
    backHome: "Back to home",
  },
};
