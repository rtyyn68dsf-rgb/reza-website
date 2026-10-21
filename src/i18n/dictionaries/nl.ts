import { errorCopy } from "../error-copy";

/**
 * Nederlandse content, primaire taal. Bron: content-pack van de "REZA
 * Health & Performance content audit" (opgeleverd 12 augustus 2026,
 * Notion-project, gespiegeld in `content-pack/` in deze repo). Verwerkt
 * op [datum verwerking]: fixt de vier-versus-vijf-pijlerfout, koppelt de
 * Werkwijze-pagina los van de homepage-teaser, en vervangt de dunste
 * pagina's (Over REZA, Strength Log, Onderzoeken) door de nieuwe copy.
 *
 * Zeven feiten ontbraken in de brondocumenten (vestigingsplaats,
 * adresgegevens, duur van de kennismaking, reactietermijn, jaren
 * ondernemerschap, opleidingen, status van Strength Log). Die zijn hier
 * bewust niet verzonnen: zinnen die er specifiek om vroegen zijn
 * herschreven zodat ze zonder het ontbrekende feit alsnog volledig en
 * correct zijn, in plaats van een `[[placeholder]]` live te tonen. Zodra
 * Roberto deze gegevens aanlevert (zie content-pack/07, sectie E1) kunnen
 * de aangeduide regels verder aangescherpt worden.
 * Geen verzonnen prijzen, testimonials, keurmerken of onderzoeksclaims.
 */
