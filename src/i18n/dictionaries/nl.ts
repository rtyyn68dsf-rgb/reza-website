import { errorCopy } from "../error-copy";

/**
 * Nederlandse content, primaire taal.
 *
 * Koerswijziging 11 november 2026 (besluit Roberto Djaló): REZA Health &
 * Performance geeft geen 1-op-1- of 1-op-2-training meer. De site is een
 * plek om te informeren, te inspireren en door te verwijzen:
 * - kennis: de onderzoeksbibliotheek (wekelijks aangevuld) en de artikelen
 *   (maandelijks), de bestemming van de Instagram-funnel;
 * - de REZA Strength Tracker, in ontwikkeling met REZA Legal en REZA AI
 *   Solutions, verwacht in de zomer van 2027;
 * - in het verschiet (2028): indoor high performance training, bewust zonder
 *   datum, naam of details;
 * - wie wil sporten: groepslessen bij Open Air Baarn en Open Air Amersfoort,
 *   persoonlijke begeleiding bij REZA Fit (adressen in src/data/partners.ts).
 * Waar de dienst-copy van vóór 11-11-2026 terechtkwam: CONTENT_MIGRATION_LEDGER.md.
 *
 * Vaste regel: geen verzonnen prijzen, testimonials, keurmerken of
 * onderzoeksclaims, en geen appfuncties of lanceerdetails die niet vaststaan.
 */
