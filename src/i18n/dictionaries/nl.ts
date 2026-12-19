import { errorCopy } from "../error-copy";

/**
 * Nederlandse content, primaire taal.
 *
 * Koerswijziging 11 november 2026 (besluit Roberto Djaló), bijgesteld op
 * 26 november 2026: REZA geeft weer 1-op-1 training (REZA Fit vervalt); sinds 18-12-2026 loopt die via Yin Yang Health. De site is een
 * plek om te informeren, te inspireren en door te verwijzen:
 * - kennis: de onderzoeksbibliotheek (wekelijks aangevuld) en de artikelen
 *   (maandelijks), de bestemming van de Instagram-funnel;
 * - wie wil sporten: groepslessen bij Open Air Baarn en Open Air Amersfoort,
 *   1-op-1 training bij Yin Yang Health (sinds 18-12-2026, via /personal-training; src/data/yin-yang-health.ts).
 * Waar de dienst-copy van vóór 11-11-2026 terechtkwam: CONTENT_MIGRATION_LEDGER.md.
 *
 * Vaste regel: geen verzonnen prijzen, testimonials, keurmerken of
 * onderzoeksclaims.
 *
 * 18 december 2026 (besluit Roberto): de Strength Tracker en Indoor High
 * Performance Training staan niet meer op de site, de wachtlijsten zijn weg.
 */
