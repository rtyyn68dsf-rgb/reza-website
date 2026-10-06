import type { Tweetalig } from "./types";

/*
 * Privacyverklaring REZA Health & Performance, versie 2.0 (24-09-2026).
 * Feitelijke basis gecontroleerd tegen code en productie op 24-09-2026:
 * contactformulier via server action en Zoho SMTP; minimale contactgegevens
 * ook in de REZA Lead Desk (Supabase) met
 * ontvangstbevestiging; GA4 G-WK1556JN37 alleen na toestemming, cookies
 * 13 maanden; keuze in localStorage; lettertypen lokaal (next/font/local);
 * serverfuncties in Frankfurt (vercel.json); geen accounts, geen uploads
 * (de maaltijdbriefing is een statische demonstratie).
 * Verantwoordelijke: Roberto Djaló, eenmanszaak, KvK 42121379 (bevestigd
 * 24-09-2026). Bewaartermijnen: keuze Roberto 24-09-2026 (12 maanden
 * zonder vervolg, 7 jaar administratie, GA 14 maanden); de termijn voor
 * gezondheidsgegevens na afloop van begeleiding (12 maanden) volgt die keuze
 * en staat in het rapport als punt ter bevestiging.
 */
export const privacy: Tweetalig = {
  nl: {
    eyebrow: "Juridisch / Privacy",
    titel: "Privacyverklaring",
    inleiding: [
      "REZA Health & Performance gaat zorgvuldig om met uw persoonsgegevens, en in het bijzonder met gegevens over uw gezondheid. In deze verklaring leest u welke gegevens wij verwerken, waarom, op welke grondslag, hoe lang wij ze bewaren, met wie wij ze delen en welke rechten u heeft.",
      "Wij verkopen geen gegevens, maken geen advertentieprofielen en gebruiken uw gegevens niet voor andere doelen dan hieronder staan.",
    ],
    versie: "2.4",
    bijgewerkt: "4 oktober 2026",
    secties: [
      {
        id: "wie-wij-zijn",
        titel: "Wie is verantwoordelijk voor uw gegevens",
        blokken: [
          {
            p: "Verwerkingsverantwoordelijke in de zin van artikel 4, onder 7, van de Algemene verordening gegevensbescherming (AVG) is Roberto Djaló, eenmanszaak, handelend onder de naam REZA Health & Performance, ingeschreven bij de Kamer van Koophandel onder nummer 42121379.",
          },
          {
            ul: [
              "Vestigingsadres: Stadsring 201, 3817 BA Amersfoort, Nederland",
              "E-mail: [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl)",
              "Website: rezahealthandperformance.nl",
            ],
          },
          {
            p: "Wij hebben geen functionaris voor gegevensbescherming aangesteld; dat is voor een onderneming van deze omvang en aard niet verplicht (artikel 37 AVG). U kunt met al uw vragen over privacy rechtstreeks bij Roberto Djaló terecht.",
          },
        ],
      },
      {
        id: "reikwijdte",
        titel: "Waarop deze verklaring van toepassing is",
        blokken: [
          {
            p: "Deze verklaring geldt voor de website rezahealthandperformance.nl, voor contact per e-mail of telefoon en voor de persoonlijke begeleiding die wij geven (training, voeding, herstel, gedrag en gewoontes). Websites van anderen waarnaar wij linken, zoals PubMed of de websites van wetenschappelijke tijdschriften, vallen hier niet onder.",
          },
          {
            p: "De Strength Log-app is aangekondigd maar nog niet beschikbaar. Wanneer die verschijnt, krijgt zij een eigen privacyinformatie voordat u er gegevens in invoert.",
          },
        ],
      },
      {
        id: "overzicht",
        titel: "Overzicht: wat, waarom, op welke grondslag en hoe lang",
        blokken: [
          {
            tabel: {
              kop: ["Verwerking", "Gegevens", "Doel", "Grondslag (AVG)", "Bewaartermijn"],
              rijen: [
                ["Contactformulier en e-mail", "Naam, e-mailadres, eventueel telefoonnummer, onderwerp van interesse, uw bericht", "Uw vraag beantwoorden en een kennismaking plannen", "Maatregelen op uw verzoek voorafgaand aan een overeenkomst (art. 6 lid 1 sub b)", "12 maanden na het laatste contact als er geen begeleiding volgt"],
                ["Ontvangstbevestiging", "Naam en e-mailadres", "U laten weten dat uw bericht is ontvangen", "Als hierboven", "Als hierboven"],
                ["Performance Profile (bij het openen van de volledige uitslag)", "Voornaam, e-mailadres, profieluitkomst met drie prioriteiten, voorkeur voor begeleidingsvorm en timing, bron- en campagnegegevens, sessiereferentie, toestemmingskeuzes; géén losse antwoorden of scores", "U de uitslag toesturen en u persoonlijk opvolgen", "Uitdrukkelijke toestemming (art. 6 lid 1 sub a en art. 9 lid 2 sub a)", "90 dagen na het laatste contact als er geen begeleiding volgt"],
                ["Persoonlijke begeleiding", "Contactgegevens, doelen, trainingsschema's, voortgang, afspraken", "De begeleiding uitvoeren zoals afgesproken", "Uitvoering van de overeenkomst (art. 6 lid 1 sub b)", "12 maanden na afloop van de begeleiding"],
                ["Gezondheidsgegevens bij begeleiding", "Bijvoorbeeld blessures, klachten, relevante medische voorgeschiedenis of medicatie die u zelf met ons deelt", "Veilig en verantwoord trainen, programma's afstemmen", "Uw uitdrukkelijke toestemming (art. 9 lid 2 sub a)", "12 maanden na afloop van de begeleiding, of eerder als u uw toestemming intrekt"],
                ["Financiële administratie", "Naam, adres, facturen, betalingen", "Voldoen aan fiscale verplichtingen", "Wettelijke verplichting (art. 6 lid 1 sub c; art. 52 Algemene wet inzake rijksbelastingen)", "7 jaar"],
                ["Websitestatistieken (Google Analytics 4)", "Pseudonieme cookie-ID, bezochte pagina's, apparaat- en browsergegevens, afgeleide regio", "Begrijpen hoe de website wordt gebruikt en die verbeteren", "Toestemming (art. 6 lid 1 sub a; art. 11.7a Telecommunicatiewet)", "14 maanden in Google Analytics; cookies maximaal 13 maanden"],
                ["Bezoekersstatistieken website en Performance Profile (Vercel Web Analytics)", "Bezochte pagina, verwijzende website, campagnelabel in de link, land, regio en stad, apparaat- en browsertype; geen cookies", "Het gebruik van de website en het profiel meten", "Gerechtvaardigd belang (art. 6 lid 1 sub f)", "Geen bezoekersprofielen; de dagelijkse code vervalt na 24 uur. Totalen zijn voor ons 12 maanden inzichtelijk (rapportagevenster Vercel); Vercel kan geaggregeerde gegevens langer bewaren. Zie artikel 7"],
                ["Beveiliging en technische logbestanden", "IP-adres, tijdstip, opgevraagde pagina, browsertype, foutmeldingen", "De website veilig en werkend houden, misbruik tegengaan", "Gerechtvaardigd belang (art. 6 lid 1 sub f)", "Maximaal 30 dagen"],
              ],
            },
          },
        ],
      },
      {
        id: "contactformulier",
        titel: "Het contactformulier",
        blokken: [
          {
            p: "Vult u het contactformulier in, dan versturen wij de ingevulde gegevens per e-mail naar REZA Health & Performance. U ontvangt daarna een korte ontvangstbevestiging op het e-mailadres dat u opgaf. Die bevestiging bevat uw ingevulde bericht bewust niet, zodat niemand via ons formulier berichten met eigen inhoud naar anderen kan laten sturen.",
          },
          {
            p: "Uw volledige bericht staat alleen in onze zakelijke mailbox. Voor tijdige opvolging slaan wij in onze afgeschermde Lead Desk uitsluitend uw naam, e-mailadres, eventueel telefoonnummer, interesse en de herkomst en het tijdstip van uw aanvraag op. Uw berichttekst gaat niet naar de Lead Desk. Om misbruik te beperken, houdt de server uw IP-adres kort in het werkgeheugen bij om het aantal berichten per tien minuten te begrenzen. Dat IP-adres wordt niet opgeslagen en verdwijnt uiterlijk na tien minuten.",
          },
          {
            let: "Deel in het formulier bij voorkeur geen medische details. Die bespreken wij liever persoonlijk, bij de intake, waar wij u ook om uw toestemming vragen (zie artikel 6).",
          },
        ],
      },
      {
        id: "performance-profile",
        titel: "Het Performance Profile (profiel.rezahealthandperformance.nl)",
        blokken: [
          {
            p: "Het Performance Profile is een online vragenlijst van REZA Health & Performance van ongeveer vier minuten. U beantwoordt vragen over training, voeding, gewoontes, prestatie en herstel, waaronder uw slaap. Op basis daarvan ziet u welke factor uw vooruitgang op dit moment het meest begrenst, met drie prioriteiten en een passende eerste stap.",
          },
          {
            p: "Uw losse antwoorden en de scores per onderdeel worden alleen gebruikt om uw profiel te berekenen: in uw browser en, als u de volledige uitslag opent, kortstondig op de server van het profiel. Zij worden niet opgeslagen en niet naar REZA doorgestuurd.",
          },
          {
            p: "Opent u de volledige uitslag, dan ontvangen wij alleen het minimale gegevenspakket dat nodig is om u de uitslag te sturen en persoonlijk op te volgen:",
          },
          {
            ul: [
              "uw voornaam en e-mailadres;",
              "de uitkomst van het profiel: de profielnaam, de drie prioriteiten en de aanbevolen eerste stap;",
              "de begeleidingsvorm die uw voorkeur heeft (1-op-1, 1-op-2 of nog te bespreken) en wanneer u wilt starten;",
              "via welke pagina of campagne u bij het profiel kwam (UTM-gegevens en de naam van de verwijzende website) en een willekeurige sessiereferentie;",
              "uw toestemmingskeuzes, met de versie van de toestemmingstekst en het tijdstip.",
            ],
          },
          {
            p: "Doel: u de aangevraagde uitslag toesturen en u persoonlijk kunnen opvolgen met een passende kennismaking. Omdat een profieluitkomst iets kan zeggen over bijvoorbeeld uw herstel of slaap, vragen wij daarvoor uw uitdrukkelijke toestemming (art. 6 lid 1 sub a en art. 9 lid 2 sub a AVG). U kunt die toestemming altijd intrekken via [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl); wij verwijderen uw gegevens dan.",
          },
          {
            p: "Het profiel stuurt deze gegevens via een beveiligde server-naar-serverkoppeling naar onze zakelijke mailbox bij Zoho. U ontvangt daarna een eenmalige bevestiging met uw uitkomst; dat is geen nieuwsbrief. Voor opvolging bewaart onze afgeschermde Lead Desk alleen uw naam, e-mailadres, gekozen begeleidingsvorm en timing, brongegevens, sessiereferentie en toestemmingskeuzes. Uw losse antwoorden, scores en vrije tekst worden daar niet opgeslagen.",
          },
          {
            p: "Berichten over relevante inzichten en aanbod ontvangt u alleen als u daarvoor het aparte, optionele vakje aanvinkt. Die keuze staat los van uw uitslag en kunt u op elk moment intrekken.",
          },
          {
            p: "Om te zien hoeveel mensen het profiel starten, afronden en een uitslag openen, gebruikt het profiel Vercel Web Analytics, zonder cookies. Daarbij worden alleen stappen, het soort profiel, de prioriteit en de gekozen route gemeten; nooit uw naam, e-mailadres, antwoorden of vrije tekst.",
          },
          {
            p: "Leidt het profiel niet tot begeleiding, dan verwijderen wij uw gegevens uiterlijk 90 dagen na het laatste contact, tenzij een klantrelatie of een wettelijke plicht een andere termijn vereist. U kunt altijd inzage, correctie of verwijdering vragen (zie het artikel over uw rechten).",
          },
          {
            let: "Het Performance Profile geeft algemene leefstijl- en trainingsinzichten. Het is geen medische diagnose of behandeling. Heeft u pijn, klachten of medische vragen, bespreek die dan met uw huisarts of een andere bevoegde zorgprofessional.",
          },
        ],
      },
      {
        id: "begeleiding",
        titel: "Persoonlijke begeleiding en gezondheidsgegevens",
        blokken: [
          {
            p: "Gaat u met ons in zee, dan verwerken wij de gegevens die nodig zijn om u goed te begeleiden: uw doelen, uw trainingsschema's, uw voortgang en onze afspraken. Om verantwoord met u te kunnen trainen, is het soms nodig dat wij iets weten over uw gezondheid, bijvoorbeeld een blessure, een klacht of medicatie die invloed heeft op inspanning. Dat zijn bijzondere persoonsgegevens.",
          },
          {
            ul: [
              "Gezondheidsgegevens verwerken wij alleen als u daarvoor uitdrukkelijk toestemming geeft (artikel 9, lid 2, onder a, AVG). Wij vragen die toestemming schriftelijk bij de intake en leggen uit waarvoor wij de gegevens gebruiken.",
              "U kunt die toestemming op elk moment intrekken. Wij verwijderen de gezondheidsgegevens dan. Het kan zijn dat wij de begeleiding daarna niet meer verantwoord kunnen voortzetten; dat bespreken wij dan met u.",
              "Wij vragen alleen wat voor de begeleiding nodig is, delen het met niemand zonder uw toestemming en gebruiken het nooit voor marketing.",
              "Wij stellen geen diagnoses en behandelen geen aandoeningen. Bij klachten verwijzen wij u naar uw huisarts of een andere zorgverlener.",
            ],
          },
          {
            p: "Na afloop van de begeleiding bewaren wij uw trainings- en gezondheidsgegevens nog maximaal 12 maanden, zodat wij u goed kunnen helpen als u terugkomt. Daarna verwijderen wij ze. Factuurgegevens bewaren wij 7 jaar, omdat de fiscale bewaarplicht dat vereist.",
          },
        ],
      },
      {
        id: "statistieken",
        titel: "Websitestatistieken",
        blokken: [
          {
            p: "Bij uw eerste bezoek vragen wij of u statistieken toestaat. Alleen als u op 'Statistieken toestaan' klikt, laadt de website Google Analytics 4. Weigert u of kiest u niets, dan wordt Google Analytics niet geladen en worden er geen statistiekcookies geplaatst.",
          },
          {
            p: "Daarnaast telt deze website bezoeken met Vercel Web Analytics. Dat gebeurt zonder cookies en zonder andere opslag op uw apparaat: een bezoek wordt herkend aan een tijdelijke, onomkeerbaar omgerekende code (een hash) die na 24 uur vervalt. Wij zien alleen geaggregeerde cijfers, geen individuele bezoekers: bijvoorbeeld bezochte pagina's, de verwijzende website, het campagnelabel in een link, land, regio en stad en het soort apparaat. Wij vragen hiervoor geen toestemming; de grondslag is ons gerechtvaardigd belang om te weten hoe de website wordt gebruikt (artikel 6, eerste lid, onder f AVG).",
          },
          {
            ul: [
              "Google-signalen en advertentiepersonalisatie staan uit; er worden geen advertentieprofielen gemaakt.",
              "Google Analytics 4 slaat volgens Google geen IP-adressen op; een regio wordt afgeleid en het IP-adres daarna verwijderd.",
              "Wij meten welke pagina's worden bezocht en of iemand het contactformulier verstuurt. De inhoud van het formulier gaat nooit naar Google.",
              "Gegevens worden 14 maanden in Google Analytics bewaard; de cookies vervallen na maximaal 13 maanden.",
            ],
          },
          {
            p: "U kunt uw toestemming op elk moment intrekken via 'Cookie-instellingen' onderaan elke pagina. Het meten stopt dan direct en de cookies van Google Analytics worden verwijderd. Meer hierover staat in de [cookieverklaring](/nl/cookies).",
          },
        ],
      },
      {
        id: "hosting",
        titel: "Hosting, beveiliging en logbestanden",
        blokken: [
          {
            p: "De website wordt gehost door Vercel. De serverfuncties, waaronder de verwerking van het contactformulier, draaien in Frankfurt (Duitsland). Pagina's worden via het wereldwijde netwerk van Vercel geleverd, zodat een bezoeker uit Nederland in de regel door een server in Europa wordt bediend. Technische logbestanden (zoals IP-adres, tijdstip en opgevraagde pagina) gebruiken wij alleen om de website veilig en werkend te houden; wij bewaren ze maximaal 30 dagen.",
          },
          {
            p: "Wij nemen passende technische en organisatorische maatregelen (artikel 32 AVG), waaronder versleutelde verbindingen (HTTPS), toegang tot gegevens alleen voor wie die nodig heeft, verwerkersovereenkomsten met onze verwerkers en misbruikdrempels op het formulier. Bij een datalek handelen wij volgens de artikelen 33 en 34 AVG.",
          },
        ],
      },
      {
        id: "ontvangers",
        titel: "Met wie wij gegevens delen",
        blokken: [
          {
            p: "Wij schakelen de volgende partijen in. Zij verwerken persoonsgegevens alleen in onze opdracht, als verwerker in de zin van artikel 28 AVG, op basis van een verwerkersovereenkomst.",
          },
          {
            tabel: {
              kop: ["Partij", "Waarvoor", "Waar", "Grondslag voor doorgifte buiten de EER"],
              rijen: [
                ["Zoho Corporation B.V. (Utrecht)", "Zakelijke e-mail, verzending van het contactformulier en van de uitkomst van het Performance Profile", "Datacenters van Zoho in de EU", "Niet van toepassing (verwerking in de EU)"],
                ["Vercel Inc.", "Hosting van de website en het Performance Profile, serverfuncties, bezoekersstatistieken van de website en het profiel (zonder cookies)", "Serverfuncties in Frankfurt; wereldwijd leveringsnetwerk", "EU-VS Data Privacy Framework (adequaatheidsbesluit (EU) 2023/1795); Vercel is daaronder gecertificeerd"],
                ["Supabase Inc.", "Afgeschermde Lead Desk voor opvolging van aanvragen", "Ierland (EU)", "Standaardcontractbepalingen (Uitvoeringsbesluit (EU) 2021/914) voor eventuele toegang vanuit de VS"],
                ["Google Ireland Limited", "Websitestatistieken, alleen na uw toestemming", "EU en VS (Google LLC als subverwerker)", "EU-VS Data Privacy Framework (adequaatheidsbesluit (EU) 2023/1795); Google LLC is daaronder gecertificeerd"],
              ],
            },
          },
          {
            p: "Verder delen wij gegevens alleen als u daarom vraagt of daarmee instemt, bijvoorbeeld met uw fysiotherapeut, of als een wettelijke verplichting ons daartoe dwingt. Doorgifte buiten de Europese Economische Ruimte gebeurt alleen met een geldige grondslag uit hoofdstuk V van de AVG, zoals hierboven per partij vermeld. Gezondheidsgegevens slaan wij niet op bij partijen buiten de EER.",
          },
        ],
      },
      {
        id: "bewaartermijnen",
        titel: "Bewaartermijnen",
        blokken: [
          {
            tabel: {
              kop: ["Gegevens", "Maximale bewaartermijn"],
              rijen: [
                ["Bericht of aanvraag zonder vervolg", "12 maanden na het laatste contact"],
                ["Performance Profile zonder vervolg", "90 dagen na het laatste contact"],
                ["Begeleidingsgegevens (doelen, schema's, voortgang)", "12 maanden na afloop van de begeleiding"],
                ["Gezondheidsgegevens", "12 maanden na afloop van de begeleiding, of eerder bij intrekken van toestemming"],
                ["Facturen en overige financiële administratie", "7 jaar (art. 52 Algemene wet inzake rijksbelastingen)"],
                ["Technische logbestanden", "30 dagen"],
                ["Google Analytics-gegevens", "14 maanden"],
              ],
            },
          },
          { p: "Na afloop verwijderen wij de gegevens of maken wij ze onomkeerbaar anoniem." },
        ],
      },
      {
        id: "besluitvorming",
        titel: "Geautomatiseerde besluitvorming",
        blokken: [
          {
            p: "Wij nemen geen besluiten over u die uitsluitend op geautomatiseerde verwerking berusten (artikel 22 AVG) en maken geen advertentieprofielen van bezoekers. De uitkomst van het Performance Profile is een indicatief vertrekpunt op basis van uw eigen antwoorden; er wordt geen besluit over u op gebaseerd. Uw programma wordt door een mens samengesteld.",
          },
        ],
      },
      {
        id: "rechten",
        titel: "Uw rechten",
        blokken: [
          {
            ul: [
              "Inzage in de gegevens die wij van u verwerken en een kopie daarvan (artikel 15 AVG).",
              "Rectificatie van onjuiste of onvolledige gegevens (artikel 16).",
              "Wissing van uw gegevens, tenzij wij ze moeten bewaren (artikel 17).",
              "Beperking van de verwerking (artikel 18).",
              "Overdraagbaarheid van gegevens die u zelf heeft verstrekt, bijvoorbeeld uw trainingshistorie (artikel 20).",
              "Bezwaar tegen verwerking op basis van ons gerechtvaardigd belang (artikel 21).",
              "Intrekken van toestemming, op elk moment en met werking voor de toekomst (artikel 7, lid 3).",
            ],
          },
          {
            p: "Stuur uw verzoek naar [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl). Wij kunnen u vragen uw identiteit aan te tonen; stuur geen kopie van uw identiteitsbewijs zonder dat wij daarom vragen. Wij reageren zonder onredelijke vertraging en uiterlijk binnen een maand. Bij een complex verzoek kan die termijn met twee maanden worden verlengd; dat laten wij u dan binnen de eerste maand weten (artikel 12, lid 3, AVG). Het uitoefenen van uw rechten is kosteloos.",
          },
          {
            p: "Bent u het niet eens met hoe wij met uw gegevens omgaan, neem dan eerst contact met ons op. U kunt ook altijd een klacht indienen bij de [Autoriteit Persoonsgegevens](https://www.autoriteitpersoonsgegevens.nl) (artikel 77 AVG) of naar de rechter stappen (artikel 79 AVG).",
          },
        ],
      },
      {
        id: "overig",
        titel: "Verplichting, minderjarigen en wijzigingen",
        blokken: [
          {
            p: "U bent niet wettelijk verplicht ons gegevens te verstrekken. Zonder contactgegevens kunnen wij uw bericht niet beantwoorden, en zonder de gegevens die voor de begeleiding nodig zijn, kunnen wij u niet verantwoord begeleiden.",
          },
          {
            p: "Onze begeleiding is gericht op volwassenen. Van jongeren onder de 16 jaar verwerken wij alleen gegevens met toestemming van een ouder of voogd (artikel 8 AVG en artikel 5 Uitvoeringswet AVG).",
          },
          {
            p: "Wij passen deze verklaring aan wanneer onze diensten of de regelgeving veranderen; de versie en datum bovenaan laten zien wanneer dat voor het laatst is gebeurd. Versie 2.4 van 4 oktober 2026 voegt toe dat minimale contact- en herkomstgegevens van het contactformulier en het Performance Profile in de afgeschermde Lead Desk worden bewaard voor opvolging; vrije tekst, losse antwoorden en scores worden daar niet opgeslagen. Versie 2.3 van 2 oktober 2026 corrigeert de beschrijving van die statistieken (locatie tot op stadsniveau, geen totalen maar geaggregeerde cijfers, verwijzing naar artikel 7). Versie 2.2 van 2 oktober 2026 voegt de cookieloze bezoekersstatistieken van Vercel voor de hele website toe (artikel 7). Versie 2.1 van 24 september 2026 voegt het Performance Profile toe (artikel 5). Versie 2.0 van 24 september 2026 vervangt versie 1 van 23 september 2026 en voegt onder meer de ontvangstbevestiging, de begeleiding en gezondheidsgegevens, de verwerkers en de bewaartermijnen toe.",
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Legal / Privacy",
    titel: "Privacy statement",
    inleiding: [
      "REZA Health & Performance handles your personal data with care, and data about your health in particular. This statement explains which data we process, why, on what legal basis, how long we keep it, with whom we share it and what your rights are.",
      "We do not sell data, do not build advertising profiles and do not use your data for purposes other than those described below. This is a translation; if the Dutch and English versions differ, the [Dutch version](/nl/privacy) prevails.",
    ],
    versie: "2.4",
    bijgewerkt: "4 October 2026",
    secties: [
      {
        id: "wie-wij-zijn",
        titel: "Who is responsible for your data",
        blokken: [
          {
            p: "The controller within the meaning of Article 4(7) of the General Data Protection Regulation (GDPR) is Roberto Djaló, sole proprietorship, trading as REZA Health & Performance, registered with the Dutch Chamber of Commerce under number 42121379.",
          },
          {
            ul: [
              "Address: Stadsring 201, 3817 BA Amersfoort, the Netherlands",
              "Email: [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl)",
              "Website: rezahealthandperformance.nl",
            ],
          },
          {
            p: "We have not appointed a data protection officer, as this is not required for a business of this size and nature (Article 37 GDPR). You can contact Roberto Djaló directly with any privacy question.",
          },
        ],
      },
      {
        id: "reikwijdte",
        titel: "Scope",
        blokken: [
          {
            p: "This statement covers the website rezahealthandperformance.nl, contact by email or phone, and the personal coaching we provide (training, nutrition, recovery, behaviour and habits). Third-party websites we link to, such as PubMed or journal websites, are not covered.",
          },
          {
            p: "The Strength Log app has been announced but is not yet available. When it launches, it will come with its own privacy information before you enter any data.",
          },
        ],
      },
      {
        id: "overzicht",
        titel: "Overview: what, why, on what basis and for how long",
        blokken: [
          {
            tabel: {
              kop: ["Processing", "Data", "Purpose", "Legal basis (GDPR)", "Retention"],
              rijen: [
                ["Contact form and email", "Name, email address, phone number (optional), topic of interest, your message", "Answering your question and arranging an introduction", "Steps taken at your request before entering into a contract (Art. 6(1)(b))", "12 months after the last contact if no coaching follows"],
                ["Confirmation email", "Name and email address", "Letting you know your message was received", "As above", "As above"],
                ["Performance Profile (when opening the full result)", "First name, email address, profile outcome with three priorities, preferred form of coaching and timing, source and campaign data, session reference, consent choices; no individual answers or scores", "Sending you the result and following up personally", "Explicit consent (Art. 6(1)(a) and Art. 9(2)(a))", "90 days after the last contact if no coaching follows"],
                ["Personal coaching", "Contact details, goals, training plans, progress, appointments", "Providing the coaching as agreed", "Performance of the contract (Art. 6(1)(b))", "12 months after the coaching ends"],
                ["Health data during coaching", "For example injuries, complaints, relevant medical history or medication you choose to share", "Training safely and responsibly, tailoring your programme", "Your explicit consent (Art. 9(2)(a))", "12 months after the coaching ends, or earlier if you withdraw consent"],
                ["Financial records", "Name, address, invoices, payments", "Meeting tax obligations", "Legal obligation (Art. 6(1)(c); Section 52 of the Dutch General Tax Act)", "7 years"],
                ["Website analytics (Google Analytics 4)", "Pseudonymous cookie ID, pages visited, device and browser data, derived region", "Understanding how the website is used and improving it", "Consent (Art. 6(1)(a); Section 11.7a Dutch Telecommunications Act)", "14 months in Google Analytics; cookies at most 13 months"],
                ["Visitor statistics for the website and Performance Profile (Vercel Web Analytics)", "Page visited, referring website, campaign label in the link, country, region and city, device and browser type; no cookies", "Measuring use of the website and the profile", "Legitimate interest (Art. 6(1)(f))", "No visitor profiles; the daily code expires after 24 hours. We can view totals for 12 months (Vercel reporting window); Vercel may keep aggregated data longer. See section 7"],
                ["Security and technical logs", "IP address, time, page requested, browser type, error messages", "Keeping the website secure and working, preventing abuse", "Legitimate interest (Art. 6(1)(f))", "At most 30 days"],
              ],
            },
          },
        ],
      },
      {
        id: "contactformulier",
        titel: "The contact form",
        blokken: [
          {
            p: "When you submit the contact form, we send the details by email to REZA Health & Performance. You then receive a short confirmation at the address you entered. That confirmation deliberately does not include your message, so that nobody can use our form to send content of their own to others.",
          },
          {
            p: "Your complete message exists only in our business mailbox. For timely follow-up, our restricted Lead Desk stores only your name, email address, optional phone number, interest, and the source and time of your request. Your message text is not sent to the Lead Desk. To limit abuse, the server briefly keeps your IP address in memory to cap the number of messages per ten minutes. That IP address is not stored and disappears after ten minutes at the latest.",
          },
          {
            let: "Please do not include medical details in the form. We prefer to discuss those in person at the intake, where we also ask for your consent (see section 6).",
          },
        ],
      },
      {
        id: "performance-profile",
        titel: "The Performance Profile (profiel.rezahealthandperformance.nl)",
        blokken: [
          {
            p: "The Performance Profile is an online questionnaire by REZA Health & Performance that takes about four minutes (currently available in Dutch only). You answer questions about training, nutrition, habits, performance and recovery, including your sleep. Based on this, you see which factor currently limits your progress most, with three priorities and a suitable first step.",
          },
          {
            p: "Your individual answers and the scores per area are only used to calculate your profile: in your browser and, if you open the full result, briefly on the profile's server. They are not stored and not forwarded to REZA.",
          },
          {
            p: "If you open the full result, we only receive the minimum set of data needed to send you the result and follow up personally:",
          },
          {
            ul: [
              "your first name and email address;",
              "the profile outcome: the profile name, the three priorities and the recommended first step;",
              "your preferred form of coaching (1-on-1, 1-on-2 or to be discussed) and when you would like to start;",
              "which page or campaign brought you to the profile (UTM data and the name of the referring website) and a random session reference;",
              "your consent choices, with the version of the consent text and the time.",
            ],
          },
          {
            p: "Purpose: sending you the result you requested and following up with a suitable introductory meeting. Because a profile outcome may say something about, for example, your recovery or sleep, we ask for your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR). You can withdraw that consent at any time via [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl); we will then delete your data.",
          },
          {
            p: "The profile sends this data through a secure server-to-server connection to our business mailbox at Zoho. You then receive a one-off confirmation with your outcome; this is not a newsletter. For follow-up, our restricted Lead Desk stores only your name, email address, chosen coaching format and timing, source data, session reference and consent choices. Your individual answers, scores and free text are not stored there.",
          },
          {
            p: "You only receive messages about relevant insights and offers if you tick the separate, optional box. That choice is independent of your result and can be withdrawn at any time.",
          },
          {
            p: "To see how many people start, complete and open a result, the profile uses Vercel Web Analytics, without cookies. Only steps, the type of profile, the priority and the chosen route are measured; never your name, email address, answers or free text.",
          },
          {
            p: "If the profile does not lead to coaching, we delete your data no later than 90 days after the last contact, unless a client relationship or a legal obligation requires a different period. You can always request access, correction or deletion (see the section on your rights).",
          },
          {
            let: "The Performance Profile provides general lifestyle and training insights. It is not a medical diagnosis or treatment. If you have pain, complaints or medical questions, please discuss them with your GP or another qualified healthcare professional.",
          },
        ],
      },
      {
        id: "begeleiding",
        titel: "Personal coaching and health data",
        blokken: [
          {
            p: "If you start coaching with us, we process the data needed to coach you well: your goals, training plans, progress and our appointments. To train responsibly, we sometimes need to know something about your health, such as an injury, a complaint or medication that affects exercise. That is special category data.",
          },
          {
            ul: [
              "We only process health data with your explicit consent (Article 9(2)(a) GDPR). We ask for that consent in writing at the intake and explain what we use the data for.",
              "You can withdraw your consent at any time. We will then delete the health data. We may no longer be able to continue the coaching responsibly; if so, we will discuss this with you.",
              "We only ask for what the coaching requires, share it with no one without your consent and never use it for marketing.",
              "We do not diagnose or treat medical conditions. If you have complaints, we refer you to your GP or another healthcare professional.",
            ],
          },
          {
            p: "After the coaching ends, we keep your training and health data for at most 12 months, so we can help you properly if you come back. After that we delete it. We keep invoices for 7 years, as required by Dutch tax law.",
          },
        ],
      },
      {
        id: "statistieken",
        titel: "Website analytics",
        blokken: [
          {
            p: "On your first visit we ask whether you allow analytics. Only if you click 'Allow analytics' does the website load Google Analytics 4. If you decline or make no choice, Google Analytics is not loaded and no analytics cookies are set.",
          },
          {
            p: "In addition, this website counts visits with Vercel Web Analytics. This happens without cookies and without any other storage on your device: a visit is recognised by a temporary, irreversibly converted code (a hash) that expires after 24 hours. We only see aggregated figures, not individual visitors: for example pages visited, the referring website, the campaign label in a link, country, region and city and the type of device. We do not ask for consent for this; the legal basis is our legitimate interest in knowing how the website is used (Article 6(1)(f) GDPR).",
          },
          {
            ul: [
              "Google signals and ad personalisation are switched off; no advertising profiles are created.",
              "According to Google, Google Analytics 4 does not store IP addresses; a region is derived and the IP address is then discarded.",
              "We measure which pages are visited and whether someone submits the contact form. The content of the form is never sent to Google.",
              "Data is kept in Google Analytics for 14 months; the cookies expire after at most 13 months.",
            ],
          },
          {
            p: "You can withdraw your consent at any time via 'Cookie settings' at the bottom of every page. Measurement stops immediately and the Google Analytics cookies are removed. See also the [cookie statement](/en/cookies).",
          },
        ],
      },
      {
        id: "hosting",
        titel: "Hosting, security and logs",
        blokken: [
          {
            p: "The website is hosted by Vercel. Server functions, including processing of the contact form, run in Frankfurt (Germany). Pages are delivered through Vercel's global network, so a visitor from the Netherlands is normally served by a server in Europe. We use technical logs (such as IP address, time and page requested) only to keep the website secure and working, and keep them for at most 30 days.",
          },
          {
            p: "We take appropriate technical and organisational measures (Article 32 GDPR), including encrypted connections (HTTPS), access to data only for those who need it, data processing agreements with our processors and abuse limits on the form. In the event of a data breach we act in accordance with Articles 33 and 34 GDPR.",
          },
        ],
      },
      {
        id: "ontvangers",
        titel: "Who we share data with",
        blokken: [
          {
            p: "We use the following parties. They process personal data only on our instructions, as processors within the meaning of Article 28 GDPR, under a data processing agreement.",
          },
          {
            tabel: {
              kop: ["Party", "Purpose", "Location", "Basis for transfers outside the EEA"],
              rijen: [
                ["Zoho Corporation B.V. (Utrecht)", "Business email, sending the contact form and the Performance Profile outcome", "Zoho data centres in the EU", "Not applicable (processing in the EU)"],
                ["Vercel Inc.", "Hosting of the website and the Performance Profile, server functions, visitor statistics for the website and the profile (without cookies)", "Server functions in Frankfurt; global delivery network", "EU-US Data Privacy Framework (adequacy decision (EU) 2023/1795); Vercel is certified"],
                ["Supabase Inc.", "Restricted Lead Desk for following up requests", "Ireland (EU)", "Standard Contractual Clauses (Commission Implementing Decision (EU) 2021/914) for any access from the US"],
                ["Google Ireland Limited", "Website analytics, only with your consent", "EU and US (Google LLC as sub-processor)", "EU-US Data Privacy Framework (adequacy decision (EU) 2023/1795); Google LLC is certified"],
              ],
            },
          },
          {
            p: "Otherwise we share data only at your request or with your agreement, for example with your physiotherapist, or where the law requires us to. Transfers outside the European Economic Area take place only on a valid basis under Chapter V GDPR, as listed per party above. We do not store health data with parties outside the EEA.",
          },
        ],
      },
      {
        id: "bewaartermijnen",
        titel: "Retention periods",
        blokken: [
          {
            tabel: {
              kop: ["Data", "Maximum retention"],
              rijen: [
                ["Message or enquiry with no follow-up", "12 months after the last contact"],
                ["Performance Profile with no follow-up", "90 days after the last contact"],
                ["Coaching data (goals, plans, progress)", "12 months after the coaching ends"],
                ["Health data", "12 months after the coaching ends, or earlier if consent is withdrawn"],
                ["Invoices and other financial records", "7 years (Section 52 Dutch General Tax Act)"],
                ["Technical logs", "30 days"],
                ["Google Analytics data", "14 months"],
              ],
            },
          },
          { p: "After that, we delete the data or irreversibly anonymise it." },
        ],
      },
      {
        id: "besluitvorming",
        titel: "Automated decision-making",
        blokken: [
          {
            p: "We do not take decisions about you based solely on automated processing (Article 22 GDPR) and do not build advertising profiles of visitors. The Performance Profile outcome is an indicative starting point based on your own answers; no decision about you is based on it. Your programme is put together by a person.",
          },
        ],
      },
      {
        id: "rechten",
        titel: "Your rights",
        blokken: [
          {
            ul: [
              "Access to the data we hold about you and a copy of it (Article 15 GDPR).",
              "Rectification of inaccurate or incomplete data (Article 16).",
              "Erasure of your data, unless we are required to keep it (Article 17).",
              "Restriction of processing (Article 18).",
              "Portability of data you provided yourself, such as your training history (Article 20).",
              "Objection to processing based on our legitimate interest (Article 21).",
              "Withdrawal of consent at any time, with effect for the future (Article 7(3)).",
            ],
          },
          {
            p: "Send your request to [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl). We may ask you to verify your identity; please do not send a copy of your ID unless we ask for it. We respond without undue delay and within one month at the latest. For complex requests this may be extended by two months, in which case we will tell you within the first month (Article 12(3) GDPR). Exercising your rights is free of charge.",
          },
          {
            p: "If you disagree with how we handle your data, please contact us first. You can always lodge a complaint with the Dutch Data Protection Authority, the [Autoriteit Persoonsgegevens](https://www.autoriteitpersoonsgegevens.nl) (Article 77 GDPR), or go to court (Article 79 GDPR).",
          },
        ],
      },
      {
        id: "overig",
        titel: "Obligation, minors and changes",
        blokken: [
          {
            p: "You are not legally required to provide personal data. Without contact details we cannot answer your message, and without the information needed for coaching we cannot coach you responsibly.",
          },
          {
            p: "Our coaching is aimed at adults. We only process data of young people under 16 with the consent of a parent or guardian (Article 8 GDPR and Article 5 of the Dutch GDPR Implementation Act).",
          },
          {
            p: "We update this statement when our services or the law change; the version and date at the top show when that last happened. Version 2.4 of 4 October 2026 adds that minimum contact and source details from the contact form and Performance Profile are kept in the restricted Lead Desk for follow-up; free text, individual answers and scores are not stored there. Version 2.3 of 2 October 2026 corrects the description of those statistics (location down to city level, aggregated figures rather than totals, reference to section 7). Version 2.2 of 2 October 2026 adds cookieless Vercel visitor statistics for the whole website (section 7). Version 2.1 of 24 September 2026 adds the Performance Profile (section 5). Version 2.0 of 24 September 2026 replaces version 1 of 23 September 2026 and adds, among other things, the confirmation email, coaching and health data, processors and retention periods.",
          },
        ],
      },
    ],
  },
};
