/**
 * Nederlandse content, primaire taal. Bron: REZA Website Masterbriefing +
 * Website-briefing (secties 1-13) + Website-update (aanbod/positionering/
 * wetenschap) + Notulen-besluit "familiethema" (11 augustus 2026).
 * Geen verzonnen prijzen, testimonials, keurmerken of onderzoeksclaims.
 */
export const nl = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie, voor uzelf en voor wie op u rekent.",
    /*
     * SEO-scherpere titel/omschrijving specifiek voor de homepage
     * (generateMetadata in page.tsx) — losstaand van `defaultDescription`
     * (de site-brede fallback in layout.tsx) zodat de twee niet impliciet
     * hetzelfde stukje tekst hoeven te zijn. Bouwt uitsluitend voort op al
     * bestaande, goedgekeurde dienstnamen (Personal Training,
     * Voedingsbegeleiding, Mentale coaching, Prestatie & herstel — zie
     * `home.pillars`/`begeleiding.services`), geen nieuwe claims.
     * `homeTitle` vervangt de eerdere `d.home.hero.eyebrow` als paginatitel
     * (die was letterlijk gelijk aan `siteName`, en verdubbelde zich dus
     * met het `%s | REZA Health & Performance`-template uit layout.tsx).
     */
    homeTitle: "Personal Training, Voeding & Mentale Coaching — 1-op-1 Begeleiding",
    homeDescription:
      "Persoonlijke 1-op-1 en 1-op-2 personal training, voedingsbegeleiding, mentale coaching en leefstijladvies in kracht, gezondheid en prestatie. Wetenschappelijk onderbouwd, afgestemd op uw agenda.",
  },
  nav: {
    home: "Home",
    overReza: "Over REZA",
    begeleiding: "Begeleiding & Diensten",
    werkwijze: "Werkwijze",
    strengthLog: "REZA Strength Log",
    onderzoeken: "Onderzoeken",
    contact: "Contact",
    cta: "Plan een kennismaking",
  },
  footer: {
    tagline: "Persoonlijke, wetenschappelijk onderbouwde begeleiding voor kracht, gezondheid en prestatie.",
    rights: "Alle rechten voorbehouden.",
    langSwitchLabel: "Taal",
  },
  home: {
    hero: {
      eyebrow: "REZA Health & Performance",
      title: "Perfectie in begeleiding.",
      titleAccent: "Voor u. Voor uw familie.",
      lead: "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie. Wetenschappelijk onderbouwd, en afgestemd op een leven met werk, gezin en verantwoordelijkheden.",
      ctaPrimary: "Plan een persoonlijke kennismaking",
      ctaSecondary: "Ontdek onze werkwijze",
    },
    forWho: {
      eyebrow: "Voor wie",
      title: "Voor mensen met een vol leven en een duidelijk doel",
      lead: "REZA is er voor volwassenen die willen investeren in kracht, gezondheid, vitaliteit en duurzaam resultaat. Niet naast het leven, maar erin.",
      points: [
        {
          title: "Een drukke carrière",
          description: "Begeleiding die met uw agenda meebeweegt, niet andersom.",
        },
        {
          title: "Een gezin",
          description: "Sterker en gezonder worden zonder uw tijd bij anderen op te offeren.",
        },
        {
          title: "Een duidelijk doel",
          description: "Geen extremen, wel een haalbare en wetenschappelijk onderbouwde weg vooruit.",
        },
      ],
    },
    pillars: {
      eyebrow: "Vier pijlers",
      title: "Eén persoon, vier onderling verbonden pijlers",
      lead: "Training, voeding, mindset en herstel staan bij REZA nooit los van elkaar.",
      items: [
        {
          title: "Personal Training",
          description: "Op maat en resultaatgericht. 1-op-1 of 1-op-2, nooit een groepsles.",
        },
        {
          title: "Voedingsbegeleiding",
          description: "Praktisch, haalbaar en duurzaam, passend bij een echt leven.",
        },
        {
          title: "Mentale coaching",
          description: "Focus, mindset en gedragsverandering die daadwerkelijk beklijft.",
        },
        {
          title: "Prestatie & herstel",
          description: "Optimalisatie van kracht en vitaliteit, met oog voor herstel.",
        },
      ],
    },
    /*
     * Bewust een condensatie van de bestaande zes-stappen-werkwijze
     * (`home.method.steps` hieronder, ook gebruikt op /werkwijze) naar drie
     * stappen voor een compacte, vroege conversie-teaser op de homepage —
     * geen nieuwe stappen, geen nieuwe belofte. Stap 1 ("kosteloos") komt
     * uit de al goedgekeurde Notion-brontekst voor de slotsectie ("Een
     * kennismaking... kost niets"), alleen nog niet eerder naar `nl.ts`
     * overgezet. Stap 3's wekelijkse ritme is dezelfde illustratie als
     * `home.forWho.points[0]` ("Twee goede sessies per week..."), hier
     * hergebruikt, niet als nieuwe harde toezegging.
     */
    onboarding: {
      eyebrow: "Zo start u bij REZA",
      title: "In drie stappen naar uw doel",
      lead: "Geen lang traject voordat u weet waar u aan toe bent. Drie heldere stappen, van eerste gesprek tot wekelijkse begeleiding.",
      steps: [
        {
          title: "Gratis kennismaking",
          description:
            "Een vrijblijvend en kosteloos gesprek. We bespreken waar u nu staat, wat u wilt bereiken en of REZA daarvoor de juiste keuze is. Is dat niet zo, dan zeggen we dat ook.",
        },
        {
          title: "Plan op maat",
          description:
            "Een persoonlijk plan voor training, voeding en herstel — afgestemd op uw doel, uw belastbaarheid en het aantal dagen dat u werkelijk heeft. Geen standaardschema.",
        },
        {
          title: "Wekelijkse begeleiding",
          description:
            "Doorlopende, persoonlijke coaching in het ritme dat bij uw agenda past. Techniek en voortgang worden bijgestuurd op het moment zelf, niet achteraf.",
        },
      ],
      ctaLabel: "Plan uw gratis kennismaking",
      modal: {
        title: "Plan uw gratis kennismaking",
        closeLabel: "Sluiten",
        embedLabel: "Kies direct een moment in de agenda",
      },
    },
    approach: {
      eyebrow: "Persoonlijke aanpak",
      title: "Perfectie in begeleiding staat voorop",
      lead: "Geen massaproductie van trainingsschema's en geen groepslesgevoel. Elke aanpak wordt zorgvuldig afgestemd op de persoon, het doel en de belastbaarheid.",
      items: [
        {
          title: "1-op-1",
          description: "Volledig individuele begeleiding, volledig afgestemd op u.",
        },
        {
          title: "1-op-2",
          description: "Samen trainen met behoud van persoonlijke aandacht en professionele begeleiding.",
        },
      ],
      note: "REZA biedt geen small-group training en geen groepslessen. Dat onderscheid is bewust.",
    },
    science: {
      eyebrow: "Wetenschap zichtbaar",
      title: "Wetenschap, vertaald naar uw praktijk",
      lead: "REZA werkt evidence-first: training en voeding worden gebaseerd op actuele, kritisch beoordeelde wetenschappelijke inzichten en pas dan vertaald naar een persoonlijk plan.",
      steps: [
        { label: "Wetenschap", description: "Actuele, kritisch beoordeelde literatuur." },
        { label: "Persoonlijke toepassing", description: "Vertaald naar uw situatie en doel." },
        { label: "Praktische uitvoering", description: "Haalbaar binnen een druk leven." },
        { label: "Meetbare progressie", description: "Gevolgd, geëvalueerd en bijgestuurd." },
      ],
    },
    research: {
      eyebrow: "Onderzoeken",
      title: "Wij verkopen geen trainingsmethode. Wij kunnen uitleggen waarom",
      lead: "Op de Onderzoeken-pagina laten we zien waar onze kennis en methodiek op is gebaseerd: systematische reviews en RCT's wegen zwaarder dan een losse studie, en evidence wordt kritisch beoordeeld voordat die de praktijk in gaat.",
      ctaLabel: "Bekijk onze onderzoeken",
    },
    /*
     * Transformaties & Resultaten. Bewust met een lege `items`-lijst
     * gelanceerd — zie het "Geen verzonnen... testimonials"-uitgangspunt
     * bovenaan dit bestand. Er bestaan nu geen gedocumenteerde,
     * toestemming-gegeven cliëntresultaten (foto's, exacte vetpercentages,
     * krachttoename) om te tonen; die verzinnen zou precies de fout zijn
     * die dit bestand expliciet verbiedt. De sectie is wél volledig
     * gebouwd (zie Transformations.tsx) en toont zichzelf niet zodra
     * `items` leeg is — zelfde patroon als `ZOHO_SMTP_*` in .env.example:
     * de functionaliteit staat klaar, wordt pas actief zodra Roberto echte,
     * met toestemming gedeelde resultaten aanlevert (foto's + cijfers +
     * schriftelijke toestemming van de cliënt).
     */
    results: {
      eyebrow: "Resultaten",
      title: "Voortgang die u kunt navragen",
      lead: "Bij REZA wordt voortgang gemeten, niet aangenomen. Zodra cliënten hun resultaten willen delen, staan de cijfers hier — met hun toestemming, en met het tijdsbestek waarin ze zijn behaald.",
      beforeLabel: "Voor",
      afterLabel: "Na",
      items: [] as Array<{
        /** Voornaam of initialen — nooit een volledige naam zonder expliciete toestemming. */
        name: string;
        goal: string;
        durationWeeks: number;
        metrics: Array<{ label: string; before: string; after: string }>;
        quote?: string;
      }>,
    },
    method: {
      eyebrow: "Werkwijze",
      title: "Gestructureerd, persoonlijk en doelgericht",
      steps: [
        { title: "Intake", description: "Wij leren u, uw doel en uw context kennen." },
        { title: "Analyse", description: "Belastbaarheid, uitgangspunt en mogelijkheden in kaart." },
        { title: "Plan", description: "Een persoonlijk plan voor training, voeding en herstel." },
        { title: "Begeleiding", description: "Persoonlijke, professionele begeleiding bij iedere stap." },
        { title: "Meten", description: "Voortgang wordt gevolgd, niet aangenomen." },
        { title: "Bijsturen", description: "Het plan past zich aan zodra uw situatie dat vraagt." },
      ],
    },
    family: {
      eyebrow: "De mens achter REZA",
      title: "REZA staat voor Roberto, Esra en Zeynep Ayah",
      lead: "De naam REZA is een familienaam. Kracht, gezondheid en familie horen bij REZA onlosmakelijk bij elkaar. Dezelfde waarden die wij thuis belangrijk vinden, brengen wij in de begeleiding die u van ons krijgt.",
      values: [
        { title: "Krachtig", description: "Fysiek en mentaal sterker worden, op uw tempo." },
        { title: "Familie", description: "Gezondheid die u ook aan de mensen om u heen ten goede komt." },
        { title: "Gezondheid", description: "Duurzame vitaliteit, geen quick fix." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
    },
    cta: {
      title: "Klaar voor de volgende stap?",
      lead: "Een persoonlijke kennismaking begint met een gesprek. Geen verplichtingen, geen verkooppraatje.",
      ctaPrimary: "Plan een persoonlijke kennismaking",
      ctaSecondary: "Bekijk onze werkwijze",
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Een persoonlijke kennismaking begint met een gesprek",
      lead: "Vertel ons kort wie u bent en waar u naartoe wilt. We nemen persoonlijk contact met u op om een geschikt moment voor een kennismaking af te stemmen.",
    },
    reassurance: {
      title: "Wat u kunt verwachten",
      points: [
        {
          title: "Geen verplichtingen",
          description: "Een kennismaking is vrijblijvend en geen verkooppraatje.",
        },
        {
          title: "Persoonlijk contact",
          description: "U spreekt rechtstreeks met REZA, niet met een callcenter.",
        },
        {
          title: "Persoonlijke reactie",
          description: "We nemen zelf contact met u op om een moment af te stemmen dat u uitkomt.",
        },
      ],
    },
    form: {
      name: "Naam",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      optionalLabel: "optioneel",
      interest: "Waarin bent u geïnteresseerd?",
      interestPlaceholder: "Kies een onderwerp",
      interestOptions: {
        pt1op1: "Personal Training 1-op-1",
        pt1op2: "Personal Training 1-op-2",
        voeding: "Voedingsbegeleiding",
        mentaal: "Mentale coaching",
        herstel: "Prestatie & herstel",
        anders: "Anders",
      },
      message: "Uw bericht",
      consent:
        "Ik ga ermee akkoord dat REZA Health & Performance deze gegevens gebruikt om contact met mij op te nemen naar aanleiding van dit bericht.",
      submit: "Verstuur bericht",
      submitting: "Bezig met versturen…",
      successTitle: "Bedankt voor uw bericht.",
      successBody: "We hebben uw aanvraag ontvangen en nemen persoonlijk contact met u op.",
      errors: {
        required: "Dit veld is verplicht.",
        invalidEmail: "Vul een geldig e-mailadres in.",
        tooShort: "Dit veld is nog te kort.",
        tooLong: "Dit veld is te lang.",
        invalidPhone: "Vul een geldig telefoonnummer in.",
        rateLimited: "U heeft recent al een bericht verstuurd. Probeert u het over enkele minuten opnieuw.",
        sendFailed: "Er ging iets mis bij het versturen. Probeert u het later nogmaals.",
      },
    },
  },
  /*
   * Bron: Notion "✍️ REZA — Websiteteksten aanmaken (Concepten, 11
   * augustus 2026)". De persoonlijke achtergrondsectie op Over REZA
   * ("Perfectie in begeleiding, als persoonlijke overtuiging") staat in
   * die bron bewust als open placeholder — Roberto's eigen verhaal is
   * nog niet vastgelegd. Bewust niet verzonnen en bewust niet op de
   * pagina gezet (zie OverReza.tsx); volgt zodra Roberto dit aanlevert.
   */
  overReza: {
    eyebrow: "Over REZA",
    title: "Over REZA",
    nameSection: {
      title: "De naam die alles vertelt",
      body: "REZA Health & Performance is vernoemd naar de mensen voor wie dit werk bestaat: Roberto, Esra en Zeynep Ayah. Kracht, gezondheid en familie zijn bij REZA nooit twee aparte dingen geweest. Wat thuis belangrijk is, komt terug in de begeleiding die u hier krijgt.",
    },
    values: {
      title: "Vijf waarden, iedere dag",
      items: [
        { title: "Krachtig", description: "Fysiek en mentaal sterker worden, op uw tempo." },
        { title: "Prestatiegericht", description: "Resultaat dat u voelt, in uw dagelijks leven en daarbuiten." },
        { title: "Familie", description: "Gezondheid die ook aan de mensen om u heen ten goede komt." },
        { title: "Gezondheid", description: "Duurzame vitaliteit, geen quick fix." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
    },
    cta: "Plan een persoonlijke kennismaking",
  },
  begeleiding: {
    eyebrow: "Begeleiding & Diensten",
    title: "Begeleiding & Diensten",
    lead: "Vijf pijlers, één persoonlijke aanpak. Bij REZA staat nooit een schema centraal, maar altijd u: uw doel, uw belastbaarheid en uw leven.",
    services: [
      {
        title: "Personal Training 1-op-1",
        description:
          "Volledig individuele begeleiding. Training, belasting, oefeningen, progressie en begeleiding worden afgestemd op u: uw doel, uw belastbaarheid en de context van uw dagelijks leven. Geen standaardschema, geen groepslesgevoel.",
      },
      {
        title: "Personal Training 1-op-2",
        description:
          "Traint u liever samen, met een partner, vriend of familielid? Bij 1-op-2 begeleiding traint u samen, met behoud van diezelfde persoonlijke aandacht en professionele begeleiding. REZA biedt geen small-group training en geen groepslessen. Dat onderscheid is bewust: perfectie in begeleiding vraagt om volle aandacht, niet om een grotere groep.",
      },
      {
        title: "Voedingsbegeleiding",
        description:
          "Een gezond leven moet passen binnen een echt leven. Met een drukke carrière, een gezin, sociale verplichtingen en dagen die zelden hetzelfde verlopen, heeft u geen behoefte aan een streng dieet dat u na twee weken weer loslaat. REZA werkt met praktische, haalbare voedingskeuzes: voldoende eiwit en voedingskwaliteit, een energie-inname die past bij uw doel, en strategieën die overeind blijven wanneer het druk is. Geen schuldgevoel, geen verboden producten, wel een duurzame middenweg die u kunt volhouden.",
      },
      {
        title: "Mentale coaching",
        description:
          "Resultaat begint vaak in het hoofd, niet in de sportschool. Mentale coaching bij REZA richt zich op focus, mindset en gedragsverandering: hoe u gewoontes opbouwt die blijven hangen, hoe u omgaat met drukte en tegenslag, en hoe u consistent blijft wanneer het leven dat lastig maakt. Dit is coaching gericht op gedrag en gewoontes, geen vervanging voor psychologische of medische behandeling.",
      },
      {
        title: "Prestatie & herstel",
        description:
          "Sterker worden is meer dan trainen alleen. Prestatie & herstel kijkt naar krachtontwikkeling, trainingsbelasting, herstel en slaap, zodat u niet alleen vooruitgang boekt maar deze ook kunt volhouden. Bij REZA betekent prestatie niet dat u een topsporter moet worden. Het betekent sterk, energiek en functioneel blijven, in het leven dat u leidt.",
      },
    ],
    /** Alleen voor een visueel-verborgen (sr-only) sectiekop; geen nieuwe zichtbare tekst. */
    servicesTitle: "Onze diensten",
    closing:
      "Benieuwd wat deze begeleiding voor u kan betekenen? Een persoonlijke kennismaking geeft direct duidelijkheid, zonder verplichtingen.",
    cta: "Plan een persoonlijke kennismaking",
  },
  werkwijze: {
    eyebrow: "Werkwijze",
    title: "Werkwijze",
    lead: "Gestructureerd, persoonlijk en doelgericht. Bij REZA weet u altijd waar u staat en wat de volgende stap is.",
    /** Alleen voor een visueel-verborgen (sr-only) sectiekop; geen nieuwe zichtbare tekst. */
    stepsTitle: "De stappen",
    ctaPrimary: "Plan een persoonlijke kennismaking",
    ctaSecondary: "Bekijk onze onderzoeken",
  },
  onderzoeken: {
    eyebrow: "Onderzoeken",
    title: "Onderzoeken",
    intro: {
      title: "Training en voeding, onderbouwd door onderzoek",
      body: "REZA verkoopt geen trainingsmethode. Wij kunnen uitleggen waarom we doen wat we doen. We volgen de actuele wetenschappelijke literatuur op het gebied van krachttraining, hypertrofie, voeding, herstel, biomechanica en performance, en beoordelen ieder onderzoek kritisch voordat het de praktijk in gaat.",
    },
    method: {
      title: "Hoe REZA onderzoek beoordeelt",
      body: "Een grote studie is niet automatisch een goede studie, en één onderzoek is zelden het laatste woord. We wegen onder meer het studieontwerp, de steekproefomvang, de aanwezigheid van een controlegroep, het risico op vertekening, de effectgrootte en de toepasbaarheid op onze doelgroep. Systematische reviews en meta-analyses van RCT's wegen daarbij zwaarder dan een losse studie.",
    },
    ratingTitle: "REZA Evidence Rating",
    ratings: [
      { grade: "A", label: "Hoog vertrouwen", description: "Meerdere consistente onderzoeken of een sterke evidence-overview." },
      { grade: "B", label: "Redelijk vertrouwen", description: "Een goede systematische review, met kanttekeningen." },
      { grade: "C", label: "Voorzichtig interpreteren", description: "Beperkte of wisselende evidence." },
      { grade: "D", label: "Niet geschikt als basis voor een REZA-advies", description: "" },
    ],
    studiesTitle: "Enkele voorbeelden uit onze kennisbibliotheek",
    studies: [
      {
        topic: "Krachttraining, de grote lijn",
        body: "Het ACSM Position Stand (2026) is een synthese van 137 systematische reviews en meer dan 30.000 deelnemers. Krachttraining verbetert kracht, spiermassa, power en fysieke functie bij gezonde volwassenen.",
        rating: "A",
      },
      {
        topic: "Eiwit en spierbehoud",
        body: "Een meta-analyse van 49 studies en 1.863 deelnemers (Morton e.a.) laat zien dat voldoende eiwitinname gemiddeld een kleine extra verbetering geeft in kracht en vetvrije massa tijdens langdurige krachttraining.",
        rating: "A",
      },
      {
        topic: "Trainingsvolume en spiergroei",
        body: "Een meta-analyse van 15 studies (Schoenfeld e.a.) laat een verband zien tussen meer wekelijkse sets en meer spiergroei, al betekent dat niet dat meer altijd beter is.",
        rating: "A/B",
      },
      {
        topic: "Trainen tot spierfalen",
        body: "Onderzoek van Grgic e.a. (15 studies) laat zien dat trainen tot spierfalen niet noodzakelijk is voor kracht- of spiergroei.",
        rating: "B",
      },
    ],
    closing:
      "Nieuwe onderzoeken worden toegevoegd zodra ze de kennis daadwerkelijk aanvullen of veranderen. Oude inzichten verdwijnen niet automatisch, ze worden vervangen zodra sterker bewijs daar aanleiding toe geeft.",
    ctaPrimary: "Plan een persoonlijke kennismaking",
    ctaSecondary: "Bekijk onze werkwijze",
  },
  /*
   * Bron: zelfde Notion-concepttekst. De statusregel (live, besloten
   * test, of nog in ontwikkeling) staat daar bewust als open placeholder
   * — niet verzonnen, niet op de pagina gezet.
   */
  strengthLog: {
    eyebrow: "REZA Strength Log",
    title: "REZA Strength Log",
    lead: "REZA Strength Log is de persoonlijke trainingstracker binnen het REZA-ecosysteem. Waar deze website gaat over persoonlijke begeleiding, gaat de Strength Log over wat er gebeurt tijdens en na uw training: wat u traint, hoeveel, en hoe dat zich ontwikkelt.",
    body: "Wilt u weten hoe REZA Strength Log aansluit op uw persoonlijke begeleiding? Neem dit gerust mee in een kennismakingsgesprek.",
    cta: "Plan een persoonlijke kennismaking",
  },
  notFound: {
    title: "Deze pagina bestaat niet",
    lead: "De pagina die u zoekt is niet gevonden of is verplaatst.",
    backHome: "Terug naar home",
  },
};

/** Afgeleid van de NL-content, zodat `en.ts` structureel exact hetzelfde vorm moet volgen. */
export type Dictionary = typeof nl;