export const nl = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Onderzoek en blogs over kracht, gezondheid en prestatie, vertaald naar de praktijk en elke week aangevuld.",
  },
  /**
   * Navigatie (11-11-2026). De artikelen zijn de eerste bestemming van de
   * funnel en daarom de gouden knop; de bibliotheek, de app, de groepslessen
   * en Over REZA staan als gewone menu-items. Elke pagina blijft bereikbaar
   * vanuit het hoofdmenu.
   */
  nav: {
    home: "Home",
    overReza: "Over REZA",
    onderzoeken: "Onderzoeksbibliotheek",
    blog: "Blogs",
    groepslessen: "Groepslessen",
    personalTraining: "1-op-1 training",
    contact: "Contact",
    privacy: "Privacyverklaring",
    cookies: "Cookieverklaring",
    disclaimer: "Disclaimer",
    cookieSettings: "Cookie-instellingen",
    cta: "Lees de blogs",
    menu: {
      descriptions: {
        onderzoeken: "Openbare bibliotheek met onderzoek, in gewone taal",
        groepslessen: "Buiten sporten in Baarn en Amersfoort",
        personalTraining: "Bij Yin Yang Health, 1-op-1 en buiten",
        overReza: "Wie erachter zit en waar REZA naartoe gaat",
      },
    },
  },
  footer: {
    tagline: "Onderbouwde kennis over kracht, gezondheid en prestatie. Openbaar en elke week aangevuld.",
    rights: "Alle rechten voorbehouden.",
    langSwitchLabel: "Taal",
    groups: {
      knowledge: "Kennis",
      reza: "REZA",
      legal: "Juridisch",
    },
    locationLabel: "Vestiging",
    kvkLabel: "KvK",
    /** 18-12-2026: waar Roberto verder werkt, subtiel onder de slogan. */
    elders: { label: "Ook van Roberto Djaló" },
  },
  a11y: {
    skipToContent: "Ga direct naar de inhoud",
    /**
     * Stonden hardcoded in het Nederlands in Header.tsx/Footer.tsx en in het
     * Engels ("Breadcrumb") op de studiepagina — een schermlezer kreeg
     * daardoor landmark-namen in de verkeerde taal te horen.
     */
    mainNav: "Hoofdnavigatie",
    mobileNav: "Mobiele navigatie",
    footerNav: "Footernavigatie",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    /** Zichtbare tekst op de menuknop; een icoon alleen is voor veel bezoekers te vaag. */
    menuLabel: "Menu",
    closeLabel: "Sluiten",
    breadcrumb: "Kruimelpad",
    externalLink: "opent een andere website",
  },
  /** Kantlijnfeiten voor binnenpagina's: alleen wat vaststaat. */
  facts: {
    formLabel: "Vorm",
    locationsLabel: "Locaties",
    publicationsLabel: "Publicaties",
    updatedLabel: "Bijgewerkt",
    articlesLabel: "Blogs",
    statusLabel: "Status",
  },
  home: {
    meta: {
      title: "Onderzoek en blogs over kracht, gezondheid en prestatie | REZA",
      description:
        "REZA Health & Performance in Amersfoort: openbare onderzoeksbibliotheek en blogs over training, voeding en herstel, in gewone taal.",
    },
    /**
     * Hero (11-11-2026): binnen vijf seconden wat dit is (kennis, openbaar),
     * waarom het te vertrouwen is (bronnen, ook waar het bewijs ophoudt) en
     * waar u begint (de artikelen).
     */
    hero: {
      kicker: "Kennis over kracht, gezondheid en prestatie",
      title: "Wat werkt, waarom het werkt en waar het bewijs ophoudt.",
      lead: "REZA Health & Performance zoekt uit wat onderzoek zegt over training, voeding en herstel, en schrijft dat op in gewone taal. De onderzoeksbibliotheek en de blogs zijn openbaar en groeien elke week.",
      ctaPrimary: "Lees de blogs",
      ctaSecondary: "Bekijk de onderzoeksbibliotheek",
      facts: "Gratis te lezen · geen account nodig · elke maand een nieuwe blog",
      human: "Onder redactie van Roberto Djaló, oprichter van REZA.",
    },
    /**
     * Drie ingangen in één oogopslag (26-11-2026): blogs, bibliotheek en
     * Performance Profile even zichtbaar, als rustige index in plaats van
     * harde knoppen. `{count}` komt live uit de data.
     */
    routes: {
      label: "Waar wilt u beginnen?",
      blogs: { title: "Blogs", description: "Eén vraag uit de praktijk per maand, helder uitgelegd.", meta: "{count} artikelen" },
      library: { title: "Onderzoeksbibliotheek", description: "Elke studie met bewijskracht, ook als het tegenvalt.", meta: "{count} publicaties" },
      profile: { title: "Performance Profile", description: "Zie waar uw route naar een sterker lichaam begint.", meta: "6 minuten" },
    },
    /** Regel boven de hero: studies uit de laatste actualiteitenronde (15-11-2026). */
    newResearch: {
      badge: "Nieuw",
      label: "Onderzoek",
      more: "+ {count} meer in deze ronde",
    },
    /**
     * Folio "Stand van REZA": wat er nu is, op één vel. Bibliotheek en
     * artikelen zijn live uit de data; groepslessen en 1-op-1 training zijn vaste feiten.
     */
    folio: {
      title: "Stand van REZA",
      status: "Live uit de data",
      libraryLabel: "Bibliotheek",
      libraryValue: "{count} publicaties, bijgewerkt op {date}",
      articlesLabel: "Blogs",
      articlesValue: "{count} gepubliceerd, elke maand een nieuwe",
      groupsLabel: "Groepslessen",
      groupsValue: "Buiten, in Baarn en Amersfoort",
      personalLabel: "1-op-1 training",
      personalValue: "Bij Yin Yang Health, buiten",
      footer: "Bibliotheek en blogs tellen live mee bij elke update.",
    },
    /** Hoofdstuk "Bewijs" op de homepage; de cijfers komen live uit src/data/studies.ts. */
    research: {
      eyebrow: "Onderzoeksbibliotheek",
      title: "Onze bronnen staan online, met link",
      lead: "Per studie staat er wat er onderzocht is, hoe zwaar het bewijs weegt en wat het betekent voor de praktijk, met een link naar de originele publicatie. Ook de studies die iets anders laten zien dan verwacht staan erin, want die zeggen vaak meer dan de bevestigende. Elke week komt er onderzoek bij.",
      ctaLabel: "Bekijk de onderzoeksbibliotheek",
      folioStatus: "Live uit de bibliotheek",
      updatedLabel: "Laatst bijgewerkt",
      newLabel: "Nieuw in de laatste ronde",
      distributionLabel: "Verdeling naar bewijskracht",
    },
    articles: {
      eyebrow: "Blogs",
      title: "Nieuwste blogs",
      lead: "Het begint vaak met een vraag die iemand stelt, op Instagram of na een les. Elke maand werken we er één uit in een blog, gekoppeld aan de studies in de bibliotheek.",
      ctaLabel: "Alle blogs",
    },
    groups: {
      eyebrow: "Samen sporten",
      title: "Liever zelf in beweging?",
      lead: "Roberto geeft groepslessen in de buitenlucht, bij Open Air Baarn en Open Air Amersfoort: onder begeleiding, in een groep die op u rekent. Liever persoonlijk? Dan traint u 1-op-1 bij Yin Yang Health, de trainingspraktijk van David Otten en Roberto.",
      linkLabel: "Over de groepslessen",
      personalLabel: "Over 1-op-1 training",
    },
  },
  /**
   * Contact (11-11-2026): geen formulier meer. Algemene vragen per e-mail;
   * wie wil sporten, gaat naar de groepslessen of naar de 1-op-1 training.
   */
  contact: {
    meta: {
      title: "Contact | REZA Health & Performance",
      description:
        "Een vraag over een blog, een onderzoek of een samenwerking? Mail REZA Health & Performance.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Stel uw vraag per e-mail",
      lead: "Een vraag over een blog of een onderzoek in de bibliotheek, of een idee voor een samenwerking? Stuur een e-mail. U krijgt een persoonlijk antwoord.",
      note: "Wilt u sporten onder begeleiding? Hieronder ziet u de twee mogelijkheden: in een groep of 1-op-1.",
    },
    /** Getoond aan bezoekers die van de uitslag van het Performance Profile komen (?bron=performance-profile). */
    profileNotice:
      "Dank u voor het invullen van uw Performance Profile. Wilt u met uw uitslag aan de slag onder begeleiding? Kies hieronder: samen sporten in een groep, of 1-op-1 training bij Yin Yang Health.",
    /** Openbaar contactadres (staat ook in de disclaimer). */
    emailLabel: "E-mail",
    email: "info@rezahealthandperformance.nl",
    routes: {
      title: "Sporten onder begeleiding",
      groups: {
        title: "In een groep, buiten",
        description: "De groepslessen van Roberto bij Open Air Baarn en Open Air Amersfoort.",
        linkLabel: "Bekijk de groepslessen",
      },
      personal: {
        title: "1-op-1",
        description: "Persoonlijke krachttraining bij Yin Yang Health, buiten in de regio Amersfoort en Baarn.",
        linkLabel: "Bekijk de 1-op-1 training",
      },
    },
  },
  overReza: {
    meta: {
      title: "Over REZA: Roberto Djaló, jurist en ondernemer in de sport | REZA",
      description:
        "Wie achter REZA Health & Performance zit, waarom de kennis openbaar is en waar u terechtkunt om zelf te trainen.",
    },
    eyebrow: "Over REZA",
    /** Kantlijn bij het verhaal: alleen feiten die vaststaan. */
    margin: [
      { label: "Oprichter", value: "Roberto Djaló" },
      { label: "Achtergrond", value: "Jurist en ondernemer in de sport" },
      { label: "Rechtsvorm", value: "Eenmanszaak" },
      { label: "Vestiging", value: "Amersfoort" },
    ],
    title: "Waarom REZA bestaat",
    heroIntro:
      "Meningen over training, voeding en herstel zijn er genoeg. Schaars is uitleg die laat zien waar een advies op rust en waar het bewijs ophoudt. REZA Health & Performance maakt die uitleg openbaar, in een onderzoeksbibliotheek en in blogs die iedereen kan lezen.",
    achtergrond: {
      title: "Van juridisch werk naar de sport",
      body: [
        "Roberto begon zijn loopbaan als jurist. In dat vak leert u iets af: het idee dat een sterke overtuiging voldoende is. Een standpunt zonder onderbouwing houdt geen stand, en wie een zwak argument laat passeren omdat het goed klinkt, komt daar altijd op terug.",
        "Die manier van denken is meegegaan naar het werk dat hem meer trok. Al jaren is hij ondernemer in de sport, met dagelijks mensen op de vloer. Hij heeft van dichtbij gezien wat werkt en wat er gebeurt met programma's die op papier prima zijn maar niet aansluiten bij iemands leven.",
        "REZA is ontstaan op het punt waar die twee samenkomen: sportwetenschap die zegt wat waarschijnlijk werkt, en praktijkervaring die zegt wat iemand werkelijk gaat doen.",
      ],
    },
    nu: {
      title: "Waar REZA nu aan werkt",
      body: [
        "De kennis staat voorop. De onderzoeksbibliotheek wordt elke week aangevuld en elke maand verschijnt er een nieuwe blog. Iedereen kan het lezen, zonder account en zonder verkooppraatje. Waar het bewijs dun is, staat dat erbij.",
        "Wie persoonlijk wil trainen, kan terecht bij Yin Yang Health, de trainingspraktijk van David Otten en Roberto, voor 1-op-1 training in de buitenlucht. Daarnaast staat Roberto elke week op de vloer, in de groepslessen van Open Air Baarn en Open Air Amersfoort.",
        "De jurist is niet verdwenen. Met REZA Legal helpt Roberto ondernemers met de juridische kant van AI en privacy, en REZA AI Solutions bouwt voor ondernemers automatisering die werk uit handen neemt. Daar geldt dezelfde regel als hier: eerst de bron, dan het advies.",
      ],
    },
    /** 18-12-2026: alle plekken waar u Roberto vindt. Dient ook als bestemming van de link in de Instagram- en LinkedIn-bio. */
    waar: {
      title: "Waar u Roberto vindt",
      lead: "Vijf plekken, elk met een eigen doel. Kies wat bij uw vraag past.",
      items: [
        { key: "kennis", title: "Onderzoek en blogs", body: "Wat onderzoek zegt over training, voeding en herstel, met de bron erbij. Hier, op REZA Health & Performance.", linkLabel: "Naar de onderzoeksbibliotheek" },
        { key: "personal", title: "1-op-1 training", body: "Persoonlijk trainen bij Yin Yang Health, buiten in Amersfoort en Baarn, met een gratis proeftraject om te beginnen.", linkLabel: "Bekijk de 1-op-1 training" },
        { key: "groep", title: "Groepslessen", body: "Samen trainen bij Open Air Baarn en Open Air Amersfoort, waar Roberto elke week lesgeeft.", linkLabel: "Bekijk de groepslessen" },
        { key: "legal", title: "Recht en AI", body: "REZA Legal: de juridische kant van AI en privacy voor ondernemers, zoals regels voor AI-gebruik door medewerkers.", linkLabel: "Naar REZA Legal" },
        { key: "solutions", title: "Automatisering", body: "REZA AI Solutions: automatisering die terugkerend werk van ondernemers overneemt, met de mens die beslist.", linkLabel: "Naar REZA AI Solutions" },
      ],
    },
    naam: {
      title: "De naam",
      body: "REZA is een familienaam. Hij verwijst naar de mensen voor wie dit werk in de eerste plaats bestaat. Daarom gaat gezondheid hier verder dan een cijfer op een weegschaal. Sterk blijven betekent kunnen blijven doen wat u belangrijk vindt, voor de mensen die op u rekenen.",
    },
    values: {
      title: "Vijf waarden, iedere dag",
      items: [
        { title: "Krachtig", description: "Fysiek en mentaal sterker worden, op uw tempo." },
        { title: "Prestatiegericht", description: "Resultaat dat u voelt bij het tillen en op de trap." },
        { title: "Familie", description: "Gezondheid die ook aan de mensen om u heen ten goede komt." },
        { title: "Gezondheid", description: "Gezond blijven op de lange termijn, geen snelle oplossing." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
    },
    slot: {
      body: "De beste manier om REZA te leren kennen, is lezen wat we schrijven. Begin bij de blogs, of zoek in de bibliotheek een onderwerp dat u bezighoudt.",
      ctaPrimary: "Lees de blogs",
      ctaSecondary: "Bekijk de onderzoeksbibliotheek",
    },
  },
  /**
   * Groepslessen (11-11-2026): Roberto's passie voor sport, de twee
   * Open Air-locaties en de verwijzing naar de eigen 1-op-1 training
   * (26-11-2026, REZA Fit vervalt). Voordelen zonder verzonnen effectclaims: de ene
   * onderzoeksuitspraak is de eerder gereviewde formulering met bron
   * (Momma e.a. 2022); de rest is praktijkervaring en staat er ook zo.
   * Lestijden, prijzen en aanmelden staan bewust niet hier maar op de
   * websites van de locaties zelf.
   */
  /**
   * 1-op-1 training (18-12-2026, go-to-market, besluit Roberto): de 1-op-1 training
   * loopt via Yin Yang Health, de vof van David Otten en Roberto Djaló. Deze pagina is
   * de brug: wat Yin Yang Health te vertellen heeft, met elk begrip gelinkt naar de
   * vindplaats op yinyanghealth.nl (src/data/yin-yang-health.ts). Namen en regio mogen
   * genoemd worden (Roberto, 18-12-2026). Geen bedragen op deze site.
   */
  personalTraining: {
    meta: {
      title: "1-op-1 training bij Yin Yang Health in Amersfoort en Baarn | REZA",
      description:
        "Persoonlijke krachttraining, 1-op-1 en in de buitenlucht, bij Yin Yang Health van David Otten en Roberto Djaló. Met de documenten en de oefenbibliotheek: elke oefening met uitleg en oefenkaart.",
    },
    eyebrow: "1-op-1 training",
    title: "1-op-1 training bij Yin Yang Health",
    lead: "Wilt u persoonlijk trainen? Dat doet u bij Yin Yang Health: de trainingspraktijk van David Otten en Roberto Djaló, 1-op-1 en in de buitenlucht, in de regio Amersfoort en Baarn. Alles wat zij doen, staat openbaar, van het ledenboek tot elke oefenkaart.",
    facts: {
      formLabel: "Vorm",
      formValue: "1-op-1, buiten",
      focusLabel: "Regio",
      focusValue: "Amersfoort en Baarn",
      basisLabel: "Trainers",
      basisValue: "David en Roberto",
    },
    whyTitle: "Waarom krachttraining",
    why: "De Gezondheidsraad adviseert volwassenen om minstens twee keer per week spier- en botversterkende activiteiten te doen. Yin Yang Health maakt daar een persoonlijk plan van, met iemand naast u die elke herhaling ziet en het gewicht afstemt op uw dag.",
    principlesTitle: "Hoe Yin Yang Health werkt",
    principles: [
      {
        title: "Eerst meten",
        body: "U begint met een nulmeting. Daaruit volgt een van de zestien trainingsprofielen, van A1 tot D4: voor wie het is, waar de focus ligt en wat er nodig is voor de volgende stap. Met hertests ziet u of u vooruitgaat.",
      },
      {
        title: "Een programma per profiel",
        body: "Bij elk profiel horen twee trainingen uit de zestien trainingsprogramma's, stap voor stap uitgewerkt. De basis is krachttraining: squat, deadlift, bankdrukken en roeien. Wie begint, start eenvoudiger, met opstaan van een bank of een push-up tegen de muur.",
      },
      {
        title: "Voeding en herstel erbij",
        body: "Naast de training zijn er drie voedingsroutes, Optimized, Guided en Complete, waaruit u samen kiest. Ook uw herstel wordt gevolgd: heeft u meer rust nodig, dan wordt de training aangepast.",
      },
    ],
    documentsTitle: "De documenten",
    documentsLead: "Lees vooraf hoe Yin Yang Health werkt. Alle zeven documenten zijn openbaar en als pdf te openen.",
    documentsMeta: "{paginas} pagina's · versie {versie}",
    documentsLink: "Open de pdf",
    libraryTitle: "Oefenbibliotheek",
    libraryLead: "De 31 oefeningen uit de zestien trainingsprogramma's, per bewegingspatroon. Elke naam leidt naar de uitleg op yinyanghealth.nl: welke spieren het werk doen, waarom de oefening werkt en hoe u haar uitvoert. De oefenkaart is dezelfde uitleg als pdf.",
    libraryCard: "Oefenkaart (pdf)",
    libraryAll: "Bekijk de oefenbibliotheek op yinyanghealth.nl",
    forWhomTitle: "Voor wie",
    forWhom: [
      "U heeft van uw arts of fysiotherapeut gehoord dat u sterker moet worden, en wilt dat goed en veilig doen.",
      "U wilt blijven kunnen wat u belangrijk vindt: tillen, traplopen, met de kleinkinderen op de grond spelen.",
      "U heeft een tijd stilgezeten en wilt weer beginnen, met iemand die het tempo bewaakt.",
    ],
    sourcesLabel: "Uit de onderzoeksbibliotheek",
    sources: [
      { label: "Momma e.a. 2022: spierversterkende activiteit en risico op ernstige aandoeningen", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      { label: "Lee 2020: knijpkracht en ziektespecifieke sterfte bij ouderen", slug: "knijpkracht-en-sterfte-bij-ouderen" },
    ],
    boundaryTitle: "Grenzen van de training",
    boundary:
      "De training valt binnen sport en algemene gezondheid. Er worden geen diagnoses gesteld en geen medische aandoeningen behandeld, en de training vervangt geen fysiotherapie. Bent u onder behandeling, overleg dan eerst met uw arts of fysiotherapeut.",
    transparency:
      "Yin Yang Health is een zelfstandige onderneming, een vof van David Otten en Roberto Djaló, met een eigen aanbod, eigen tarieven en eigen voorwaarden. Aanmelden gaat via yinyanghealth.nl.",
    closing: "Benieuwd of 1-op-1 training bij u past? Op de site van Yin Yang Health vindt u de tarieven en het gratis proeftraject. Liever eerst een vraag stellen? Mail David en Roberto.",
    cta: "Naar Yin Yang Health",
    ctaSecondary: "Bekijk de oefenbibliotheek",
    microcopy: "U gaat naar yinyanghealth.nl, de site van Yin Yang Health.",
  },
  groepslessen: {
    meta: {
      title: "Groepslessen buiten in Baarn en Amersfoort | REZA",
      description:
        "Sporten onder begeleiding, in een groep en in de buitenlucht: de groepslessen van Roberto Djaló bij Open Air Baarn en Open Air Amersfoort. Liever 1-op-1? Dat kan bij Yin Yang Health.",
    },
    eyebrow: "Groepslessen",
    title: "Samen sporten, buiten en onder begeleiding",
    lead: "Sport is voor Roberto meer dan werk. Die liefde deelt hij het liefst buiten, in een groep waarin iedereen welkom is. Dat doet hij bij Open Air Baarn en Open Air Amersfoort. Wilt u gewoon eens met hem meetrainen? Dan is een groepsles de plek om te beginnen.",
    formValue: "In een groep, buiten",
    locationsValue: "Baarn en Amersfoort",
    locations: {
      title: "Waar u kunt meedoen",
      note: "Lestijden, tarieven en aanmelden vindt u op de website van de locatie.",
      baarn: { place: "Baarn", linkLabel: "Vraag een proefles aan in Baarn" },
      amersfoort: { place: "Amersfoort", linkLabel: "Vraag een proefles aan in Amersfoort" },
    },
    lessons: {
      eyebrow: "De lessen",
      title: "Vijf lessen in Baarn, elk met een eigen opbouw",
      lead: "Bij Open Air Baarn kiest u de les die past bij uw doel. Elke les volgt een vast schema van een aantal weken, zodat u ziet dat u vooruitgaat. Hieronder leest u in het kort wat elke les inhoudt; op de pagina van de les zelf staat meer.",
      forLabel: "Voor wie",
      linkLabel: "Meer over {name} bij Open Air Baarn",
      items: {
        functionalStrength: {
          name: "Functional Strength",
          tag: "Kracht in een hoog tempo",
          forWhom: "Voor wie in korte tijd het hele lichaam sterker wil maken.",
          body: "Een full-body training van 45 minuten in vier tot vijf supersets: twee oefeningen direct na elkaar, daarna een korte rust. De oefeningen zijn bewust niet ingewikkeld, zodat het tempo hoog blijft.",
          facts: ["45 minuten", "Supersets", "Elke vier weken een nieuw schema"],
        },
        krachttraining: {
          name: "Krachttraining",
          tag: "Gericht sterker worden",
          forWhom: "Voor beginners en gevorderden die gericht sterker willen worden.",
          body: "U traint met dumbbells, barbells en halters bij de sportcontainer, in blokken van acht weken. Eerst veel herhalingen met een licht gewicht om de techniek te leren, daarna zwaarder. Aan het eind kijkt u hoe zwaar u een oefening goed uitvoert. Techniek gaat altijd voor gewicht.",
          facts: ["Blokken van acht weken", "Drie fasen", "Techniek voor gewicht"],
        },
        hiit: {
          name: "HIIT",
          tag: "Conditie en kracht in intervallen",
          forWhom: "Voor wie conditie en kracht wil opbouwen, op welk niveau ook.",
          body: "High Intensity Interval Training: korte, intensieve blokken, afgewisseld met lichtere oefeningen of rust. U tilt, duwt, klimt, springt en rent, onder meer met een TRX, banden en gewichten, in bewegingen die u ook in het dagelijks leven maakt.",
          facts: ["Schema van zes weken", "Instromen kan altijd", "Elke training anders"],
        },
        urban: {
          name: "Urban Challenges",
          tag: "Een uitdaging op uw eigen niveau",
          forWhom: "Voor wie van een doel en een uitdaging houdt, zonder zich met anderen te hoeven meten.",
          body: "Een mix van kracht, conditie, intervaltraining en functionele training in vier verschillende challenges. U zet eerst een uitgangsscore neer en werkt die in de weken daarna omhoog. Iedereen traint naast elkaar, ieder met een eigen doel.",
          facts: ["Programma van zeven weken", "Vier challenges", "Eigen doel en niveau"],
        },
        bootcamp: {
          name: "Bootcamp (women only)",
          tag: "Alleen voor vrouwen",
          forWhom: "Voor vrouwen die in een groep fit en sterk willen worden, op elk niveau.",
          body: "Een full-body training met uw eigen lichaamsgewicht en wat de omgeving biedt, vaak in tweetallen. Elke week een nieuwe training, met extra aandacht voor benen, billen en buik.",
          facts: ["Alleen voor vrouwen", "Elke week een nieuwe training", "Alle niveaus"],
        },
      },
      infoTitle: "Wie is Open Air?",
      infoBody: "Open Air Fitness begon in 2015 als familiebedrijf in Joure en groeide uit tot een franchise: training zoals u die kent uit de sportschool, maar dan in de buitenlucht. Roberto geeft er les in Baarn en Amersfoort.",
      infoLink: "Lees meer over Open Air",
    },
    community: {
      eyebrow: "De groep",
      title: "Wilt u ergens bij horen?",
      body: [
        "Wat mensen het meest onderschatten aan een groepsles, is de groep. U wordt verwacht. Bent u er een keer niet, dan valt dat op. Na een paar weken kent u de namen, en de namen kennen u.",
        "Dat maakt het verschil op de avonden dat u eigenlijk geen zin heeft. Motivatie schommelt. Een afspraak met mensen die u kent, blijft staan.",
      ],
    },
    benefits: {
      title: "Waarom een groepsles buiten werkt",
      items: [
        {
          title: "Buiten sporten",
          body: "Buiten is er ruimte, daglicht en frisse lucht, en voelt een training minder als een verplichting binnen vier muren. Voor veel mensen is dat precies wat de drempel verlaagt om te beginnen, en om te blijven komen.",
        },
        {
          title: "De training zelf",
          body: "Uit bevolkingsonderzoek komt een samenhang tussen spierversterkende activiteit en een lager risico op ernstige aandoeningen. Dat is observationeel onderzoek, dus voorzichtigheid met oorzaak en gevolg is op zijn plaats, maar de richting is stabiel genoeg om regelmatig trainen serieus te nemen.",
        },
        {
          title: "Begeleiding",
          body: "Een trainer die meekijkt, ziet wat u zelf niet ziet: een knie die naar binnen valt, een gewicht dat te zwaar is of juist te licht. De trainer past de oefening aan op wat u op dat moment aankunt en stuurt direct bij, niet achteraf.",
        },
      ],
      sourcesLabel: "Bron",
      sources: [
        { label: "Momma e.a. 2022: spierversterkende activiteit en risico op ernstige aandoeningen", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      ],
    },
    personal: {
      eyebrow: "1-op-1 training",
      title: "Liever 1-op-1?",
      body: "Wilt u persoonlijke aandacht voor elke herhaling? Dan traint u 1-op-1 bij Yin Yang Health, de trainingspraktijk van David Otten en Roberto: gericht op sterker worden, in de buitenlucht, met iemand naast u die de dosis bewaakt.",
      linkLabel: "Bekijk de 1-op-1 training",
    },
    transparency:
      "Open Air Baarn en Open Air Amersfoort zijn zelfstandige ondernemingen met een eigen aanbod, eigen tarieven en eigen voorwaarden. Aanmelden gaat via hun eigen website.",
    closing: "Nog niet zover? Lees eerst wat het onderzoek zegt.",
    ctaPrimary: "Lees de blogs",
    ctaSecondary: "Bekijk de onderzoeksbibliotheek",
  },
  onderzoeken: {
    /**
     * Eigen meta-titel/-beschrijving (Prompt 2, Opdracht 6), losgekoppeld
     * van de zichtbare paginatekst — voorheen hergebruikte generateMetadata
     * simpelweg de navigatielabel/lead als SEO-titel/-omschrijving.
     * Toegevoegd 6 september 2026.
     */
    meta: {
      title: "Onderzoek achter training, voeding en herstel | REZA Health & Performance",
      /** `{count}` komt uit de data; stond hier hardgecodeerd als 167 terwijl er 169 publicaties zijn. */
      description:
        "{count} geselecteerde publicaties, vertaald naar wat u ermee kunt in de praktijk. Geen wetenschappelijk artikel, wel een heldere onderbouwing.",
    },
    eyebrow: "Onderzoeksbibliotheek",
    title: "Waar onze keuzes op gebaseerd zijn",
    heroIntro: [
      "‘Onderbouwd’ is snel gezegd. Wat zelden gebeurt, is dat iemand laat zien wélke bronnen dat dan zijn en wat er precies in staat. Deze bibliotheek doet dat wel. Per onderzoek vindt u de conclusie, hoe zwaar het bewijs weegt, wat REZA ermee doet en een link naar de originele publicatie.",
      "Ook studies die iets anders laten zien dan verwacht staan erin. Een bibliotheek waarin alles het eigen verhaal bevestigt, is geen bibliotheek maar een verkooppraatje.",
    ],
    /** Over de structuur van deze pagina, niet over elk individueel record — de datum per studie staat al in de bibliografische gegevens zelf. */
    lastUpdated: "Structuur laatst bijgewerkt: 25 augustus 2026",
    /**
     * "Twee ingangen" (Prompt 2, Opdracht 4): expliciete uitleg dat de
     * bibliotheek op twee manieren te gebruiken is. Toegevoegd op
     * 6 september 2026 als aparte, korte sectie — de bestaande
     * ResearchCard/detailpagina bood dit onderscheid al functioneel
     * (samenvatting op de kaart, volledige methodologie op de
     * detailpagina), maar noemde het nergens expliciet voor de lezer.
     */
    twoEntries: {
      title: "Twee manieren om deze bibliotheek te gebruiken",
      practical: {
        label: "“Ik wil vooral weten wat ik moet doen.”",
        description:
          "Praktijkgerichte samenvattingen: de conclusie, wat het voor uw training of voeding betekent, weinig methodologie.",
      },
      deep: {
        label: "“Ik wil de onderliggende studies bekijken.”",
        description:
          "Voor wie de methodologie, beperkingen, bewijskrachtrating en directe bronlink wil zien, via de detailpagina van elk onderzoek.",
      },
    },
    method: {
      title: "Hoe wij onderzoek beoordelen",
      body: [
        "Een onderzoek is niet goed omdat het groot is en niet fout omdat het klein is. Wat telt is of de opzet de vraag kan beantwoorden.",
        "We kijken naar het studieontwerp, want een gerandomiseerde studie zegt iets anders dan een observatie. Naar de controlegroep, omdat vooruitgang zonder vergelijking niets bewijst. Naar de omvang en spreiding van het effect, omdat een statistisch significant verschil in de praktijk verwaarloosbaar kan zijn. En naar de deelnemers, omdat een bevinding bij getrainde twintigers niet automatisch geldt voor iemand van vijftig die net begint.",
        "Systematische reviews en meta-analyses van gerandomiseerde studies wegen daarom zwaarder dan losse studies. Position stands van wetenschappelijke verenigingen wegen zwaar omdat ze door meerdere onderzoekers zijn beoordeeld. Dieronderzoek nemen we niet op wanneer de vertaling naar mensen onduidelijk is. Onderzoek dat is gefinancierd door een partij met belang bij de uitkomst nemen we alleen op met vermelding daarvan.",
        "Wat we niet doen is uitsluitend bronnen selecteren die ons uitkomen. Als de literatuur op een punt verdeeld is, staat dat er.",
      ],
    },
    ratingTitle: "REZA's praktische inschatting van de bewijskracht",
    ratings: [
{ grade: "A", label: "Hoog vertrouwen", description: "Meerdere consistente meta-analyses of een position stand. Voldoende basis voor een stellige aanbeveling." },
      { grade: "B", label: "Redelijk vertrouwen", description: "Een goede systematische review met kanttekeningen, of consistente aanwijzingen met beperkte omvang." },
      { grade: "C", label: "Voorzichtig interpreteren", description: "Beperkt, wisselend of moeilijk vertaalbaar bewijs. Bruikbaar als richting, niet als regel." },
      { grade: "D", label: "Niet bruikbaar als basis", description: "Onvoldoende kwaliteit of onvoldoende toepasbaar op onze doelgroep. Opgenomen ter illustratie of ter weerlegging." },

    ],
    library: {
      title: "De bibliotheek",
      /**
       * `{count}` wordt bij het renderen vervangen door het werkelijke
       * aantal publicaties uit src/data/studies.ts. Er stond "honderdzestig"
       * voluit; na het verwijderen van de dubbele DOI's (TASK-HEALTH-007)
       * klopte dat getal niet meer. Een token voorkomt dat de tekst opnieuwk
       * uit de pas gaat lopen met de data.
       */
      lead: "De bibliotheek is ingedeeld naar de vijf pijlers en bevat {count} geselecteerde publicaties. Deze verzameling groeit: nieuw onderzoek wordt toegevoegd wanneer het de bestaande kennis daadwerkelijk aanvult of tegenspreekt.",
      /** Kolomkoppen van de bibliografische index (Concept 1-pivot, 14-08-2026). */
      columnId: "Jaar",
      columnTitle: "Onderzoek en conclusie",
      columnJournal: "Bron en bewijskracht",
      lastUpdatedLabel: "Laatst bijgewerkt",
      /** Bibliotheekfolio bovenaan de pagina; alle waarden komen uit de data. */
      folioTitle: "Stand van de bibliotheek",
      folioStatus: "Live uit de data",
      newLabel: "Nieuw",
      newValue: "{count} toegevoegd of herzien op {date}",
      newLink: "Bekijk wat er nieuw is",
      pillarsLabel: "Per pijler",
      distributionLabel: "Verdeling naar bewijskracht",
    },
    /** Controls for the research library filter/sort UI. */
    controls: {
      searchLabel: "Zoeken in de bibliotheek",
      searchPlaceholder: "Zoek op onderwerp, auteur, tijdschrift of jaartal",
      searchClear: "Wis zoekopdracht",
      pillarLabel: "Pijler",
      ratingLabel: "Niveau",
      ratingAll: "Alle niveaus",
      sortLabel: "Sortering",
      sortNewest: "Nieuwste eerst",
      sortOldest: "Oudste eerst",
      sortEvidence: "Sterkste bewijskracht",
      sortAlpha: "Alfabetisch",
      showMore: "Toon meer",
      reset: "Reset filters",
      showingCount: "{shown} van {total} getoond",
      emptyTitle: "Geen resultaten gevonden",
      emptyBody: "Deze combinatie van zoekopdracht en filters heeft geen resultaten.",
      activeFiltersLabel: "Actieve filters",
      clearAll: "Alles wissen",
      clearFilter: "Verwijder filter",
      readableOnly: "Alleen met leesbare samenvatting",
      readableChip: "Leesbare samenvatting",
      newOnly: "Nieuw deze ronde ({count})",
      newChip: "Nieuw deze ronde",
      newBadge: "Nieuw",
      queryLabel: "Zoekopdracht",
      shortcutHint: "Druk op / om te zoeken",
      loading: "De bibliotheek wordt geladen…",
      moreFilters: "Bewijskracht en sortering",
    },
    /** Sleutels moeten overeenkomen met `Pillar` in src/data/studies.ts. */
    pillarLabels: {
      training: "Training & beweging",
      voeding: "Voeding",
      mentaal: "Gedrag en gewoontes",
      prestatie: "Prestatie",
      herstel: "Herstel",
    },
    filterAllLabel: "Alles",
    countSuffixSingular: "onderzoek",
    countSuffixPlural: "onderzoeken",
    studyLabels: {
      practice: "Wat dit betekent voor de praktijk:",
      limitation: "Beperking:",
      conflict: "Belangenverstrengeling:",
      readMore: "Lees het volledige onderzoek →",
      viewDetail: "Bekijk het onderzoek",
    },
    /** Labels voor de individuele studie-detailpagina (`/onderzoeken/[slug]`). */
    detail: {
      back: "Terug naar de onderzoeksbibliotheek",
      newThisRound: "Nieuw deze ronde",
      pillarLabel: "Pijler",
      ratingLabel: "Bewijskracht",
      yearLabel: "Jaar",
      journalLabel: "Tijdschrift",
      authorsLabel: "Auteurs",
      /** Vervolgstap onder een studie (11-11-2026): verder lezen, of zelf gaan sporten. */
      contextualCta: "Lees de blogs",
      contextualSecondary: "Zelf aan de slag? Bekijk de groepslessen",
      /** Boven de links naar de blogs die deze studie als bron gebruiken (13-12-2026). */
      discussedIn: "Besproken in",
      methodology: "Methodologie",
      essence: "Kernconclusie",
      /*
       * Gelaagde onderzoekspagina (11-09-2026): laag 1 is de conclusie in
       * gewone taal, laag 2 de context, laag 3 (ingeklapt) de methode en
       * de bron. Labels bewust in mensentaal, niet in onderzoeksjargon.
       */
      plainMeaning: "Wat dit betekent",
      forWhom: "Voor wie geldt dit",
      scale: "Omvang van het onderzoek",
      watchOut: "Waar u op moet letten",
      deepDive: "Methode en bronvermelding bekijken",
      originalTitle: "Onderwerp",
      findings: "Bevindingen",
      limitations: "Beperkingen",
      conflict: "Belangenverstrengeling",
      practice: "Praktische conclusie voor REZA",
      source: "Originele bron",
      doiLabel: "DOI",
      pmidLabel: "PMID",
      externalLink: "Bekijk op PubMed",
      /** Gebruikt i.p.v. `externalLink` wanneer de studie geen PMID/PubMed-link heeft (alleen DOI). */
      externalLinkSource: "Bekijk de publicatie",
      /** Alleen aanwezig bij de 100 studies uit de 13-08-2026-uitbreiding. */
      population: "Populatie",
      intervention: "Interventie",
      outcomes: "Uitkomstmaten",
      /** Broodkruimels + vorige/volgende-navigatie (Fase 3.3/3.4, technische inventarisatie 20-08-2026 — vervangt de daar geschrapte Table of Contents). */
      breadcrumbHome: "Home",
      previousStudy: "Vorig onderzoek",
      nextStudy: "Volgende onderzoek",
      ratingExplainerToggle: "Wat betekent deze rating?",
    },
    medicalDisclaimer:
      "Deze informatie is algemene educatie over wetenschappelijk onderzoek. Ze is geen persoonlijk medisch advies en vervangt geen diagnose of behandeling door een arts of andere zorgprofessional. Heeft u klachten, een aandoening of gebruikt u medicatie, overleg dan eerst met uw huisarts of behandelaar voordat u uw training of voeding aanpast.",
    closing:
      "Deze bibliotheek is geen bijlage. Ze bepaalt wat REZA schrijft en waar de grenzen liggen van wat we durven beweren. Waar het bewijs sterk is, zijn we stellig. Waar het dun is, houden we ruimte voor het idee dat het anders kan liggen. Elke week komt er onderzoek bij.",
    ctaPrimary: "Lees de blogs",
    ctaSecondary: "Zelf aan de slag? Bekijk de groepslessen",
  },
  /*
   * Blogstructuur — nieuwe contentpijler naast de evidence library.
   * Bewust zonder verzonnen voorbeeldartikelen live (zelfde principe als
   * de evidence library: geen verzonnen onderzoeken, hier geen verzonnen
   * publicaties). Zie src/data/blog.ts voor het datamodel.
   */
  blog: {
    meta: {
      title: "Blogs over training, voeding en herstel",
      description:
        "Elke maand een blog van REZA Health & Performance over krachttraining, voeding, herstel en gewoontes, gekoppeld aan de studies in de onderzoeksbibliotheek.",
    },
    hero: {
      eyebrow: "Blog",
      title: "Blogs over training, voeding en herstel",
      lead: "Elke maand één vraag uit de praktijk, uitgelegd in gewone taal en met de studies uit de bibliotheek erbij.",
    },
    searchLabel: "Zoek in de blogs",
    categoryLabel: "Categorie",
    authorLabel: "Auteur",
    publishedLabel: "Gepubliceerd",
    readLabel: "Lees de blog",
    /** `{date}` is de publicatiedatum van de nieuwste gepubliceerde blog, uit de data (13-12-2026). */
    latestPost: "Nieuwste blog: {date}",
    emptyState: {
      title: "Nog geen blogs gepubliceerd",
      body: "Er zijn nog geen blogs in deze selectie gepubliceerd.",
    },
    searchPlaceholder: "Zoek op onderwerp…",
    filterAllLabel: "Alle categorieën",
    countLabel: "van",
    countSuffixSingular: "blog",
    countSuffixPlural: "blogs",
    noResults: "Geen blogs gevonden voor deze zoekopdracht.",
    backToBlog: "Terug naar de blogs",
    sourcesTitle: "Bronnen in de onderzoeksbibliotheek",
    extraSourcesTitle: "Aanvullende bronnen",
    limitationsTitle: "Beperkingen",
    generalDisclaimer:
      "Deze blog is algemene educatie en vervangt geen persoonlijke diagnose of behandeling. Overleg bij klachten, een aandoening of medicatiegebruik eerst met uw huisarts of behandelaar.",
    relatedTitle: "Gerelateerde blogs",
    updatedLabel: "Laatst bijgewerkt:",
  },
  notFound: {
    title: "Deze pagina bestaat niet",
    lead: "De pagina die u zoekt is niet gevonden of is verplaatst.",
    backHome: "Terug naar home",
  },
  /**
   * Privacyverklaring (aangemaakt 29-08-2026: de route /[locale]/privacy was
   * een lege map — de status beweerde 'Gereed' maar er was geen pagina).
   * Tekst beschrijft de échte, bewaakte werkelijkheid: geen tracking, geen
   * opslag zonder levering, fail-closed contactformulier (zie
   * src/lib/mailer.ts). Verwerkingsverantwoordelijke leest uit
   * src/data/company.ts (KvK 42121379, Stadsring 201,
   * 3817 BA Amersfoort — adres gewijzigd en bevestigd door Roberto op 02-09-2026).
   */
  privacy: {
    eyebrow: "Juridisch / Privacy",
    title: "Privacyverklaring",
    lead: "In deze verklaring leest u welke persoonsgegevens REZA Health & Performance via deze website verwerkt, waarom, met wie ze worden gedeeld en welke rechten u heeft. Wij verkopen geen gegevens en maken geen advertentieprofielen.",
    sectionsTitle: "Wat wij verwerken en waarom",
    verantwoordelijkeTitle: "Verwerkingsverantwoordelijke",
    verantwoordelijkePrefix: "Verwerkingsverantwoordelijke in de zin van de AVG is",
    verantwoordelijkeKvkPrefix: "ingeschreven bij de Kamer van Koophandel onder nummer",
    formTitle: "Het contactformulier",
    formBody: "Wat u via het contactformulier invult wordt per e-mail naar REZA Health & Performance verstuurd. Alleen uw contactgegevens, interesse en de herkomst van uw aanvraag komen in onze afgeschermde Lead Desk voor opvolging; uw berichttekst niet. Wij gebruiken de gegevens alleen om uw vraag te beantwoorden en een kennismaking voor te bereiden. Grondslag: maatregelen op uw verzoek voorafgaand aan een overeenkomst (artikel 6, lid 1, onder b, AVG). Deel in het formulier bij voorkeur geen medische details; die bespreken we liever persoonlijk. Berichten die niet tot begeleiding leiden, bewaren we niet langer dan nodig voor de afhandeling.",
    noTrackingTitle: "Websitestatistieken (alleen met uw toestemming)",
    noTrackingBody: "Alleen als u daarvoor toestemming geeft, gebruikt deze website Google Analytics 4 om te meten hoe bezoekers de site gebruiken. Advertentiefuncties en Google-signalen staan uit; er worden geen advertentieprofielen gemaakt. Zonder toestemming wordt het script niet geladen en worden er geen statistiekcookies geplaatst. Grondslag: toestemming (artikel 6, lid 1, onder a, AVG). U kunt uw keuze op elk moment wijzigen of intrekken via \"Cookie-instellingen\" onderaan elke pagina.",
    hostingTitle: "Hosting en serverlogs",
    hostingBody: "De website wordt gehost door Vercel. Daarbij kunnen technische toegangsgegevens (zoals IP-adres, browsertype en bezochte pagina) in serverlogs terechtkomen om de website veilig te laten werken (gerechtvaardigd belang, artikel 6, lid 1, onder f, AVG). Voor de werking van de website en de e-mail schakelen wij verwerkers in (Vercel, de aanbieder van onze zakelijke e-mail en, alleen na uw toestemming, Google). Waar een verwerker gegevens buiten de Europese Economische Ruimte verwerkt, gebeurt dat op basis van een passende doorgiftegrondslag, zoals een adequaatheidsbesluit of standaardcontractbepalingen.",
    rechtenTitle: "Uw rechten",
    rechtenBody: "U heeft recht op inzage, rectificatie en verwijdering van uw gegevens, op beperking van de verwerking, op overdraagbaarheid en op bezwaar. Toestemming kunt u altijd intrekken. Neem daarvoor contact op via de contactpagina; wij reageren binnen een maand. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.",
    updatedLabel: "Laatst bijgewerkt: 23 september 2026",
  },
  /** error.tsx / global-error.tsx (Fase 5, technische inventarisatie 20-08-2026: ontbrak — bezoeker zag Next.js' kale foutscherm bij een runtime-fout). */
  /** Bron: src/i18n/error-copy.ts (ook gebruikt door de client-foutgrenzen). */
  errorPage: errorCopy.nl,
};

/** Afgeleid van de NL-content, zodat `en.ts` structureel exact hetzelfde vorm moet volgen. */
export type Dictionary = typeof nl;