export const nl = {
  meta: {
    siteName: "REZA Health & Performance",
    defaultDescription:
      "Onderzoek en artikelen over kracht, gezondheid en prestatie, vertaald naar de praktijk en elke week aangevuld.",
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
    blog: "Artikelen",
    strengthTracker: "Strength Tracker",
    groepslessen: "Groepslessen",
    contact: "Contact",
    privacy: "Privacyverklaring",
    cookies: "Cookieverklaring",
    disclaimer: "Disclaimer",
    cookieSettings: "Cookie-instellingen",
    cta: "Lees de artikelen",
    menu: {
      descriptions: {
        onderzoeken: "Openbare bibliotheek met onderzoek, in gewone taal",
        strengthTracker: "De trainingsapp · verwacht in de zomer van 2027",
        groepslessen: "Buiten sporten in Baarn en Amersfoort",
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
    articlesLabel: "Artikelen",
    statusLabel: "Status",
  },
  home: {
    meta: {
      title: "Onderzoek en artikelen over kracht, gezondheid en prestatie | REZA",
      description:
        "Een openbare onderzoeksbibliotheek en artikelen over training, voeding en herstel, in gewone taal en elke week aangevuld. Plus de REZA Strength Tracker, verwacht in de zomer van 2027.",
    },
    /**
     * Hero (11-11-2026): binnen vijf seconden wat dit is (kennis, openbaar),
     * waarom het te vertrouwen is (bronnen, ook waar het bewijs ophoudt) en
     * waar u begint (de artikelen).
     */
    hero: {
      kicker: "Kennis over kracht, gezondheid en prestatie",
      title: "Wat werkt, waarom het werkt en waar het bewijs ophoudt.",
      lead: "REZA Health & Performance zoekt uit wat onderzoek zegt over training, voeding en herstel, en schrijft dat op in gewone taal. De onderzoeksbibliotheek en de artikelen zijn openbaar en groeien elke week.",
      ctaPrimary: "Lees de artikelen",
      ctaSecondary: "Bekijk de onderzoeksbibliotheek",
      facts: "Gratis te lezen · geen account nodig · elke maand een nieuw artikel",
      human: "Onder redactie van Roberto Djaló, oprichter van REZA.",
    },
    /**
     * Folio "Stand van REZA": wat er nu is en wat eraan komt, op één vel.
     * Bibliotheek en artikelen zijn live uit de data; app en groepslessen
     * zijn vaste feiten; het verschiet noemt alleen het jaar.
     */
    folio: {
      title: "Stand van REZA",
      status: "Live uit de data",
      libraryLabel: "Bibliotheek",
      libraryValue: "{count} publicaties, bijgewerkt op {date}",
      articlesLabel: "Artikelen",
      articlesValue: "{count} gepubliceerd, elke maand een nieuw",
      appLabel: "Strength Tracker",
      appValue: "In ontwikkeling, verwacht in de zomer van 2027",
      groupsLabel: "Groepslessen",
      groupsValue: "Buiten, in Baarn en Amersfoort",
      nextLabel: "In het verschiet",
      nextValue: "2028",
      footer: "Bibliotheek en artikelen tellen live mee bij elke update.",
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
      eyebrow: "Artikelen",
      title: "Nieuwste artikelen",
      lead: "Elke maand een artikel over een vraag uit de praktijk, gekoppeld aan de studies in de bibliotheek. Vaak begint het met een vraag die iemand stelt, op Instagram of na een les.",
      ctaLabel: "Alle artikelen",
    },
    app: {
      eyebrow: "In ontwikkeling",
      title: "REZA Strength Tracker",
      lead: "Een app waarin u uw trainingen vastlegt en ziet hoe uw kracht zich over maanden ontwikkelt. REZA Health & Performance bouwt de app samen met REZA Legal en REZA AI Solutions.",
      status: "Verwacht in de zomer van 2027",
      linkLabel: "Lees over de Strength Tracker",
    },
    groups: {
      eyebrow: "Samen sporten",
      title: "Liever zelf in beweging?",
      lead: "Roberto geeft groepslessen in de buitenlucht, bij Open Air Baarn en Open Air Amersfoort: onder begeleiding, in een groep die op u rekent. Zoekt u persoonlijke begeleiding, 1-op-1 of 1-op-2, dan kunt u terecht bij REZA Fit.",
      linkLabel: "Over de groepslessen",
      rezaFitLabel: "Naar REZA Fit",
    },
    /** Bewust vaag (besluit Roberto 11-11-2026): geen naam, geen datum, geen details. */
    next: {
      eyebrow: "In het verschiet",
      title: "Indoor high performance training",
      lead: "REZA Health & Performance bereidt iets nieuws voor op het gebied van high performance training, binnen. Meer daarover in 2028.",
      status: "Aangekondigd · 2028",
    },
  },
  /**
   * Contact (11-11-2026): geen formulier meer. Algemene vragen per e-mail;
   * wie wil sporten, gaat naar de groepslessen of naar REZA Fit.
   */
  contact: {
    meta: {
      title: "Contact | REZA Health & Performance",
      description:
        "Een vraag over een artikel, een onderzoek, de Strength Tracker of een samenwerking? Mail REZA Health & Performance.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Contact",
      lead: "Een vraag over een artikel of een onderzoek in de bibliotheek, een idee voor een samenwerking of interesse in de Strength Tracker? Stuur een e-mail. U krijgt een persoonlijk antwoord.",
      note: "REZA Health & Performance geeft zelf geen persoonlijke training meer. Wilt u sporten onder begeleiding, dan vindt u hieronder waar dat kan.",
    },
    /** Getoond aan bezoekers die van de uitslag van het Performance Profile komen (?bron=performance-profile). */
    profileNotice:
      "Dank u voor het invullen van uw Performance Profile. REZA Health & Performance geeft zelf geen persoonlijke training meer. Wilt u met uw uitslag aan de slag onder begeleiding? Kies hieronder: samen sporten in een groep, of persoonlijke begeleiding bij REZA Fit.",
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
        title: "1-op-1 of 1-op-2",
        description: "Persoonlijke begeleiding door gecertificeerde trainers bij REZA Fit.",
        linkLabel: "Naar REZA Fit",
      },
    },
  },
  overReza: {
    meta: {
      title: "Over REZA: van jurist naar ondernemer in de sport",
      description:
        "Wie achter REZA Health & Performance zit, waarom de kennis openbaar is en waar REZA naartoe gaat: de Strength Tracker en, in 2028, iets nieuws.",
    },
    eyebrow: "Over REZA",
    /** Kantlijn bij het verhaal: alleen feiten die vaststaan. */
    margin: [
      { label: "Oprichter", value: "Roberto Djaló" },
      { label: "Achtergrond", value: "Jurist, en ondernemer in de sport" },
      { label: "Rechtsvorm", value: "Eenmanszaak" },
      { label: "Vestiging", value: "Amersfoort" },
    ],
    title: "Waarom REZA bestaat",
    heroIntro:
      "Over training, voeding en herstel is geen gebrek aan meningen. Wat schaars is, is uitleg die laat zien waar een advies op rust en waar het bewijs ophoudt. REZA Health & Performance maakt die uitleg openbaar, in een onderzoeksbibliotheek en in artikelen die iedereen kan lezen.",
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
        "De kennis staat voorop. De onderzoeksbibliotheek wordt elke week aangevuld en elke maand verschijnt er een artikel. Iedereen kan het lezen, zonder account en zonder verkooppraatje. Waar het bewijs dun is, staat dat erbij.",
        "Daarnaast bouwt REZA Health & Performance aan de REZA Strength Tracker, een app om trainingen vast te leggen en vooruitgang te zien. Dat gebeurt samen met REZA Legal en REZA AI Solutions. De app wordt verwacht in de zomer van 2027.",
        "En er is meer in voorbereiding, op het gebied van indoor high performance training. Daarover volgt meer in 2028.",
        "Persoonlijke training geeft REZA Health & Performance zelf niet meer. Roberto staat wel elke week op de vloer, in de groepslessen van Open Air Baarn en Open Air Amersfoort. Voor 1-op-1- en 1-op-2-begeleiding verwijzen we naar REZA Fit.",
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
      body: "De beste manier om REZA te leren kennen, is lezen wat we schrijven. Begin bij de artikelen, of zoek in de bibliotheek een onderwerp dat u bezighoudt.",
      ctaPrimary: "Lees de artikelen",
      ctaSecondary: "Bekijk de onderzoeksbibliotheek",
    },
  },
  /**
   * Groepslessen (11-11-2026): Roberto's passie voor sport, de twee
   * Open Air-locaties en de doorverwijzing naar REZA Fit voor persoonlijke
   * begeleiding. Voordelen zonder verzonnen effectclaims: de ene
   * onderzoeksuitspraak is de eerder gereviewde formulering met bron
   * (Momma e.a. 2022); de rest is praktijkervaring en staat er ook zo.
   * Lestijden, prijzen en aanmelden staan bewust niet hier maar op de
   * websites van de locaties zelf.
   */
  groepslessen: {
    meta: {
      title: "Groepslessen buiten in Baarn en Amersfoort | REZA",
      description:
        "Sporten onder begeleiding, in een groep en in de buitenlucht: de groepslessen van Roberto Djaló bij Open Air Baarn en Open Air Amersfoort. Liever 1-op-1? Kijk bij REZA Fit.",
    },
    eyebrow: "Groepslessen",
    title: "Samen sporten, buiten en onder begeleiding",
    lead: "Sport is voor Roberto meer dan werk. Die liefde deelt hij het liefst buiten, in een groep waarin iedereen welkom is. Dat doet hij bij Open Air Baarn en Open Air Amersfoort. Wilt u op een laagdrempelige manier met hem trainen? Dan is een groepsles de plek om te beginnen.",
    formValue: "In een groep, buiten",
    locationsValue: "Baarn en Amersfoort",
    locations: {
      title: "Waar u kunt meedoen",
      note: "Lestijden, tarieven en aanmelden vindt u op de website van de locatie.",
      baarn: { place: "Baarn", linkLabel: "Naar Open Air Baarn" },
      amersfoort: { place: "Amersfoort", linkLabel: "Naar Open Air Amersfoort" },
    },
    community: {
      eyebrow: "Community",
      title: "Wilt u ergens bij horen?",
      body: [
        "Het meest onderschatte voordeel van een groepsles is niet de training zelf, maar de groep. U wordt verwacht. Bent u er een keer niet, dan valt dat op. Na een paar weken kent u de namen, en de namen kennen u.",
        "Dat maakt het verschil op de avonden dat u eigenlijk geen zin heeft. Motivatie schommelt; een afspraak met mensen die u kent, blijft staan.",
      ],
    },
    benefits: {
      title: "Waarom dit werkt",
      items: [
        {
          title: "Buiten sporten",
          body: "Buiten is er ruimte, daglicht en frisse lucht, en voelt een training minder als een verplichting binnen vier muren. Voor veel mensen is dat precies wat de drempel verlaagt om te beginnen, en om te blijven komen.",
        },
        {
          title: "Sporten op zich",
          body: "Uit bevolkingsonderzoek komt een samenhang tussen spierversterkende activiteit en een lager risico op ernstige aandoeningen. Dat is observationeel onderzoek, dus voorzichtigheid met oorzaak en gevolg is op zijn plaats, maar de richting is stabiel genoeg om regelmatig trainen serieus te nemen.",
        },
        {
          title: "Begeleiding",
          body: "Een trainer die meekijkt, ziet wat u zelf niet ziet: een knie die naar binnen valt, een gewicht dat te zwaar is of juist te licht. De oefening wordt aangepast aan wat u op dat moment aankunt, en er wordt bijgestuurd op het moment zelf in plaats van achteraf.",
        },
      ],
      sourcesLabel: "Bron",
      sources: [
        { label: "Momma e.a. 2022: spierversterkende activiteit en risico op ernstige aandoeningen", slug: "spierversterkende-activiteit-risico-ernstige-aandoeningen" },
      ],
    },
    personal: {
      eyebrow: "Persoonlijke begeleiding",
      title: "Liever 1-op-1 of 1-op-2?",
      body: "Wilt u meer persoonlijke begeleiding en een hogere lat? Bij REZA Fit staan gecertificeerde trainers voor u klaar, alleen of samen met iemand anders. Zij helpen u op een laagdrempelige manier fitter en sterker te worden en u beter te voelen, met een plan dat bij u past.",
      linkLabel: "Naar REZA Fit",
    },
    transparency:
      "Open Air Baarn, Open Air Amersfoort en REZA Fit zijn zelfstandige ondernemingen met een eigen aanbod, eigen tarieven en eigen voorwaarden. Aanmelden gaat via hun eigen website.",
    closing: "Nog niet zover? Lees eerst wat het onderzoek zegt.",
    ctaPrimary: "Lees de artikelen",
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
      /** Vervolgstap onder een studie (11-11-2026): verder lezen, of zelf gaan sporten. */
      contextualCta: "Lees de artikelen",
      contextualSecondary: "Zelf aan de slag? Bekijk de groepslessen",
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
    ctaPrimary: "Lees de artikelen",
    ctaSecondary: "Zelf aan de slag? Bekijk de groepslessen",
  },
  /**
   * REZA Strength Tracker (11-11-2026, was "Strength Log"; /strength-log
   * verwijst permanent door). Termijn: zomer 2027, zonder exacte datum.
   * Geen functiebeloftes buiten vastleggen en voortgang zien.
   */
  strengthTracker: {
    meta: {
      title: "REZA Strength Tracker: de trainingsapp, verwacht in de zomer van 2027",
      description:
        "De REZA Strength Tracker is een app om trainingen vast te leggen en vooruitgang te zien. In ontwikkeling met REZA Legal en REZA AI Solutions, verwacht in de zomer van 2027.",
    },
    eyebrow: "REZA Strength Tracker",
    title: "Wat u vastlegt, kunt u beoordelen",
    lead: "Veel mensen overschatten hun eigen consistentie en onderschatten hoe geleidelijk vooruitgang gaat. Dat is geen karakterfout maar een geheugenkwestie: na acht weken weet u zelden nog precies met welk gewicht u in week twee begon. De Strength Tracker wordt gemaakt om dat op te lossen, door het simpelweg vast te leggen.",
    sections: [
      {
        title: "Waarom dit meer is dan bijhouden",
        body: [
          "Een trainingslog is geen dagboek. Het is een van de beste middelen om vast te stellen of een aanpak werkt, en dat is een andere vraag dan of de training zwaar aanvoelde.",
          "Met een paar maanden aan gegevens ziet u dingen die in het moment onzichtbaar zijn. Of uw bovenlichaam sneller vooruitgaat dan uw benen. Of uw prestaties in de week na een reis terugvallen. Of de weken waarin u zich het slechtst voelde, de weken waren met de grootste sprong in belasting. En of een plateau van drie weken samenvalt met iets buiten de gym.",
          "Dat zijn precies de patronen waarop u een programma bijstuurt. Zonder gegevens is die bijsturing een inschatting. Met gegevens is het een beslissing.",
        ],
      },
      {
        title: "Wie eraan bouwt",
        body: [
          "REZA Health & Performance ontwikkelt de Strength Tracker samen met REZA Legal en REZA AI Solutions. De app wordt voorbereid voor iOS en Android en wordt verwacht in de zomer van 2027.",
          "Tot die tijd is er niets te downloaden. Wilt u het bouwproces van dichtbij volgen? Zet uzelf op de wachtlijst, onderaan deze pagina.",
        ],
      },
    ],
    closing: "Tot de app er is: in de bibliotheek leest u wat onderzoek zegt over progressie, trainingsvolume en herstel.",
    ctaPrimary: "Bekijk de onderzoeksbibliotheek",
    ctaSecondary: "Lees de artikelen",
  },
  /*
   * Aankondiging van de app (statusfolio en vooruitblik op het inlogscherm).
   * Alleen de termijn en de platformen; geen storelinks en geen functies die
   * nog niet vaststaan.
   */
  appLaunch: {
    eyebrow: "De app",
    title: "De Strength Tracker komt op uw telefoon",
    lead: "De app wordt de plek waar u uw trainingen vastlegt en uw voortgang ziet. Hij is in ontwikkeling en wordt voorbereid voor iOS en Android.",
    dateLabel: "Verwacht",
    dateValue: "Zomer 2027",
    platformLabel: "Platformen",
    platformValue: "iOS en Android, in voorbereiding",
    statusLabel: "Status",
    statusValue: "In ontwikkeling",
    folioTitle: "REZA Strength Tracker",
    folioStatus: "Aangekondigd, nog niet beschikbaar",
    previewCaption: "Vooruitblik op het inlogscherm. Geen werkende app, geen echte gegevens.",
    disclaimer: "Er is nog niets te downloaden en er kan nog niet worden ingelogd. Wat u hier ziet is een vooruitblik op het inlogscherm, geen werkende app.",
    screen: {
      portal: "Strength Tracker",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@voorbeeld.nl",
      passwordLabel: "Wachtwoord",
      show: "TONEN",
      signIn: "Inloggen",
      forgot: "Wachtwoord vergeten?",
      available: "Verwacht in de zomer van 2027",
      preview: "Vooruitblik · nog niet in gebruik",
    },
  },
  /**
   * Wachtlijsten (11-11-2026): updates over het bouwproces van de Strength
   * Tracker, en over de verrassing van 2028. Toestemming via een los, niet
   * vooraf aangevinkt vakje; logica in src/lib/waitlist*.ts.
   */
  waitlist: {
    firstNameLabel: "Voornaam",
    optionalLabel: "optioneel",
    emailLabel: "E-mailadres",
    emailPlaceholder: "naam@voorbeeld.nl",
    submitting: "Bezig met aanmelden…",
    privacyNote: "We gebruiken uw e-mailadres alleen voor deze updates en delen het met niemand. Afmelden kan altijd, met één antwoord op een update.",
    privacyLinkLabel: "Privacyverklaring",
    successTitle: "U staat op de lijst.",
    confirmationSent: "Er is een bevestiging onderweg naar uw inbox. Ziet u die niet, kijk dan ook bij ongewenste e-mail.",
    confirmationFailed: "Uw aanmelding is binnen, maar de bevestigingsmail kon niet worden verstuurd.",
    errors: {
      required: "Vul uw e-mailadres in.",
      invalidEmail: "Vul een geldig e-mailadres in.",
      tooLong: "Dit veld is te lang.",
      consent: "Vink het vakje aan als u de updates wilt ontvangen.",
      rateLimited: "U heeft zich zojuist al aangemeld. Probeert u het later nog eens.",
      sendFailed: "Aanmelden lukte nu niet. Probeer het later opnieuw, of mail naar info@rezahealthandperformance.nl.",
    },
    app: {
      eyebrow: "Wachtlijst",
      title: "Kijk mee terwijl we bouwen",
      lead: "De Strength Tracker wordt gebouwd door REZA Health & Performance, samen met REZA Legal en REZA AI Solutions. Op de wachtlijst kijkt u mee achter de schermen: periodiek een update over nieuwe features, de keuzes die we maken en sneak peeks van wat eraan komt. En u hoort het als eerste wanneer de app live gaat.",
      consent: "Ja, houd mij periodiek op de hoogte van de ontwikkeling van de REZA Strength Tracker.",
      submit: "Zet mij op de wachtlijst",
      successBody: "U krijgt periodiek een update over het bouwproces, en bericht zodra de app live gaat.",
    },
    horizon: {
      eyebrow: "Wachtlijst",
      title: "Als eerste weten wat er komt",
      lead: "Wat er in 2028 gebeurt, houden we nog even voor ons. Behalve voor wie op de lijst staat: u hoort als eerste wat het wordt, waar en wanneer.",
      consent: "Ja, houd mij op de hoogte van wat REZA Health & Performance voor 2028 voorbereidt.",
      submit: "Houd mij op de hoogte",
      successBody: "U hoort het als eerste zodra we er meer over kunnen vertellen.",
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
      lead: "Praktische duiding naast de onderzoeksbibliotheek, geschreven vanuit de praktijk. Elke maand een nieuw artikel.",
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
