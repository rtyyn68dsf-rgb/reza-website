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
    /**
     * Locatie- en contactgegevens (Masterdocument V2, 14-08-2026,
     * §3 "Locatie & hybride model"). Vestigingsplaats is Amersfoort;
     * REZA opereert provinciebreed vanuit Utrecht met buitentraining in
     * Baarn, Amersfoort en Utrecht, plus sportscholen/aan huis/op het
     * werk/online. Bewust géén vermelding van "Open Air" (Masterdocument
     * §3/§11: strikt gescheiden onderneming, geen kruisverwijzingen).
     */
    contactTitle: "Contact & locatie",
    locationLine: "Amersfoort · provincie Utrecht — training in Baarn, Amersfoort en Utrecht, aan huis, op het werk of online.",
    phoneLabel: "06 50 90 90 79",
    phoneHref: "tel:+31650909079",
    email: "info@rezahealthandperformance.nl",
    whatsappLabel: "WhatsApp",
    whatsappHref: "https://wa.me/31650909079",
  },
  a11y: {
    skipToContent: "Ga direct naar de inhoud",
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
    /**
     * Plaatsnaam toegevoegd aan title/description (klantreview 14-08-2026,
     * punt P2 "Titles missen plaatsnaam" + Masterdocument V2 §18 "Lokale
     * SEO": REZA wil gevonden worden op "personal trainer Baarn" en
     * vergelijkbare termen, met een provinciebrede ambitie erbovenop.
     */
    meta: {
      title: "Personal training Baarn & Amersfoort | REZA Health & Performance",
      description:
        "Individuele begeleiding in kracht, gezondheid en herstel, in Baarn, Amersfoort en de provincie Utrecht — of online. Vijf pijlers, een persoonlijk plan en een werkwijze die u kunt navragen. Uitsluitend 1-op-1 en 1-op-2.",
    },
    hero: {
      eyebrow: "REZA Health & Performance",
      /**
       * Was "Perfectie in begeleiding." — een onbewijsbare superlatief,
       * precies het type claim dat de rest van de site (evidence library,
       * expliciete grenzen bij medische/psychische klachten) juist afwijst.
       * Vervangen door een concrete, verdedigbare belofte die aansluit bij
       * `home.science.title` en de meta-description hieronder (klantreview,
       * 14-08-2026, punt P1-10).
       */
      title: "Begeleiding waarvan u elke keuze kunt navragen.",
      titleAccent: "Voor u. Voor wie op u rekent.",
      lead: "Individuele begeleiding in kracht, gezondheid en herstel. Uitsluitend 1-op-1 of 1-op-2, altijd op basis van uw uitgangspunt en niet op basis van een schema dat toevallig voorhanden was.",
      ctaPrimary: "Plan een kennismaking",
      ctaSecondary: "Bekijk de werkwijze",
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
          description: "Techniek, belasting en opbouw. Wat u traint en hoe zwaar volgt uit wat uw lichaam nu aankan.",
        },
        {
          title: "Voeding",
          description: "Energie-inname, eiwit en kwaliteit, vertaald naar wat u werkelijk eet op een doordeweekse dinsdag.",
        },
        {
          title: "Mentale coaching",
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
      linkLabel: "Bekijk de vijf pijlers",
    },
    /** Voorheen "approach" (vier pijlers als begeleidingsvorm); nu de begeleidingsvorm los van de vijf inhoudelijke pijlers, conform het besluit in content-pack/02. */
    vorm: {
      eyebrow: "Hoe wij werken",
      title: "Alleen 1-op-1 en 1-op-2",
      lead: "REZA biedt geen groepslessen en geen small-group training. Dat is een bewuste beperking. Bij meer dan twee mensen kan een trainer niet meer per herhaling zien wat er gebeurt, en dan wordt corrigeren gokken.",
      items: [
        {
          title: "1-op-1",
          description: "Volledige aandacht. Het programma, het tempo en de correcties zijn van u alleen.",
        },
        {
          title: "1-op-2",
          description: "Samen trainen met een partner, vriend of familielid. Twee programma's, één sessie, dezelfde mate van toezicht.",
        },
      ],
      /**
       * Locatieflexibiliteit als USP (Masterdocument V2, §4). Bewust een
       * losse regel onder de 1-op-1/1-op-2-kaarten in plaats van een
       * derde kaart: dit gaat over waar/wanneer, niet over groepsgrootte.
       */
      flexibilityNote:
        "En dat kan waar en wanneer het u uitkomt: buiten in Baarn, Amersfoort of Utrecht, bij u thuis, op het werk, bij een sportschool naar keuze of online. Uw agenda verandert door de jaren heen — de manier waarop u traint, verandert mee.",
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
    research: {
      eyebrow: "Evidence library",
      title: "Onze bronnen staan online, met link",
      lead: "REZA houdt een openbare bibliotheek bij van onderzoek dat de begeleiding onderbouwt. Per studie staat er wat er onderzocht is, hoe zwaar het bewijs weegt en wat het betekent voor de praktijk. Inclusief de studies die iets anders laten zien dan verwacht, want die zeggen vaak meer dan de bevestigende.",
      ctaLabel: "Bekijk de evidence library",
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
        { title: "Bijsturen", description: "Blijkt iets niet te werken, dan verandert het. Een programma dat twaalf weken onaangeroerd blijft is een programma dat niemand heeft bekeken." },
      ],
      ctaLabel: "Bekijk de volledige werkwijze",
    },
    /**
     * Voorheen "family" met de letterverklaring van de naam REZA — die
     * stond woordelijk ook al op Over REZA. Deze sectie vertelt nu het
     * verhaal achter de begeleiding (Roberto) in plaats van de naam voor
     * de tweede keer uit te leggen; de naamverklaring staat voortaan
     * uitsluitend op Over REZA.
     */
    /**
     * Echte achtergrond van Roberto (Masterdocument V2, 14-08-2026, §5
     * "Roberto als gezicht") — voorheen bewust generiek gehouden omdat dit
     * feit ontbrak (zie eerdere versie van deze code-comment/audit
     * 12-08-2026, "Over REZA mist het persoonlijke achtergrondverhaal").
     */
    achterReza: {
      eyebrow: "Achter REZA",
      title: "Waarom deze begeleiding zo precies is",
      body: [
        "Roberto is tweeëndertig. Hij studeerde rechtsgeleerdheid, met een basis in recht en ICT, en werkte enkele jaren op kantoor. In die periode verloor hij zelf ongeveer vijfenvijftig kilo — een traject dat liet zien waar zijn belangstelling werkelijk lag: niet op kantoor, maar in sport, onderzoek en de vraag waarom mensen wel of niet volhouden. Inmiddels werkt hij ongeveer vijf jaar in de sport, met praktijkervaring bij zowel lokale als grotere sportscholen.",
        "Zijn juridische achtergrond leverde een manier van denken op die is blijven hangen: eerst onderzoeken, dan pas argumenteren en uitvoeren, en daarna kijken naar wat de output werkelijk laat zien. Een standpunt zonder onderbouwing houdt geen stand, en dat geldt voor een trainingsprogramma net zo goed als voor een rechtszaak. Het is de reden dat u bij REZA altijd mag vragen waarom iets in uw programma staat, en dat u een antwoord krijgt dat verder gaat dan ervaring alleen.",
      ],
      values: [
        { title: "Krachtig", description: "Fysiek en mentaal sterker, op uw tempo." },
        { title: "Prestatiegericht", description: "Resultaat dat u merkt in uw dagelijks leven." },
        { title: "Familie", description: "Gezondheid die ook de mensen om u heen ten goede komt." },
        { title: "Gezondheid", description: "Duurzame vitaliteit, geen snelle oplossing." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
      linkLabel: "Lees meer over REZA",
    },
    cta: {
      title: "Begin met een gesprek",
      lead: "Een kennismaking kost niets en verplicht u tot niets. We bespreken waar u nu staat, wat u wilt bereiken en of REZA daarvoor de juiste keuze is. Als dat niet zo is, zeggen we dat.",
      ctaPrimary: "Plan een kennismaking",
      ctaSecondary: "Bekijk de onderzoeken",
    },
  },
  contact: {
    /** Plaatsnaam in title/description, zelfde reden als `home.meta` hierboven. */
    meta: {
      title: "Contact & locatie in Baarn en Amersfoort",
      description:
        "Plan een vrijblijvende kennismaking. Training in Baarn, Amersfoort en de provincie Utrecht, aan huis, op het werk of online.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Een kennismaking begint met een gesprek",
      lead: "Vertel kort wie u bent en waar u naartoe wilt. We nemen persoonlijk contact op om een moment af te stemmen dat u uitkomt.",
    },
    /**
     * Locatie- en contactgegevens direct op de contactpagina, niet
     * alleen in de footer (klantreview 14-08-2026, punt P0-1; gegevens
     * uit Masterdocument V2 §3).
     */
    locationTitle: "Waar",
    locationBody:
      "REZA opereert provinciebreed vanuit Utrecht, met vaste buitenlocaties in Baarn, Amersfoort en Utrecht. Daarnaast is training mogelijk bij een sportschool naar keuze, bij u thuis, op het werk of online.",
    reassurance: {
      title: "Wat u kunt verwachten",
      points: [
        {
          title: "Persoonlijke reactie",
          description: "U krijgt bericht van Roberto zelf, niet van een geautomatiseerd systeem. We stemmen samen een moment af dat u uitkomt.",
        },
        {
          title: "Een kort, vrijblijvend gesprek",
          description: "We bespreken uw situatie, uw doel en wat er nodig is om daar te komen.",
        },
        {
          title: "Geen verkooppraatje",
          description: "Als REZA niet de juiste keuze voor u is, zeggen we dat in dit gesprek.",
        },
      ],
    },
    /**
     * Concrete klantreis (Masterdocument V2 §7 "Intake & klantreis"),
     * ingekort voor op de pagina. Vervangt niet `reassurance` maar staat
     * ernaast — dat blijft de geruststelling, dit is de concrete route.
     */
    journey: {
      title: "Zo verloopt het eerste contact",
      steps: [
        { title: "Korte aanvraag", description: "Naam, telefoonnummer, e-mailadres, leeftijd en uw doel — twee minuten werk." },
        { title: "Belmoment", description: "U kiest zelf een moment dat u uitkomt." },
        { title: "Kennismaking", description: "Roberto bespreekt uw doel en legt kort uit hoe REZA daarbij kan helpen." },
        { title: "Fysieke afspraak", description: "Een intake mét training, om u en de mogelijkheden echt te leren kennen." },
        { title: "Analyse", description: "Roberto trekt zich terug en bepaalt wat een passend plan kan zijn." },
        { title: "Concreet voorstel", description: "U krijgt een passend voorstel en beslist zelf of het een match is." },
      ],
    },
    form: {
      name: "Naam",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      /** Masterdocument V2 §7/§21: "kort formulier" met leeftijd erbij. */
      age: "Leeftijd",
      optionalLabel: "optioneel",
      interest: "Waar wilt u het over hebben?",
      interestPlaceholder: "Kies wat het dichtst in de buurt komt",
      interestOptions: {
        pt1op1: "Personal Training 1-op-1",
        pt1op2: "Personal Training 1-op-2",
        voeding: "Voedingsbegeleiding",
        mentaal: "Mentale coaching",
        herstel: "Prestatie & herstel",
        anders: "Anders",
        weetNogNiet: "Ik weet het nog niet",
      },
      message: "Waar staat u nu?",
      messagePlaceholder: "Een paar zinnen is genoeg. Wat u nu doet, wat u wilt bereiken en wat tot nu toe niet lukte.",
      consent:
        "Ik ga ermee akkoord dat REZA Health & Performance deze gegevens gebruikt om contact met mij op te nemen naar aanleiding van dit bericht.",
      submit: "Verstuur bericht",
      submitting: "Bezig met versturen…",
      successTitle: "Uw bericht is verstuurd.",
      successBody: "We nemen persoonlijk contact met u op om een moment af te stemmen.",
      errors: {
        required: "Dit veld is verplicht.",
        invalidEmail: "Vul een geldig e-mailadres in.",
        tooShort: "Dit veld is nog te kort.",
        tooLong: "Dit veld is te lang.",
        invalidPhone: "Vul een geldig telefoonnummer in.",
        invalidAge: "Vul een geldige leeftijd in.",
        rateLimited: "U heeft recent al een bericht verstuurd. Probeert u het over enkele minuten opnieuw.",
        sendFailed: "Er ging iets mis bij het versturen. Probeert u het later nogmaals.",
      },
    },
  },
  overReza: {
    eyebrow: "Over REZA",
    title: "Waarom REZA bestaat",
    heroIntro:
      "De fitnessbranche heeft geen tekort aan aanbod. Wat schaars is, is begeleiding waarbij iemand kan uitleggen waarom uw programma eruitziet zoals het eruitziet. REZA is opgezet om dat verschil te maken, en dat betekent dat we bewust minder mensen begeleiden dan mogelijk zou zijn.",
    /**
     * Echte achtergrond van Roberto (Masterdocument V2, 14-08-2026, §5
     * "Roberto als gezicht") — vervangt de eerdere, bewust generieke
     * versie (het feit ontbrak, zie audit 12-08-2026: "Over REZA mist het
     * persoonlijke achtergrondverhaal").
     */
    achtergrond: {
      title: "Van rechtenstudie naar de sportschoolvloer",
      body: [
        "Roberto is tweeëndertig. Hij studeerde rechtsgeleerdheid, met een basis in recht en ICT, en werkte enkele jaren op kantoor. In die periode verloor hij zelf ongeveer vijfenvijftig kilo. Dat traject liet hem zien waar zijn belangstelling werkelijk lag: niet op kantoor, maar in sport, onderzoek en de vraag waarom mensen wel of niet volhouden. Inmiddels werkt hij ongeveer vijf jaar in de sport.",
        "In dat vak leert u iets af: het idee dat een sterke overtuiging voldoende is. Een standpunt zonder onderbouwing houdt geen stand, en wie een zwak argument laat passeren omdat het goed klinkt, komt daar altijd op terug. Die manier van denken — eerst onderzoeken, dan pas argumenteren en uitvoeren, en daarna kijken naar wat de output werkelijk laat zien — is meegegaan naar het werk dat hem meer trok.",
        "REZA is ontstaan op het punt waar die twee dingen samenkomen. Sportwetenschappelijke kennis zegt wat waarschijnlijk werkt. Praktijkervaring zegt wat iemand werkelijk gaat doen. Een goed programma houdt rekening met allebei.",
      ],
    },
    /** Kwalificaties expliciet benoemd (klantreview 14-08-2026, punt P0-5). */
    kwalificaties: {
      title: "Wat daaronder ligt",
      body: [
        "De praktijkbasis: Fitness A en B, bewegingswetenschap op hbo-niveau, en jarenlange praktijkervaring bij zowel lokale als grotere sportscholen. Daar bovenop de universitaire rechtenstudie die de onderbouwende manier van werken oplevert. Er zijn aanvullende certificaten, maar die zijn niet de kern van wat REZA onderscheidt — dat is de combinatie van onderbouwing en dagelijks werk met mensen op de vloer.",
      ],
    },
    watDatBetekent: {
      title: "Wat u hiervan merkt",
      body: [
        "Vragen worden beantwoord. Als u wilt weten waarom u vier sets doet en niet zes, of waarom uw eiwitinname op een bepaald getal ligt, dan krijgt u het antwoord en waar het vandaan komt. Waar het bewijs dun is, hoort u dat ook. Zekerheid voorspiegelen die er niet is, is de snelste manier om vertrouwen te verliezen.",
        "Verder wordt er weinig aangenomen. Voortgang wordt vastgelegd, niet ingeschat. Blijkt na zes weken dat de aanname niet klopte, dan verandert het plan. Dat is geen koerswijziging maar de bedoeling van meten.",
      ],
    },
    /**
     * "Waarom REZA?" (Masterdocument V2 §6) — Roberto's betrokkenheid als
     * onderscheidend punt, zonder resultaatgarantie te beloven (bewuste
     * keuze uit het masterdocument).
     */
    betrokkenheid: {
      title: "Geen los trainingsuurtje",
      body: [
        "Roberto heeft inmiddels meer dan honderd mensen persoonlijk begeleid. Dat aantal is niet het punt — de betrokkenheid wel: hij denkt actief mee over training, voeding, planning en al het andere dat nodig is om een doel haalbaar te maken. Geen trainer die er om vijf uur een streep onder zet, maar iemand die wil dat het traject daadwerkelijk slaagt.",
        "Een formele resultaatgarantie geeft REZA bewust niet. Wat er wel is: resultaten die aantoonbaar zijn — in gemeten gegevens, in wat u zelf in uw dagelijks functioneren merkt, en in wat de mensen om u heen zien.",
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
        { title: "Gezondheid", description: "Duurzame vitaliteit, geen quick fix." },
        { title: "Wetenschap", description: "Onderbouwd, niet aangenomen." },
      ],
    },
    slot: {
      body: "De beste manier om te beoordelen of dit bij u past, is de werkwijze bekijken. Daar staat stap voor stap wat er gebeurt vanaf het eerste gesprek.",
      ctaPrimary: "Bekijk de werkwijze",
      ctaSecondary: "Plan een kennismaking",
    },
  },
  begeleiding: {
    eyebrow: "Begeleiding & diensten",
    title: "Vijf pijlers, één plan",
    lead: "U komt binnen met één vraag. Sterker worden, afvallen, van een terugkerende klacht af, weer kunnen wat u vroeger kon. Dat wordt het uitgangspunt, maar het blijft er zelden bij: wie beter wil trainen loopt binnen een paar weken tegen herstel aan, en wie beter wil eten merkt dat dit vooral een kwestie van planning is. Daarom worden deze vijf gebieden samen bekeken.",
    /**
     * Medische positionering (Masterdocument V2 §7, expliciet als P0
     * genoemd). Zelfde patroon als de bestaande "Grens:"-alinea's per
     * dienst hieronder, maar dan als algemene, sitebrede afbakening.
     */
    medischeGrens:
      "REZA behandelt geen medische aandoeningen. Binnen de grenzen van de eigen deskundigheid helpt REZA wel met bewegen — bijvoorbeeld naast of onder medische begeleiding.",
    services: [
      {
        title: "Training & beweging",
        paragraphs: [
          "Hard trainen is het makkelijke deel. De vraag is wat u traint, hoe zwaar, hoe vaak en waarom precies zo. Daar zit het verschil tussen vooruitgang en drie jaar hetzelfde gewicht tillen.",
          "Het begint bij de beweging zelf. Hoe een oefening wordt uitgevoerd bepaalt welke spieren het werk doen en welke gewrichten de belasting krijgen. Twee mensen die dezelfde squat doen, belasten hun heup en knie totaal verschillend, afhankelijk van beenlengte, enkelmobiliteit en de manier waarop ze de beweging aansturen. Bij REZA wordt daarom eerst gekeken hoe u beweegt, voordat er iets aan gewicht wordt toegevoegd. Techniek is geen inleiding op de training. Het is de training.",
          "Daarna komt de opbouw. Spieren en pezen worden sterker doordat ze een prikkel krijgen die net iets zwaarder is dan wat ze gewend zijn, en daarna de tijd krijgen om zich aan te passen. Blijft die prikkel gelijk, dan stopt de aanpassing. Wordt hij te snel te groot, dan loopt u tegen overbelasting aan. Progressieve overload is de kunst om dat verschil steeds precies goed te houden. Dat kan door meer gewicht, maar even goed door meer herhalingen, een extra set, betere uitvoering of minder rust.",
          "Hoeveel training u nodig heeft is een vraag met een antwoord dat per persoon verschilt. Uit onderzoek naar trainingsvolume komt een duidelijk beeld: meer wekelijkse sets leveren gemiddeld meer spiergroei op, maar die relatie vlakt af en er is een punt waarop extra werk vooral extra herstel kost. Waar dat punt bij u ligt hangt af van uw trainingsjaren, leeftijd, slaap, stress en hoeveel u verder op een dag doet. Voor de meeste mensen met een drukke baan ligt het optimum lager dan ze zelf denken, en de winst zit in betere sessies in plaats van meer sessies.",
          "Intensiteit werkt op dezelfde manier. Trainen tot het punt waarop een herhaling niet meer lukt is niet nodig voor kracht of spiergroei, en de literatuur is daar redelijk consistent over. Wat wel nodig is, is dat u in de buurt komt van dat punt: een set met vier herhalingen in reserve doet aantoonbaar minder dan een set met één of twee. Elke week alles tot het uiterste doen kost meer herstel dan het oplevert.",
          "Dat alles wordt vertaald naar een programma met een richting. Wat u in week twaalf doet volgt uit wat er in week één gebeurde, en niet uit een sjabloon dat toevallig beschikbaar was.",
        ],
      },
      {
        title: "Voeding",
        paragraphs: [
          "De meeste voedingsadviezen op internet zijn niet fout. Ze zijn alleen niet van u. \"Eet gezond\" en \"drink meer water\" zeggen niets over hoeveel u nodig heeft, wanneer, en wat er moet gebeuren in een week met drie zakendiners.",
          "Voedingsbegeleiding bij REZA begint bij twee getallen. Hoeveel energie u binnenkrijgt ten opzichte van wat u verbruikt, en hoeveel eiwit u eet. Die twee bepalen samen het grootste deel van wat er met uw lichaamssamenstelling gebeurt. Wilt u afvallen met behoud van spiermassa, dan is een tekort nodig dat groot genoeg is om iets te doen en klein genoeg om uw training niet te ondermijnen. Uit onderzoek blijkt dat een fors energietekort de opbouw van spiermassa aantoonbaar remt, terwijl krachttoename vaak beter overeind blijft. Dat is een reden om een tekort met beleid te kiezen in plaats van zo groot mogelijk.",
          "Eiwit is de tweede knop. De literatuur is hier ongewoon consistent: bij mensen die krachttraining doen levert extra eiwit een kleine maar reële winst op in kracht en vetvrije massa, met een punt waarboven meer nauwelijks iets toevoegt. Dat punt ligt hoger dan de gemiddelde Nederlander haalt en lager dan de fitnessindustrie suggereert. Voor mensen boven de vijftig is er bovendien reden om er wat scherper op te letten, omdat de spieropbouw met de jaren minder gevoelig wordt voor dezelfde hoeveelheid.",
          "Daarna komt de kwaliteit van wat u eet, en dat is meer dan een gezondheidskwestie. Voedingsmiddelen met veel vezels, water en volume houden u langer verzadigd bij dezelfde hoeveelheid energie. Wie dat goed regelt heeft minder wilskracht nodig, en wilskracht is nu eenmaal het onderdeel dat als eerste opraakt.",
          "Wat er niet gebeurt: geen verboden producten, geen maaltijdschema's tot op de gram, geen adviezen die alleen werken in een week zonder verjaardagen. Wat wel gebeurt is dat we uitzoeken wat u werkelijk eet, waar de ruimte zit, en welke twee of drie aanpassingen het meeste opleveren voor de minste moeite.",
          "Grens: REZA geeft voedingsbegeleiding binnen sport en gezondheid. Bij een medische aandoening, een voedingsgerelateerde diagnose of medicatie die aanpassingen vereist, verwijst REZA door naar een diëtist of arts. Dat is geen formaliteit maar een grens die we bewaken.",
        ],
      },
      {
        title: "Mentale coaching",
        paragraphs: [
          "Bijna niemand haakt af omdat het programma verkeerd was. Mensen haken af in week zeven, na een drukke periode, wanneer twee gemiste sessies veranderen in een gemiste maand. Daar richt dit onderdeel zich op.",
          "Motivatie is daarbij het minst bruikbare aangrijpingspunt. Motivatie schommelt met slaap, werkdruk en het weer, en wie zijn training daarvan afhankelijk maakt traint precies op de dagen dat het toch al makkelijk was. Wat wel houdbaar is, zijn afspraken die zo klein en zo vast zijn dat ze geen beslissing meer vergen. Onderzoek naar gewoontevorming laat zien dat gedrag beter beklijft wanneer het aan een vast moment of een bestaande routine wordt gekoppeld dan wanneer het van een voornemen afhangt.",
          "Vervolgens gaat het over consistentie in plaats van perfectie. Iemand die 80 procent van zijn sessies haalt over twee jaar komt verder dan iemand die drie maanden alles perfect doet en dan stopt. Dat betekent concreet: een plan met een minimumversie voor drukke weken, vooraf bedacht in plaats van geïmproviseerd op het moment dat het misgaat.",
          "Verder gaat het over hoe u met belasting omgaat. Een periode waarin het zwaarder gaat is normaal en hoort erbij, maar het onderscheid tussen gezonde vermoeidheid en een signaal om terug te schakelen is er een dat de meeste mensen niet zelf maken. Dat is precies iets waar een buitenstaander die uw gegevens bijhoudt het verschil maakt.",
          "Grens: dit is coaching gericht op gedrag, gewoontes en consistentie. Het is geen psychologische behandeling en het vervangt die ook niet. Bij klachten die daarom vragen, verwijst REZA door.",
        ],
      },
      {
        title: "Prestatie",
        paragraphs: [
          "Prestatie betekent hier niet dat u ergens aan de start moet verschijnen. Het gaat over wat uw lichaam op een gewone dag kan: een trap op zonder erover na te denken, een koffer in het bagagerek, een lange werkdag zonder dat de avond verloren is.",
          "Kracht is daarbij de meest bruikbare graadmeter, en niet alleen omdat het meetbaar is. Uit bevolkingsonderzoek komt een consistent verband tussen spierversterkende activiteit en een lager risico op ernstige aandoeningen, en tussen knijpkracht en algemene gezondheidsuitkomsten bij ouderen. Dat zijn observationele gegevens, dus voorzichtigheid met oorzaak en gevolg is op zijn plaats. Maar de richting is stabiel genoeg om kracht serieus te nemen als iets dat verder reikt dan de gym.",
          "Wat er gemeten wordt hangt af van uw doel. Meestal komt daar een combinatie uit van belastbaarheid in de belangrijkste oefeningen, lichaamssamenstelling en enkele functionele testen. Die getallen zijn geen doel op zich. Ze zijn het middel om vast te stellen of de aanpak werkt, want dat is de enige vraag die er in week acht toe doet.",
        ],
      },
      {
        title: "Herstel",
        paragraphs: [
          "Training is de prikkel. De aanpassing gebeurt daarna. Wie dat omdraait komt op het punt waarop meer trainen minder oplevert, en dat punt ligt dichterbij dan de meeste mensen aannemen.",
          "Slaap is daarin het zwaarst wegende onderdeel en tegelijk het meest onderschatte. Onderzoek naar acuut slaaptekort laat een meetbare terugval zien in fysieke prestaties, en bij mensen die intensief trainen hangt slechter slapen samen met periodes van te hoge belasting. Voor iemand die vier nachten per week te kort slaapt en zich afvraagt waarom de vooruitgang stokt, is dat vaak een relevanter aangrijpingspunt dan het trainingsprogramma zelf.",
          "Daarnaast wordt de verhouding tussen belasting en herstel actief gestuurd. Een goed programma bevat lichtere weken, en die zijn niet ingebouwd omdat er iets misging. Ze zijn ingebouwd omdat aanpassing tijd kost en omdat continu opvoeren op enig moment vastloopt.",
          "Wat u hier concreet van merkt: het aantal sessies wordt afgestemd op wat u kunt verwerken, niet op wat er in theorie maximaal kan. En in een periode met veel werkdruk, slecht slapen of ziekte gaat het programma omlaag in plaats van dat u het laat vallen.",
        ],
      },
    ],
    /** Alleen voor een visueel-verborgen (sr-only) sectiekop; geen nieuwe zichtbare tekst. */
    servicesTitle: "Onze diensten",
    /** Masterdocument V2 §8 "Wat krijgt de klant?", herschreven naar directe "u"-aanspreekvorm. */
    watKrijgtU: {
      title: "Wat u krijgt",
      lead: "Geen standaardpakket, maar een set handvatten die aansluit op uw eigen leven.",
      items: [
        "Een trainingsplan dat past binnen uw levensstijl",
        "Voedingsrichtlijnen die te combineren zijn met uw dagelijks leven",
        "Toegang tot kennis en uitleg die u later opnieuw kunt raadplegen",
        "Gebruik van de REZA-app waar relevant",
        "Meetgegevens en uitleg over hoe u zichzelf kunt monitoren",
        "Oefeningen voor thuis",
        "Oefeningen die passen bij de specifieke sportschool waar u traint",
        "Een levensstijlstrategie die ook op lange termijn vol te houden is",
        "Planning en praktische handvatten om consistent te blijven",
      ],
      closing:
        "Het doel is dat u na verloop van tijd niet alleen resultaat heeft, maar begrijpt waarom bepaalde keuzes werken en hoe u zelfstandig verder kunt.",
    },
    vorm: {
      title: "1-op-1 of 1-op-2",
      lead: "REZA werkt uitsluitend met één of twee mensen tegelijk. Geen groepslessen, geen small-group. De reden is praktisch: bij meer mensen kunt u niet meer iedere herhaling zien, en dan verandert corrigeren in achteraf iets opmerken.",
      items: [
        {
          title: "1-op-1",
          description: "Volledige aandacht gedurende de hele sessie. Programma, tempo en correcties zijn volledig van u.",
        },
        {
          title: "1-op-2",
          description:
            "Trainen met een partner, vriend of familielid. Ieder een eigen programma, dezelfde mate van toezicht. Voor veel mensen werkt dit beter dan alleen trainen, omdat het een afspraak wordt die u met iemand anders heeft.",
        },
      ],
    },
    closing: "Wat hiervan voor u het belangrijkste is, hangt af van waar u nu staat. Dat is precies wat we in een kennismaking uitzoeken.",
    cta: "Plan een kennismaking",
    ctaSecondary: "Bekijk de werkwijze",
    microcopy: "Tarieven bespreken we in het gesprek, zodra duidelijk is welke begeleiding bij u past.",
  },
  werkwijze: {
    eyebrow: "Werkwijze",
    title: "Hoe een traject bij REZA verloopt",
    lead: "Zes stappen. De eerste vier doorloopt u één keer, aan het begin. De laatste twee blijven doorlopen zolang u traint, en dat is precies het verschil tussen een programma en begeleiding.",
    /** Alleen voor een visueel-verborgen (sr-only) sectiekop; geen nieuwe zichtbare tekst. */
    stepsTitle: "De stappen",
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
          "Bewegingsanalyse laat zien welke oefeningen op dit moment verstandig zijn en welke variant het beste bij uw bouw past. Belastbaarheid bepaalt met hoeveel volume we beginnen, want beginnen op het niveau waar u over een half jaar wilt zijn is de snelste manier om er weer mee te stoppen. Uitgangswaarden zijn de getallen waar we later tegen afzetten. En de context, uw agenda dus, bepaalt hoeveel van dit alles realistisch is.",
        ],
      },
      {
        title: "Plan",
        paragraphs: [
          "Op basis daarvan komt er een programma met een opbouw over meerdere maanden. Daarin staat niet alleen wat u deze week doet, maar ook waar het naartoe werkt en wanneer de belasting omhoog gaat. Lichtere weken zijn vooraf ingepland.",
          "Waar het relevant is horen voeding en herstel bij hetzelfde plan. Iemand die vier keer per week traint en 1.400 kilocalorieën eet, heeft geen trainingsprobleem.",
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
          "Een programma dat drie maanden ongewijzigd blijft, is een programma waar niemand naar heeft gekeken.",
        ],
      },
    ],
    expect: {
      title: "Wat u kunt verwachten",
      body: [
        "Het eerste gesprek is vrijblijvend en kost u niets. U hoeft niets voor te bereiden, al helpt het als u weet hoe uw week er gemiddeld uitziet.",
        "Als blijkt dat REZA niet de juiste keuze voor u is, hoort u dat in dat gesprek. Iemand die vooral in een groep gedijt is hier op de verkeerde plek, en dat is beter om vooraf vast te stellen.",
      ],
    },
    /**
     * Anti-afhankelijkheidsfilosofie (Masterdocument V2 §9 "Wanneer is
     * iemand klaar bij REZA?"): het expliciete tegenovergestelde van
     * "klanten zo lang mogelijk vasthouden" (§1).
     */
    whenReady: {
      title: "Wanneer bent u klaar bij REZA?",
      body: [
        "Het doel is niet dat u REZA voor altijd nodig heeft. Zodra u begrijpt hoe vooruitgang werkt — hoe spieropbouw werkt, hoe de belasting geleidelijk omhooggaat, en hoe u dat zelfstandig kunt toepassen — kan de intensieve 1-op-1-begeleiding worden afgebouwd.",
        "Dat wordt niet blind na een vast aantal maanden bepaald. Op vaste evaluatiemomenten wordt besproken hoe het gaat, hoe u zich voelt, waar u tegenaan loopt en wat er beter kan. Soms hoort daar een meting bij, soms niet.",
        "Blijft consistentie lastig, of lukt het niet om zelfstandig op voldoende intensiteit te trainen, dan zegt REZA dat ook eerlijk — bijvoorbeeld met het advies om langer 1-op-1 te blijven trainen, of over te stappen naar een andere vorm. Dat is geen tekortkoming maar de bedoeling: geen onnodige afhankelijkheid.",
      ],
    },
    ctaPrimary: "Plan een kennismaking",
    ctaSecondary: "Bekijk de onderzoeken",
  },
  onderzoeken: {
    eyebrow: "Evidence library",
    title: "Waar onze keuzes op gebaseerd zijn",
    heroIntro: [
      "Iedere aanbieder in deze branche noemt zichzelf onderbouwd. Wat zelden gebeurt, is dat iemand laat zien wélke bronnen dat dan zijn en wat er precies in staat. Deze bibliotheek doet dat wel. Per onderzoek vindt u de conclusie, hoe zwaar het bewijs weegt, wat REZA ermee doet en een link naar de originele publicatie.",
      "Ook studies die iets anders laten zien dan verwacht staan erin. Een bibliotheek waarin alles het eigen verhaal bevestigt, is geen bibliotheek maar een verkooppraatje.",
    ],
    method: {
      title: "Hoe wij onderzoek beoordelen",
      body: [
        "Een onderzoek is niet goed omdat het groot is en niet fout omdat het klein is. Wat telt is of de opzet de vraag kan beantwoorden.",
        "We kijken naar het studieontwerp, want een gerandomiseerde studie zegt iets anders dan een observatie. Naar de controlegroep, omdat vooruitgang zonder vergelijking niets bewijst. Naar de omvang en spreiding van het effect, omdat een statistisch significant verschil in de praktijk verwaarloosbaar kan zijn. En naar de deelnemers, omdat een bevinding bij getrainde twintigers niet automatisch geldt voor iemand van vijftig die net begint.",
        "Systematische reviews en meta-analyses van gerandomiseerde studies wegen daarom zwaarder dan losse studies. Position stands van wetenschappelijke verenigingen wegen zwaar omdat ze door meerdere onderzoekers zijn beoordeeld. Dieronderzoek nemen we niet op wanneer de vertaling naar mensen onduidelijk is. Onderzoek dat is gefinancierd door een partij met belang bij de uitkomst nemen we alleen op met vermelding daarvan.",
        "Wat we niet doen is uitsluitend bronnen selecteren die ons uitkomen. Als de literatuur op een punt verdeeld is, staat dat er.",
      ],
    },
    ratingTitle: "REZA evidence rating",
    ratings: [
      { grade: "A", label: "Hoog vertrouwen", description: "Meerdere consistente meta-analyses of een position stand. Voldoende basis voor een vaste keuze in de begeleiding." },
      { grade: "B", label: "Redelijk vertrouwen", description: "Een goede systematische review met kanttekeningen, of consistente aanwijzingen met beperkte omvang." },
      { grade: "C", label: "Voorzichtig interpreteren", description: "Beperkt, wisselend of moeilijk vertaalbaar bewijs. Bruikbaar als richting, niet als regel." },
      { grade: "D", label: "Niet bruikbaar als basis", description: "Onvoldoende kwaliteit of onvoldoende toepasbaar op onze doelgroep. Opgenomen ter illustratie of ter weerlegging." },
    ],
    library: {
      title: "De bibliotheek",
      lead: "De bibliotheek is ingedeeld naar de vijf pijlers en bevat honderdzestig geselecteerde publicaties. Deze verzameling groeit: nieuw onderzoek wordt toegevoegd wanneer het de bestaande kennis daadwerkelijk aanvult of tegenspreekt.",
      /** Kolomkoppen van de bibliografische index (Concept 1-pivot, 14-08-2026). */
      columnId: "ID / Jaar",
      columnTitle: "Titel & onderwerp",
      columnJournal: "Tijdschrift / verificatie",
    },
    /** Sleutels moeten overeenkomen met `Pillar` in src/data/studies.ts. */
    pillarLabels: {
      training: "Training & beweging",
      voeding: "Voeding",
      mentaal: "Mentale coaching",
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
      back: "Terug naar de evidence library",
      methodology: "Methodologie",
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
    },
    closing:
      "Deze bibliotheek is geen bijlage. De inhoud bepaalt hoe programma's worden opgebouwd en waar de grenzen liggen van wat we durven beloven. Waar het bewijs sterk is, is de aanpak stellig. Waar het dun is, houden we ruimte voor het idee dat het anders kan liggen.",
    ctaPrimary: "Bekijk de vijf pijlers",
    ctaSecondary: "Plan een kennismaking",
  },
  strengthLog: {
    eyebrow: "REZA Strength Log",
    title: "Wat u vastlegt, kunt u beoordelen",
    lead: "Vrijwel iedereen overschat de eigen consistentie en onderschat hoe langzaam vooruitgang gaat. Dat is geen karakterfout maar een geheugenkwestie: na acht weken weet niemand meer precies met welk gewicht hij in week twee begon. Strength Log lost dat op door het simpelweg vast te leggen.",
    sections: [
      {
        title: "Waarom dit meer is dan bijhouden",
        body: [
          "Een trainingslog is geen dagboek. Het is het enige middel om vast te stellen of de aanpak werkt, en dat is een andere vraag dan of de training zwaar aanvoelde.",
          "Met een paar maanden aan gegevens ziet u dingen die in het moment onzichtbaar zijn. Dat uw bovenlichaam sneller vooruitgaat dan uw benen. Dat uw prestaties in de week na een reis structureel terugvallen. Dat de weken waarin u zich het slechtst voelde, de weken waren met de grootste sprong in belasting. En dat een plateau van drie weken bijna altijd samenvalt met iets buiten de gym.",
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
    closing: "Wilt u weten hoe Strength Log in uw traject past? Neem het mee in een kennismaking.",
    ctaPrimary: "Bespreek dit in een kennismaking",
    ctaSecondary: "Bekijk de werkwijze",
  },
  notFound: {
    title: "Deze pagina bestaat niet",
    lead: "De pagina die u zoekt is niet gevonden of is verplaatst.",
    backHome: "Terug naar home",
  },
};

/** Afgeleid van de NL-content, zodat `en.ts` structureel exact hetzelfde vorm moet volgen. */
export type Dictionary = typeof nl;