export const nl = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie, voor uzelf en voor wie op u rekent.",
  },
  /**
   * Navigatie (redesign 14 oktober 2026). Eén naam per onderdeel: de
   * onderzoeksbibliotheek heet overal "Onderzoeksbibliotheek" (was "Evidence
   * library" én "Onderzoeken"), de blog heet "Artikelen". De dienst staat
   * voortaan bovenaan: Begeleiding, Werkwijze en Over REZA zijn losse
   * menu-items; bibliotheek, artikelen en de twee tools staan onder "Kennis &
   * tools". Elke pagina blijft bereikbaar vanuit het hoofdmenu.
   */
  nav: {
    home: "Home",
    overReza: "Over REZA",
    begeleiding: "Begeleiding",
    werkwijze: "Werkwijze",
    strengthLog: "REZA Strength Log",
    maaltijdbriefing: "Maaltijdbriefing",
    onderzoeken: "Onderzoeksbibliotheek",
    blog: "Artikelen",
    contact: "Contact",
    privacy: "Privacyverklaring",
    cookies: "Cookieverklaring",
    disclaimer: "Disclaimer",
    cookieSettings: "Cookie-instellingen",
    cta: "Plan uw gratis proefles",
    toolsGroup: "Kennis & tools",
    strengthLogShort: "Strength Log",
    menu: {
      descriptions: {
        overReza: "Wie u begeleidt en waarom het zo precies gaat",
        begeleiding: "1-op-1 of 1-op-2, vijf pijlers in één plan",
        werkwijze: "Hoe een traject stap voor stap verloopt",
        onderzoeken: "Openbare bibliotheek met onderzoek, in gewone taal",
        blog: "Artikelen over training, voeding en herstel",
        maaltijdbriefing: "Uw voeding vastleggen met een foto · demo",
        strengthLog: "De trainingsapp · lancering 1 januari 2027",
      },
    },
  },
  footer: {
    tagline: "Persoonlijke, wetenschappelijk onderbouwde begeleiding voor kracht, gezondheid en prestatie.",
    rights: "Alle rechten voorbehouden.",
    langSwitchLabel: "Taal",
    groups: {
      practice: "Begeleiding",
      knowledge: "Kennis & tools",
      legal: "Juridisch",
    },
    locationLabel: "Locatie",
    kvkLabel: "KvK",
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
  /**
   * Kantlijnfeiten voor binnenpagina's (revisieronde 2, 14-10-2026): de kantlijn
   * draagt wat vaststaat, zodat hij geen lege kolom is. Alleen bevestigde feiten.
   */
  facts: {
    formLabel: "Vorm",
    formValue: "1-op-1 of 1-op-2",
    firstStepLabel: "Eerste stap",
    firstStepValue: "Gratis proefles van 60 minuten",
    locationLabel: "Locatie",
    locationValue: "Stadsring 201, Amersfoort",
    stepsLabel: "Opbouw",
    stepsValue: "Zes stappen, de laatste twee doorlopend",
    publicationsLabel: "Publicaties",
    updatedLabel: "Bijgewerkt",
    articlesLabel: "Artikelen",
    statusLabel: "Status",
  },
  home: {
    /**
     * Eigen meta-titel/-beschrijving voor de homepage (voorheen hergebruikte
     * generateMetadata simpelweg `home.hero.eyebrow`, de merknaam, als
     * title — een gemiste SEO-kans die de audit als vastgestelde
     * inconsistentie benoemt). Vestigingsplaats ontbreekt nog: de titel is
     * al wel beschrijvend, de plaatsnaam kan er later voor worden
         * toegevoegd zonder de rest te herschrijven.
     */
    meta: {
      title: "Persoonlijke kracht- en gezondheidsbegeleiding in Amersfoort | REZA",
      description:
        "1-op-1 of 1-op-2 begeleiding in training, voeding en herstel. Een plan dat past bij uw lichaam, agenda en doelen. Start met een gratis proefles.",
    },
    /**
     * Hero (redesign 14 oktober 2026): binnen vijf seconden wat, voor wie,
     * in welke vorm, waar en wat de eerste stap is. De primaire knop staat op
     * 390×667 volledig in beeld; de vijf pijlers en het Performance Profile
     * staan pas verderop.
     */
    hero: {
      kicker: "Persoonlijke begeleiding in Amersfoort, voor volwassenen met een vol leven",
      title: "Sterker worden op een manier die in uw leven past.",
      lead: "Persoonlijke begeleiding in kracht, voeding en herstel, alleen één-op-één of met z'n tweeën. Uw programma volgt uw lichaam, uw agenda en wat u in het dagelijks leven wilt kunnen.",
      ctaPrimary: "Plan uw gratis proefles",
      ctaSecondary: "Bekijk de werkwijze",
      facts: "60 minuten · gratis en vrijblijvend · Stadsring 201, Amersfoort",
      /** Alleen wat vaststaat: Roberto reageert persoonlijk op elke aanvraag. */
      human: "Roberto Djaló, oprichter van REZA, neemt persoonlijk contact met u op.",
    },
    /**
     * Het Performance Folio: de opbouw van elk traject op één vel. Bevat
     * uitsluitend echte structuur (pijlers, stappen) en live bibliotheekdata;
     * nooit persoonsgegevens of meetwaarden.
     */
    folio: {
      title: "Performance Folio",
      status: "Opbouw van elk traject",
      pillarsLabel: "Vijf pijlers",
      planLabel: "één plan",
      stepsLabel: "Werkwijze",
      onceLabel: "eenmalig",
      loopLabel: "doorlopend",
      libraryLabel: "Onderbouwing",
      libraryValue: "{count} publicaties, bijgewerkt op {date}",
      footer: "Geen persoonsgegevens en geen meetwaarden. Uw eigen folio ontstaat tijdens de begeleiding.",
    },
    forWho: {
      eyebrow: "Voor wie",
      title: "Voor mensen die al iets geprobeerd hebben",
      lead: "De meeste mensen die bij REZA komen zijn geen beginners. Ze hebben een sportschoolabonnement gehad, misschien een trainer, vaak een dieet. Wat ontbrak was niet de motivatie maar de richting: waarom deze oefening, waarom dit gewicht, waarom nu meer en straks minder. Die vragen krijgt u hier beantwoord voordat u ermee begint.",
      points: [
        {
          title: "Werk dat voorgaat",
          description:
            "Uw agenda bepaalt wanneer u traint. Het programma wordt daaromheen gebouwd, niet andersom. Twee goede sessies per week die u volhoudt zijn meer waard dan vier die u na een maand laat vallen.",
        },
        {
          title: "Een lichaam met een geschiedenis",
          description:
            "Een oude knieblessure, een rug die soms opspeelt, een schouder die niet alles meer doet. Dat is het uitgangspunt, geen belemmering. De programmering houdt er rekening mee in plaats van eromheen te werken.",
        },
        {
          title: "Een reden die verder gaat dan uzelf",
          description:
            "Sterk en energiek blijven is zelden alleen een persoonlijk project. Het bepaalt wat u over tien jaar nog kunt voor de mensen om u heen.",
        },
      ],
    },
    pillars: {
      eyebrow: "Vijf pijlers",
      title: "Vijf gebieden die elkaar voortdurend beïnvloeden",
      lead: "Trainen zonder voldoende te eten levert weinig op. Goed eten zonder te herstellen ook niet. En een programma dat op papier klopt maar niet in uw week past, klopt niet. Daarom worden deze vijf gebieden bij REZA samen bekeken, ook als u voor één ervan binnenkomt.",
      items: [
        {
          title: "Training & beweging",
          description: "Techniek, belasting en opbouw, afgestemd op wat uw lichaam nu aankan.",
        },
        {
          title: "Voeding",
          description: "Energie-inname, eiwit en kwaliteit, vertaald naar wat u werkelijk eet op een doordeweekse dinsdag.",
        },
        {
          title: "Gedrag en gewoontes",
          description: "Gewoontes die standhouden op de weken dat het tegenzit. Gericht op gedrag, niet op motivatiepraat.",
        },
        {
          title: "Prestatie",
          description: "Kracht en functie die u merkt buiten de gym: trap op, koffer optillen, een dag doorstaan.",
        },
        {
          title: "Herstel",
          description: "Slaap en herstelcapaciteit bepalen hoeveel training zin heeft. Herstel is onderdeel van het programma.",
        },
      ],
      linkLabel: "Bekijk de begeleiding",
    },
    /**
     * Begeleidingsvorm. Lead versmald (14-10-2026): de oude zin deed een
     * universele uitspraak over wat iedere trainer bij meer dan twee mensen
     * kan zien; nu staat er wat REZA zelf doet en waarom.
     */
    vorm: {
      eyebrow: "Hoe wij werken",
      title: "Alleen 1-op-1 en 1-op-2",
      lead: "REZA biedt geen groepslessen en geen training in kleine groepen. Dat is een bewuste keuze: we begeleiden nooit meer dan twee mensen tegelijk. Zo wordt bij iedere herhaling meegekeken en kan er direct worden bijgestuurd, in plaats van achteraf.",
      items: [
        {
          ratio: "1:1",
          title: "1-op-1",
          description: "Volledige aandacht. Het programma, het tempo en de correcties zijn van u alleen.",
        },
        {
          ratio: "1:2",
          title: "1-op-2",
          description: "Samen trainen met een partner, vriend of familielid. Twee programma's, één sessie, dezelfde mate van toezicht.",
        },
      ],
    },
    science: {
      eyebrow: "Onderbouwing",
      title: "Van onderzoek naar uw dinsdagavond",
      lead: "Wetenschappelijke literatuur beantwoordt zelden de vraag die u stelt. Een meta-analyse zegt iets over een gemiddelde van honderden deelnemers, niet over u. De vertaling van dat gemiddelde naar één persoon met één agenda en één trainingshistorie is het eigenlijke werk. Zo verloopt die vertaling.",
      steps: [
        { label: "Wat het onderzoek laat zien", description: "Systematische reviews en meta-analyses wegen zwaarder dan een losse studie. De bronnen staan op deze site." },
        { label: "Wat daarvan op u van toepassing is", description: "Uw leeftijd, trainingsjaren, belastbaarheid en doel bepalen welk deel van dat bewijs relevant is." },
        { label: "Wat daarvan uitvoerbaar is", description: "Een plan dat niet in uw week past is geen plan. Uitvoerbaarheid weegt even zwaar als theorie." },
        { label: "Wat er daadwerkelijk gebeurt", description: "Wat we meten laat zien of de aanname klopte. Zo niet, dan verandert het plan." },
      ],
    },
    /** Hoofdstuk "Bewijs" op de homepage; de cijfers komen live uit src/data/studies.ts. */
    research: {
      eyebrow: "Onderbouwing",
      title: "Onze bronnen staan online, met link",
      lead: "REZA houdt een openbare bibliotheek bij van onderzoek dat de begeleiding onderbouwt. Per studie staat er wat er onderzocht is, hoe zwaar het bewijs weegt en wat het betekent voor de praktijk. Inclusief de studies die iets anders laten zien dan verwacht, want die zeggen vaak meer dan de bevestigende.",
      ctaLabel: "Bekijk de onderzoeksbibliotheek",
      folioStatus: "Live uit de bibliotheek",
      updatedLabel: "Laatst bijgewerkt",
      newLabel: "Nieuw in de laatste ronde",
      distributionLabel: "Verdeling naar bewijskracht",
    },
    method: {
      eyebrow: "Werkwijze",
      title: "Zes stappen, en daarna opnieuw",
      lead: "De eerste vier stappen doorloopt u één keer. De laatste twee blijven doorlopen, zolang u bij REZA traint.",
      steps: [
        { title: "Intake", description: "Wie u bent, wat u doet, wat u al geprobeerd heeft en waarom het toen niet werkte." },
        { title: "Analyse", description: "Bewegingskwaliteit, belastbaarheid en uitgangswaarden worden vastgelegd." },
        { title: "Plan", description: "Een programma dat past bij uw doel, uw niveau en het aantal dagen dat u werkelijk hebt." },
        { title: "Begeleiding", description: "Iedere sessie samen. Techniek wordt bijgestuurd op het moment zelf, niet achteraf." },
        { title: "Meten", description: "Vaste momenten waarop we kijken wat er gebeurd is. Voortgang wordt vastgesteld, niet aangenomen." },
        { title: "Bijsturen", description: "Blijkt iets niet te werken, dan verandert het. Blijft een programma twaalf weken onaangeroerd, dan is dat voor ons een teken dat er niet goed genoeg is gekeken." },
      ],
      ctaLabel: "Bekijk de werkwijze",
    },
    /**
     * Gratis proefles (6 oktober 2026): het aanbod op de homepage. Alleen
     * feiten die Roberto heeft bevestigd: 60 minuten inclusief kort
     * intakegesprek, op de Stadsring in Amersfoort, gratis, en iemand
     * meenemen mag. Reactietermijn: één werkdag (besluit Roberto 21-10-2026).
     */
    trial: {
      eyebrow: "Gratis proefles",
      title: "Zo verloopt uw proefles",
      lead: "Eén afspraak van 60 minuten, gratis en vrijblijvend. U ervaart zelf hoe begeleiding bij REZA werkt, voordat u ergens aan vastzit.",
      steps: [
        {
          title: "Aanmelden",
          description: "Laat via het formulier weten wie u bent en wat u wilt bereiken. Roberto neemt persoonlijk contact op om een moment af te stemmen.",
        },
        {
          title: "Kort intakegesprek",
          description: "We beginnen met uw doel, uw week en wat uw lichaam aan geschiedenis heeft, zodat de training daarop aansluit.",
        },
        {
          title: "Samen trainen",
          description: "Daarna trainen we. Techniek, belasting en correcties zoals ze in een echte sessie gaan.",
        },
      ],
      facts: [
        { label: "Duur", value: "60 minuten, inclusief intake" },
        { label: "Locatie", value: "Stadsring 201, Amersfoort" },
        { label: "Samen", value: "Neem gerust een partner, vriend of familielid mee" },
        { label: "Kosten", value: "Gratis en vrijblijvend" },
      ],
      ctaLabel: "Plan uw gratis proefles",
      factsStatus: "Zo is het geregeld",
      honesty: "Past REZA niet bij u, dan hoort u dat in dit gesprek.",
    },
    /**
     * "Verder in uw eigen tempo" (redesign 14-10-2026): de secundaire routes,
     * bewust ná de dienst. Elke route draagt een eerlijke status. Het
     * Performance Profile bestaat alleen in het Nederlands; de Engelse
     * pagina toont dat item niet.
     */
    tools: {
      eyebrow: "Verder",
      title: "Verder in uw eigen tempo",
      lead: "Wat u nu al kunt lezen of doen, en wat eraan komt. De proefles blijft de beste manier om te ontdekken wat voor u werkt.",
      profile: {
        title: "Performance Profile",
        description: "Een vragenlijst van ongeveer vier minuten die laat zien welke factor uw vooruitgang nu het meest begrenst. Algemene leefstijl- en trainingsinzichten, geen medische diagnose.",
        status: "Beschikbaar · ongeveer 4 minuten",
      },
      articles: {
        title: "Artikelen",
        description: "Praktische duiding naast de bibliotheek, geschreven vanuit de begeleiding zelf.",
        status: "{count} artikelen",
        linkLabel: "Lees de artikelen",
      },
      meal: {
        title: "Maaltijdbriefing",
        description: "Uw eetpatroon vastleggen met een foto, zodat uw coach patronen ziet in plaats van losse getallen.",
        status: "Demo · onderdeel van de begeleiding",
        linkLabel: "Bekijk de Maaltijdbriefing",
      },
      strength: {
        title: "REZA Strength Log",
        description: "De app waarin u uw trainingen vastlegt en uw coach meekijkt.",
        status: "In ontwikkeling · lancering 1 januari 2027",
        linkLabel: "Lees over Strength Log",
      },
    },
    /**
     * "Wie u begeleidt" (redesign 14-10-2026): het menselijke verhaal staat
     * nu als derde hoofdstuk in plaats van als zevende. Alleen feiten die op
     * de site al vaststonden: jurist, ondernemer in de sport, persoonlijke
     * reactie. Geen portret zolang er geen echte foto is (zie
     * docs/fotoshoot-brief.md). Het tweede verhaalgedeelte en de vijf waarden
     * staan op Over REZA.
     */
    achterReza: {
      eyebrow: "Wie u begeleidt",
      title: "Waarom deze begeleiding zo precies is",
      body: [
        "Roberto is jurist. Hij heeft jarenlang gewerkt in een vak waarin een conclusie zonder onderbouwing waardeloos is, en dat is niet weggegaan toen hij zijn loopbaan verlegde naar sport en gezondheid. Het is de reden dat u bij REZA altijd mag vragen waarom iets in uw programma staat, en dat u een antwoord krijgt dat verder gaat dan ervaring alleen.",
      ],
      quote: "Waar het bewijs dun is, hoort u dat ook.",
      name: "Roberto Djaló",
      role: "Oprichter van REZA Health & Performance",
      facts: [
        { label: "Achtergrond", value: "Jurist, en ondernemer in de sport" },
        { label: "Uw aanvraag", value: "Roberto reageert persoonlijk, niet een geautomatiseerd systeem" },
      ],
      linkLabel: "Lees meer over REZA",
    },
    cta: {
      title: "Plan uw gratis proefles",
      lead: "Een proefles kost niets en verplicht u tot niets. We bespreken waar u nu staat, trainen samen en kijken of REZA de juiste keuze voor u is. Als dat niet zo is, zeggen we dat.",
      ctaPrimary: "Plan uw gratis proefles",
      ctaSecondary: "Bekijk de werkwijze",
    },
  },
  contact: {
    /**
     * Eigen meta-titel/-beschrijving (Prompt 2, Opdracht 6), losgekoppeld
     * van de zichtbare paginatekst — voorheen hergebruikte generateMetadata
     * simpelweg de navigatielabel/lead als SEO-titel/-omschrijving.
     * Toegevoegd 6 september 2026.
     */
    meta: {
      title: "Plan uw gratis proefles | REZA Health & Performance",
      description:
        "Een gratis proefles van 60 minuten in Amersfoort: kort intakegesprek en samen trainen. U hoort ook eerlijk als REZA niet de juiste keuze voor u is.",
    },
    hero: {
      eyebrow: "Gratis proefles",
      title: "Plan uw gratis proefles",
      lead: "Vertel kort wie u bent en waar u naartoe wilt. We nemen binnen één werkdag persoonlijk contact op om een moment af te stemmen dat u uitkomt. Heeft u een andere vraag? Ook die kunt u hier stellen.",
      /** Geen realtime boeking: dit is een aanvraag, het moment wordt persoonlijk afgestemd. */
      requestNote: "U doet een aanvraag; u kiest hier nog geen datum of tijd.",
    },
    /** Getoond aan bezoekers die van de uitslag van het Performance Profile komen (?bron=performance-profile). */
    profileNotice:
      "Dank u voor het invullen van uw Performance Profile. Laat hieronder weten wanneer het u uitkomt; wij nemen binnen één werkdag persoonlijk contact met u op om uw gratis proefles in te plannen. Uw uitslag hoeft u niet over te typen.",
    factsTitle: "De proefles in het kort",
    /** Openbaar contactadres (staat ook in de disclaimer). */
    emailLabel: "Liever mailen?",
    email: "info@rezahealthandperformance.nl",
    reassurance: {
      title: "Wat u kunt verwachten",
      points: [
        {
          title: "Persoonlijke reactie",
          description: "U krijgt bericht van Roberto zelf, niet van een geautomatiseerd systeem. We stemmen samen een moment af dat u uitkomt.",
        },
        {
          title: "60 minuten, gratis en vrijblijvend",
          description: "Een kort intakegesprek over uw situatie en doel, daarna trainen we samen. Op de Stadsring in Amersfoort, en u mag gerust iemand meenemen.",
        },
        {
          title: "Geen verkooppraatje",
          description: "Als REZA niet de juiste keuze voor u is, zeggen we dat in dit gesprek.",
        },
      ],
    },
    form: {
      name: "Naam",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      optionalLabel: "optioneel",
      interest: "Waar wilt u het over hebben?",
      interestPlaceholder: "Kies wat het dichtst in de buurt komt",
      interestOptions: {
        pt1op1: "Personal Training 1-op-1",
        pt1op2: "Personal Training 1-op-2",
        voeding: "Voedingsbegeleiding",
        mentaal: "Gedrag en gewoontes",
        herstel: "Prestatie & herstel",
        anders: "Anders",
        weetNogNiet: "Ik weet het nog niet",
      },
      message: "Waar staat u nu?",
      messagePlaceholder: "Een paar zinnen is genoeg. Wat u nu doet, wat u wilt bereiken en wat tot nu toe niet lukte.",
      /** Uit de privacyverklaring: zo komt er geen gezondheidsinformatie in het formulier die er niet hoeft te staan. */
      messageHint: "Deel hier bij voorkeur geen medische details; die bespreken we liever persoonlijk.",
      consent:
        "Ik heb de privacyverklaring gelezen en begrijp dat REZA Health & Performance mijn gegevens gebruikt om naar aanleiding van dit bericht contact met mij op te nemen.",
      consentShort: "Privacybevestiging",
      privacyLinkLabel: "Lees de privacyverklaring",
      submit: "Verstuur bericht",
      requiredNote: "Velden zonder ‘optioneel’ zijn nodig om uw aanvraag te kunnen beantwoorden.",
      errorSummaryTitle: "Er ontbreekt nog iets",
      errorSummaryLead: "Controleer de volgende velden:",
      /**
       * Proefles-variant van hetzelfde formulier (/contact).
       * Zelfde server action, validatie en aflevering; alleen de labels
       * en de voorselectie verschillen. De keuze 1-op-1/1-op-2 is optioneel
       * en staat als twee keuzerondjes in plaats van een uitklapmenu.
       */
      trial: {
        interest: "Met wie komt u trainen?",
        interestPlaceholder: "Maak een keuze",
        interestOptions: {
          pt1op1: "Alleen (1-op-1)",
          pt1op2: "Samen met iemand (1-op-2)",
        },
        message: "Wat wilt u bereiken?",
        messagePlaceholder: "Een paar zinnen is genoeg. Bijvoorbeeld: sterker worden, beter omgaan met een terugkerende klacht, of weer kunnen wat u vroeger kon.",
        submit: "Plan mijn gratis proefles",
        successTitle: "Dank u, uw aanvraag voor een proefles is binnen.",
        successBody: "Roberto leest uw aanvraag en neemt binnen één werkdag persoonlijk contact met u op om een moment voor uw proefles af te stemmen. De proefles duurt 60 minuten en vindt plaats aan de Stadsring 201 in Amersfoort.",
      },
      submitting: "Bezig met versturen…",
      successTitle: "Uw bericht is verstuurd.",
      successBody: "We nemen binnen één werkdag persoonlijk contact met u op om een moment af te stemmen.",
      successNextLabel: "Wat er nu gebeurt",
      confirmationSent: "U ontvangt een ontvangstbevestiging per e-mail. Ziet u die niet, kijk dan ook in uw map met ongewenste e-mail.",
      confirmationFailed: "De automatische ontvangstbevestiging kon niet worden verstuurd, maar uw bericht is wel binnen.",
      errors: {
        required: "Dit veld is verplicht.",
        invalidEmail: "Vul een geldig e-mailadres in.",
        tooShort: "Dit veld is nog te kort.",
        tooLong: "Dit veld is te lang.",
        invalidPhone: "Vul een geldig telefoonnummer in.",
        rateLimited: "U heeft recent al een bericht verstuurd. Probeert u het over enkele minuten opnieuw.",
        sendFailed: "Er ging iets mis bij het versturen. Probeert u het later nogmaals.",
        timeout: "De ontvangst kon niet op tijd worden bevestigd. Uw gegevens staan nog in het formulier; probeer het opnieuw.",
      },
    },
  },
  overReza: {
    /**
     * Eigen meta-titel/-beschrijving (Prompt 2, Opdracht 6), losgekoppeld
     * van de zichtbare paginatekst — voorheen hergebruikte generateMetadata
     * simpelweg de navigatielabel/lead als SEO-titel/-omschrijving.
     * Toegevoegd 6 september 2026.
     */
    meta: {
      title: "Over REZA: van juridisch werk naar de gym",
      description:
        "Waarom REZA bewust minder mensen begeleidt dan mogelijk zou zijn, en wat dat voor uw begeleiding betekent.",
    },
    eyebrow: "Over REZA",
    /** Kantlijn bij het verhaal: alleen feiten die elders op de site al vaststaan (disclaimer, contactpagina). */
    margin: [
      { label: "Oprichter", value: "Roberto Djaló" },
      { label: "Achtergrond", value: "Jurist, en ondernemer in de sport" },
      { label: "Vorm", value: "Alleen 1-op-1 en 1-op-2" },
      { label: "Locatie", value: "Stadsring 201, Amersfoort" },
    ],
    title: "Waarom REZA bestaat",
    heroIntro:
      "De fitnessbranche heeft geen tekort aan aanbod. Wat schaars is, is begeleiding waarbij iemand kan uitleggen waarom uw programma eruitziet zoals het eruitziet. REZA is opgezet om dat verschil te maken, en dat betekent dat we bewust minder mensen begeleiden dan mogelijk zou zijn.",
    achtergrond: {
      title: "Van juridisch werk naar de gym",
      body: [
        "Roberto begon zijn loopbaan als jurist. In dat vak leert u iets af: het idee dat een sterke overtuiging voldoende is. Een standpunt zonder onderbouwing houdt geen stand, en wie een zwak argument laat passeren omdat het goed klinkt, komt daar altijd op terug.",
        "Die manier van denken is meegegaan naar het werk dat hem meer trok. Al jaren is hij ondernemer in de sport, met dagelijks mensen op de vloer. Hij heeft van dichtbij gezien wat werkt en wat er gebeurt met programma's die op papier prima zijn maar niet aansluiten bij iemands leven.",
        "REZA is ontstaan op het punt waar die twee dingen samenkomen. Sportwetenschappelijke kennis zegt wat waarschijnlijk werkt. Praktijkervaring zegt wat iemand werkelijk gaat doen. Een goed programma houdt rekening met allebei.",
      ],
    },
    watDatBetekent: {
      title: "Wat u hiervan merkt",
      body: [
        "Vragen worden beantwoord. Als u wilt weten waarom u vier sets doet en niet zes, of waarom uw eiwitinname op een bepaald getal ligt, dan krijgt u het antwoord en waar het vandaan komt. Waar het bewijs dun is, hoort u dat ook. Zekerheid voorspiegelen die er niet is, is de snelste manier om vertrouwen te verliezen.",
        "Verder wordt er weinig aangenomen. Voortgang wordt vastgelegd, niet ingeschat. Blijkt na zes weken dat de aanname niet klopte, dan verandert het plan. Dat is geen koerswijziging maar de bedoeling van meten.",
      ],
    },
    naam: {
      title: "De naam",
      body: "REZA is een familienaam. Hij verwijst naar de mensen voor wie dit werk in de eerste plaats bestaat. Dat is meer dan een sentimenteel detail: het is de reden dat gezondheid hier verder gaat dan een cijfer op een weegschaal. Sterk blijven betekent kunnen blijven doen wat u belangrijk vindt, voor de mensen die op u rekenen.",
    },
    values: {
      title: "Vijf waarden, iedere dag",
      items: [
        { title: "Krachtig", description: "Fysiek en mentaal sterker worden, op uw tempo." },
        { title: "Prestatiegericht", description: "Resultaat dat u voelt, in uw dagelijks leven en daarbuiten." },
        { title: "Familie", description: "Gezondheid die ook aan de mensen om u heen ten goede komt." },
        { title: "Gezondheid", description: "Duurzame vitaliteit, geen snelle oplossing." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
    },
    slot: {
      body: "De beste manier om te beoordelen of dit bij u past, is de werkwijze bekijken. Daar staat stap voor stap wat er gebeurt vanaf het eerste gesprek. Of u ervaart het meteen zelf, in een gratis proefles.",
      ctaPrimary: "Plan uw gratis proefles",
      ctaSecondary: "Bekijk de werkwijze",
    },
  },
  begeleiding: {
    /**
     * Eigen meta-titel/-beschrijving (Prompt 2, Opdracht 6), losgekoppeld
     * van de zichtbare paginatekst — voorheen hergebruikte generateMetadata
     * simpelweg de navigatielabel/lead als SEO-titel/-omschrijving.
     * Toegevoegd 6 september 2026.
     */
    meta: {
      title: "Training, voeding en herstel op maat | REZA Health & Performance",
      description:
        "Persoonlijke begeleiding met aandacht voor techniek, belasting, voeding en gewoontes. Geen standaardprogramma, maar een plan dat u volhoudt.",
    },
    eyebrow: "Begeleiding",
    title: "Vijf pijlers, één plan",
    lead: "U komt binnen met één vraag. Sterker worden, afvallen, beter omgaan met een terugkerende klacht, weer kunnen wat u vroeger kon. Dat wordt het uitgangspunt, maar het blijft er zelden bij: wie beter wil trainen loopt binnen een paar weken tegen herstel aan, en wie beter wil eten merkt dat dit vooral een kwestie van planning is. Daarom worden deze vijf gebieden samen bekeken.",
    services: [
      {
        title: "Training & beweging",
        paragraphs: [
          "Hard trainen is niet het ingewikkelde deel. De vraag is wat u traint, hoe zwaar, hoe vaak en waarom precies zo.",
          "We beginnen bij hoe u beweegt en wat u op dit moment aankunt. Daarna bouwen we de belasting op: soms met meer gewicht, soms met meer herhalingen, soms juist door een oefening eenvoudiger te maken. Niet omdat één methode altijd de beste is, maar omdat uw lichaam en uw week bepalen wat verstandig is.",
          "U krijgt geen schema dat wekenlang onaangeroerd blijft. We kijken wat er gebeurt en passen aan wanneer de werkelijkheid daarom vraagt.",
        ],
      },
      {
        title: "Voeding",
        paragraphs: [
          "Een voedingsplan werkt niet omdat het op papier perfect is. Het werkt als u het kunt uitvoeren op een drukke werkdag, na een slechte nacht en in een week met een verjaardag of zakendiner.",
          "We kijken naar energie, eiwit, verzadiging en de gewoontes die uw resultaat bepalen. Daarna kiezen we een paar aanpassingen die het meeste opleveren zonder uw leven over te nemen.",
          "Bij medische aandoeningen, diagnoses of medicatie verwijst REZA door naar een arts of diëtist.",
        ],
      },
      {
        title: "Gedrag en gewoontes",
        paragraphs: [
          "Wat we in de praktijk het vaakst zien: mensen haken niet af omdat het programma verkeerd was, maar in een drukke week, wanneer twee gemiste sessies een gemiste maand worden.",
          "Motivatie is daarbij een onbetrouwbaar aangrijpingspunt; die schommelt met slaap en werkdruk. Wat wel werkt zijn afspraken die zo klein en vast zijn dat ze geen beslissing meer vergen, gekoppeld aan een bestaand moment in uw week. Consistentie weegt zwaarder dan een perfecte week: een minimumversie voor drukke periodes staat vooraf vast, in plaats van geïmproviseerd op het moment dat het misgaat.",
          "Dit is coaching gericht op gedrag en gewoontes. Het is geen psychologische behandeling en vervangt die ook niet; bij klachten die daarom vragen, verwijst REZA door.",
        ],
      },
      {
        title: "Prestatie",
        paragraphs: [
          "Prestatie betekent hier niet dat u ergens aan de start moet verschijnen. Het gaat om een trap op zonder erover na te denken, een koffer optillen, een lange werkdag doorstaan.",
          "Kracht is daarbij voor ons een van de bruikbaarste graadmeters. Uit bevolkingsonderzoek komt een samenhang tussen spierversterkende activiteit en een lager risico op ernstige aandoeningen; dat is observationeel onderzoek, dus voorzichtigheid met oorzaak en gevolg is op zijn plaats, maar de richting is stabiel genoeg om kracht serieus te nemen.",
          "Wat we meten hangt af van uw doel: belastbaarheid in de belangrijkste oefeningen, lichaamssamenstelling en enkele functionele testen. Die getallen zijn een middel, geen doel op zich.",
        ],
        sources: [
          { label: "Momma e.a. 2022: spierversterkende activiteit en risico op ernstige aandoeningen", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
          { label: "Lee 2020: knijpkracht en ziektespecifieke sterfte bij ouderen", slug: "knijpkracht-en-sterfte-bij-ouderen" },
        ],
      },
      {
        title: "Herstel",
        paragraphs: [
          "Training is de prikkel, de aanpassing gebeurt daarna. Wie dat omdraait, komt op het punt waarop meer trainen minder oplevert.",
          "Slaap is daarin een van de belangrijkste factoren en wordt vaak onderschat: onderzoek naar acuut slaaptekort laat een meetbare terugval in fysieke prestaties zien. Daarnaast bouwen we lichtere weken in, niet omdat er iets misging, maar omdat aanpassing tijd kost.",
          "Het aantal sessies wordt afgestemd op wat u kunt verwerken. In een periode met veel werkdruk of slecht slapen gaat het programma omlaag, in plaats van dat u het laat vallen.",
        ],
        sources: [
          { label: "Craven e.a. 2022: acuut slaaptekort en fysieke prestaties", slug: "acuut-slaaptekort-fysieke-prestaties" },
        ],
      },
    ],
    /** Kop boven de vijf pijlers en label van de inhoudsindex in de kantlijn. */
    servicesTitle: "De vijf pijlers",
    sourcesLabel: "Bronnen",
    boundaryTitle: "Grenzen van de begeleiding",
    /**
     * Prompt 2, Opdracht 5 — "Gezondheidsgrenzen zichtbaar maken". Deze
     * grens bestond inhoudelijk al deels verspreid (bijvoorbeeld bij
     * Voeding: "Bij medische aandoeningen... verwijst REZA door naar een
     * arts of diëtist"), maar stond nergens als één duidelijk zichtbaar,
     * herhaald blok. Toegevoegd op 6 september 2026 als vast blok direct
     * na de vijf pijlers (dus zichtbaar bij zowel Voeding als Gedrag en
     * gewoontes, zonder de tekst per pijler te dupliceren).
     */
    healthBoundary:
      "REZA biedt begeleiding binnen sport, training en algemene gezondheid. We stellen geen medische diagnoses en behandelen geen psychische of medische aandoeningen. Bij twijfel verwijzen we door naar een arts, fysiotherapeut, diëtist of psycholoog.",
    vorm: {
      title: "1-op-1 of 1-op-2",
      lead: "REZA werkt uitsluitend met één of twee mensen tegelijk. Geen groepslessen, geen training in kleine groepen. De reden is praktisch: met één of twee mensen kan iedere herhaling worden gezien en direct worden bijgestuurd, in plaats van achteraf.",
      items: [
        {
          ratio: "1:1",
          title: "1-op-1",
          description: "Volledige aandacht gedurende de hele sessie. Programma, tempo en correcties zijn volledig van u.",
        },
        {
          ratio: "1:2",
          title: "1-op-2",
          description:
            "Trainen met een partner, vriend of familielid. Ieder een eigen programma, dezelfde mate van toezicht. Voor veel mensen werkt dit beter dan alleen trainen, omdat het een afspraak wordt die u met iemand anders heeft.",
        },
      ],
    },
    closing: "Wat hiervan voor u het belangrijkste is, hangt af van waar u nu staat. Dat is precies wat we in een gratis proefles uitzoeken.",
    cta: "Plan uw gratis proefles",
    ctaSecondary: "Bekijk de werkwijze",
    microcopy: "Tarieven bespreken we in het gesprek, zodra duidelijk is welke begeleiding bij u past.",
  },
  werkwijze: {
    /**
     * Eigen meta-titel/-beschrijving (Prompt 2, Opdracht 6), losgekoppeld
     * van de zichtbare paginatekst — voorheen hergebruikte generateMetadata
     * simpelweg de navigatielabel/lead als SEO-titel/-omschrijving.
     * Toegevoegd 6 september 2026.
     */
    meta: {
      title: "Hoe een traject bij REZA verloopt | Werkwijze",
      description:
        "Zes stappen: de eerste vier doorloopt u eenmalig, de laatste twee blijven doorlopen zolang u traint. Het verschil tussen een schema en begeleiding.",
    },
    eyebrow: "Werkwijze",
    title: "Hoe een traject bij REZA verloopt",
    lead: "Zes stappen. De eerste vier doorloopt u één keer, aan het begin. De laatste twee blijven doorlopen zolang u traint, en dat is precies het verschil tussen een programma en begeleiding.",
    /** Alleen voor een visueel-verborgen (sr-only) sectiekop; geen nieuwe zichtbare tekst. */
    stepsTitle: "De stappen",
    /** Labels van de tijdlijn: de eerste vier stappen één keer, de laatste twee als lus. */
    onceLabel: "Eenmalig, aan het begin",
    loopLabel: "Doorlopend, zolang u traint",
    stepLabel: "Stap {n} van 6",
    /**
     * Eigen, volledige sleutel — losgekoppeld van `home.method.steps` (de
     * korte homepage-versie). Voorheen hergebruikte deze pagina de
     * homepage-tekst letterlijk, wat de audit als "duplicaat" en "dunne
     * content" aanmerkte.
     */
    steps: [
      {
        title: "Intake",
        paragraphs: [
          "Het eerste gesprek gaat maar voor een klein deel over uw doel. Dat is meestal in twee zinnen verteld. De rest van de tijd gaat over wat eromheen zit: hoe uw week eruitziet, hoeveel u werkelijk slaapt, wat u eerder heeft geprobeerd en op welk moment dat strandde. Wat uw lichaam aan geschiedenis heeft, welke klachten terugkomen en wat u vroeger kon dat nu niet meer lukt.",
          "Dat laatste levert vaak de meeste informatie op. Iemand die drie keer eerder is begonnen en drie keer in dezelfde maand is gestopt, heeft geen nieuw schema nodig maar een andere opzet.",
        ],
      },
      {
        title: "Analyse",
        paragraphs: [
          "Voordat er een plan komt, wordt vastgelegd waar u staat. Dat gebeurt op vier vlakken: hoe u beweegt, wat u aankan, wat de uitgangswaarden zijn en wat uw context toelaat.",
          "Bewegingsanalyse laat zien welke oefeningen op dit moment verstandig zijn en welke variant het beste bij uw bouw past. Belastbaarheid bepaalt met hoeveel volume we beginnen, want beginnen op het niveau waar u over een half jaar wilt zijn is een bekende manier om er weer mee te stoppen. Uitgangswaarden zijn de getallen waar we later tegen afzetten. En de context, uw agenda dus, bepaalt hoeveel van dit alles realistisch is.",
        ],
      },
      {
        title: "Plan",
        paragraphs: [
          "Op basis daarvan komt er een programma met een opbouw over meerdere maanden. Daarin staat niet alleen wat u deze week doet, maar ook waar het naartoe werkt en wanneer de belasting omhoog gaat. Lichtere weken zijn vooraf ingepland.",
          "Waar het relevant is horen voeding en herstel bij hetzelfde plan. Iemand die vier keer per week traint en 1.400 kilocalorieën eet, heeft waarschijnlijk geen trainingsprobleem.",
        ],
      },
      {
        title: "Begeleiding",
        paragraphs: [
          "Iedere sessie doet u samen met uw trainer. Techniek wordt bijgestuurd op het moment dat het misgaat en niet achteraf, gewichten worden per set beoordeeld, en wanneer een oefening op die dag niet goed voelt wordt er ter plekke iets anders gekozen.",
          "Dat is het onderdeel dat niet te vervangen is door een app of een schema. Wat er in de sessie gebeurt bepaalt of het plan op papier ook daadwerkelijk wordt uitgevoerd.",
        ],
      },
      {
        title: "Meten",
        paragraphs: [
          "Op vaste momenten wordt vastgesteld wat er is veranderd. Trainingsgegevens laten zien of de belasting daadwerkelijk oploopt. Afhankelijk van uw doel komen daar metingen van lichaamssamenstelling of functionele testen bij.",
          "Dit is bewust een eigen stap. Zonder meting is vooruitgang een gevoel, en gevoel is precies waar mensen zich in vergissen: in een week met slechte slaap voelt een sessie zwaar terwijl de gewichten omhoog gingen.",
        ],
      },
      {
        title: "Bijsturen",
        paragraphs: [
          "De metingen bepalen wat er daarna gebeurt. Loopt het zoals verwacht, dan gaat het plan door. Gebeurt er te weinig, dan zoeken we uit waarom: te weinig prikkel, te weinig herstel, te weinig eten of te weinig uitgevoerd. Elk van die vier vraagt om een andere oplossing en dat onderscheid is het halve werk.",
          "Blijft een programma drie maanden ongewijzigd, dan is dat voor ons een teken dat er niet goed genoeg is gekeken.",
        ],
      },
    ],
    expect: {
      title: "Wat u kunt verwachten",
      body: [
        "De eerste afspraak is een gratis proefles van 60 minuten: een kort intakegesprek en daarna samen trainen. Vrijblijvend. U hoeft niets voor te bereiden, al helpt het als u weet hoe uw week er gemiddeld uitziet.",
        "Als blijkt dat REZA niet de juiste keuze voor u is, hoort u dat in dat gesprek. Iemand die vooral in een groep gedijt is hier op de verkeerde plek, en dat is beter om vooraf vast te stellen.",
      ],
    },
    ctaPrimary: "Plan uw gratis proefles",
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
{ grade: "A", label: "Hoog vertrouwen", description: "Meerdere consistente meta-analyses of een position stand. Voldoende basis voor een vaste keuze in de begeleiding." },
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
      newValue: "{count} toegevoegd op {date}",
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
      contextualCta: "Bespreek dit in uw gratis proefles",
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
      "Deze bibliotheek is geen bijlage. De inhoud bepaalt hoe programma's worden opgebouwd en waar de grenzen liggen van wat we durven beloven. Waar het bewijs sterk is, is de aanpak stellig. Waar het dun is, houden we ruimte voor het idee dat het anders kan liggen.",
    ctaPrimary: "Plan uw gratis proefles",
    ctaSecondary: "Bekijk de vijf pijlers",
  },
  strengthLog: {
    eyebrow: "REZA Strength Log",
    title: "Wat u vastlegt, kunt u beoordelen",
    lead: "Veel mensen overschatten hun eigen consistentie en onderschatten hoe geleidelijk vooruitgang gaat. Dat is geen karakterfout maar een geheugenkwestie: na acht weken weet u zelden nog precies met welk gewicht u in week twee begon. Strength Log lost dat op door het simpelweg vast te leggen.",
    sections: [
      {
        title: "Waarom dit meer is dan bijhouden",
        body: [
          "Een trainingslog is geen dagboek. Het is voor ons een van de belangrijkste middelen om vast te stellen of de aanpak werkt, en dat is een andere vraag dan of de training zwaar aanvoelde.",
          "Met een paar maanden aan gegevens ziet u dingen die in het moment onzichtbaar zijn. Of uw bovenlichaam sneller vooruitgaat dan uw benen. Of uw prestaties in de week na een reis terugvallen. Of de weken waarin u zich het slechtst voelde, de weken waren met de grootste sprong in belasting. En of een plateau van drie weken samenvalt met iets buiten de gym.",
          "Dat zijn precies de patronen waar bijsturing op gebaseerd wordt. Zonder gegevens is die bijsturing een inschatting. Met gegevens is het een beslissing.",
        ],
      },
      {
        title: "Onderdeel van de begeleiding",
        body: [
          "De log staat niet los van de rest. Wat erin komt is het uitgangspunt voor stap vijf en zes van de werkwijze: meten en bijsturen. Wat er in de sessie gebeurt wordt vastgelegd, en wat vastgelegd is bepaalt wat er de volgende periode verandert.",
        ],
      },
    ],
    closing: "Wilt u weten hoe Strength Log in uw traject past? Neem het mee in uw gratis proefles.",
    ctaPrimary: "Bespreek dit in uw gratis proefles",
    ctaSecondary: "Bekijk de werkwijze",
  },
  /*
   * Aankondiging van de REZA-app (4 september 2026, verzoek van Roberto:
   * dezelfde prominente aankondiging als op REZA Legal, hier onder het
   * kopje Strength Log). Alleen de lanceerdatum en de platformen; geen
   * functiebeloftes, want de contentregel voor deze site is dat
   * onbevestigde appfuncties niet als beschikbaar gepresenteerd worden.
   */
  appLaunch: {
    eyebrow: "De app",
    badge: "Lancering 1 januari 2027",
    title: "Strength Log komt op uw telefoon",
    lead: "De REZA-app wordt de plek waar u uw trainingen vastlegt en waar uw coach meekijkt. De app is in ontwikkeling en wordt voorbereid voor iOS en Android.",
    dateLabel: "Lanceerdatum",
    dateValue: "1 januari 2027",
    platformLabel: "Platformen",
    platformValue: "iOS en Android, in voorbereiding",
    statusLabel: "Status",
    statusValue: "In ontwikkeling",
    folioTitle: "REZA Strength Log",
    folioStatus: "Aangekondigd, nog niet beschikbaar",
    previewCaption: "Vooruitblik op het inlogscherm. Geen werkende app, geen echte gegevens.",
    disclaimer: "Er is nog niets te downloaden en er kan nog niet worden ingelogd. Wat u hier ziet is een vooruitblik op het inlogscherm, geen werkende app.",
    ctaPrimary: "Plan uw gratis proefles",
    ctaSecondary: "Lees over Strength Log",
    screen: {
      portal: "Begeleiding",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      passwordLabel: "Wachtwoord",
      show: "TONEN",
      signIn: "Inloggen",
      forgot: "Wachtwoord vergeten?",
      available: "Beschikbaar vanaf 1 januari 2027",
      preview: "Vooruitblik · nog niet in gebruik",
    },
  },
  /*
   * Maaltijdbriefing (productonderzoek 25-08-2026, "Idee 1 — kern, 30
   * dagen"): publieke landingspagina voor de functie, met een niet-
   * functionele demo. De echte upload-/analyseflow draait in de app
   * (reza-health-app, nieuwe route /voeding) — deze pagina legt uit,
   * toont een gefingeerd voorbeeld met watermerk, en verwijst door naar
   * een kennismaking. Geen kcal, geen diagnose, geen medisch oordeel in
   * de copy (H1/H4 uit het onderzoek: coaching, geen zorginstelling).
   */
  maaltijdbriefing: {
    meta: {
      title: "Maaltijdbriefing: voeding vastleggen met een foto",
      description:
        "U legt uw eetpatroon vast met een foto. Uw coach ziet daarin patronen en geeft persoonlijke vervolgacties. Geen calorieteller, geen chatbot.",
    },
    hero: {
      eyebrow: "Maaltijdbriefing",
      title: "Een foto van uw bord. Geen calorieteller.",
      lead: "U legt vast wat u eet. Uw coach ziet daarin patronen, niet een geïsoleerd getal, en koppelt dat aan uw training en herstel.",
    },
    status: "Demo · onderdeel van de begeleiding",
    uitleg: {
      title: "Hoe dit werkt",
      /** Korte kop per alinea; de alinea's zelf zijn ongewijzigd. */
      stepTitles: ["Vastleggen", "Een voorlopig voorstel", "Het patroon telt"],
      body: [
        "Bij een maaltijd die u wilt vastleggen maakt u een foto en een paar stempels: moment van de dag, waar u at, hoe vol u zat. Geen minutenlange registratie, geen weegschaal.",
        "Er verschijnt een voorlopig voorstel van wat er op het bord staat, met een onzekerheidsmarkering per onderdeel. Dat voorstel is geen meting en geen diagnose. Het is een aanzet voor het gesprek met uw coach, en uw eigen correctie telt zwaarder dan het voorstel.",
        "Na een aantal foto's ontstaat een patroon: een lunch die vaak klein uitvalt, een avondmaaltijd die laat is, weinig zichtbare eiwitbron. Dat patroon bepaalt de vervolgvraag, niet de losse foto.",
      ],
    },
    grenzen: {
      title: "Wat dit niet is",
      points: [
        "Geen calorieteller en geen macro's op de gram: er staat bewust geen groot getal centraal.",
        "Geen diagnose en geen medisch oordeel. Bij een medische aandoening of voedingsgerelateerde diagnose verwijst REZA door naar een diëtist of arts.",
        "Geen automatische chat naar u toe. Uw coach kiest zelf welke vraag wél bij u terechtkomt, en niets wordt automatisch verstuurd.",
      ],
    },
    demo: {
      title: "Zo ziet een briefing eruit",
      lead: "Een vaste, verzonnen voorbeeldmaaltijd: geen echte foto, geen persoonlijke gegevens, geen echte analyse.",
      watermark: "Demo, geen persoonlijk advies",
      componentsLabel: "Vermoedelijke onderdelen",
      components: [
        { label: "Eiwitbron", confidence: "Gemiddelde zekerheid" },
        { label: "Koolhydraatbron", confidence: "Hoge zekerheid" },
        { label: "Groente", confidence: "Lage zekerheid" },
      ],
      disclaimer: "Voorlopig voorstel · geen meting · geen diagnose.",
    },
    klantenOnly: {
      title: "Voor actieve klanten",
      body: "Het weekpatroon, de reactie van uw coach en de koppeling met uw training en herstel zijn onderdeel van de begeleiding en alleen beschikbaar voor klanten, niet in deze demo.",
    },
    cta: {
      title: "Bespreek dit in uw gratis proefles",
      lead: "Wilt u weten hoe de Maaltijdbriefing in uw traject past?",
      ctaPrimary: "Plan uw gratis proefles",
      ctaSecondary: "Bekijk de werkwijze",
    },
  },
  /*
   * Blogstructuur — nieuwe contentpijler naast de evidence library.
   * Bewust zonder verzonnen voorbeeldartikelen live (zelfde principe als
   * de evidence library: geen verzonnen onderzoeken, hier geen verzonnen
   * publicaties). Zie src/data/blog.ts voor het datamodel.
   */
  blog: {
    meta: {
      title: "Artikelen over training, voeding en herstel",
      description:
        "Artikelen van REZA Health & Performance over training, voeding, herstel en gedrag en gewoontes.",
    },
    hero: {
      eyebrow: "Artikelen",
      title: "Artikelen over training, voeding en herstel",
      lead: "Praktische duiding naast de onderzoeksbibliotheek, geschreven vanuit de begeleiding zelf.",
    },
    searchLabel: "Zoek in de artikelen",
    categoryLabel: "Categorie",
    authorLabel: "Auteur",
    publishedLabel: "Gepubliceerd",
    readLabel: "Lees het artikel",
    lastUpdated: "Structuur laatst bijgewerkt: 25 augustus 2026",
    emptyState: {
      title: "Nog geen artikelen gepubliceerd",
      body: "Er zijn nog geen artikelen in deze selectie gepubliceerd.",
    },
    searchPlaceholder: "Zoek op onderwerp…",
    filterAllLabel: "Alle categorieën",
    countLabel: "van",
    countSuffixSingular: "artikel",
    countSuffixPlural: "artikelen",
    noResults: "Geen artikelen gevonden voor deze zoekopdracht.",
    backToBlog: "Terug naar de artikelen",
    sourcesTitle: "Bronnen in de onderzoeksbibliotheek",
    extraSourcesTitle: "Aanvullende bronnen",
    limitationsTitle: "Beperkingen",
    generalDisclaimer:
      "Dit artikel is algemene educatie en vervangt geen persoonlijke diagnose of behandeling. Overleg bij klachten, een aandoening of medicatiegebruik eerst met uw huisarts of behandelaar.",
    relatedTitle: "Gerelateerde artikelen",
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
