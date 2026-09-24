import type { Tweetalig } from "./types";

/*
 * Privacyverklaring REZA Health & Performance, versie 2.0 (24-09-2026).
 * Feitelijke basis gecontroleerd tegen code en productie op 24-09-2026:
 * contactformulier via server action en Zoho SMTP (geen database) met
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
    versie: "2.0",
    bijgewerkt: "24 september 2026",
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
                ["Persoonlijke begeleiding", "Contactgegevens, doelen, trainingsschema's, voortgang, afspraken", "De begeleiding uitvoeren zoals afgesproken", "Uitvoering van de overeenkomst (art. 6 lid 1 sub b)", "12 maanden na afloop van de begeleiding"],
                ["Gezondheidsgegevens bij begeleiding", "Bijvoorbeeld blessures, klachten, relevante medische voorgeschiedenis of medicatie die u zelf met ons deelt", "Veilig en verantwoord trainen, programma's afstemmen", "Uw uitdrukkelijke toestemming (art. 9 lid 2 sub a)", "12 maanden na afloop van de begeleiding, of eerder als u uw toestemming intrekt"],
                ["Financiële administratie", "Naam, adres, facturen, betalingen", "Voldoen aan fiscale verplichtingen", "Wettelijke verplichting (art. 6 lid 1 sub c; art. 52 Algemene wet inzake rijksbelastingen)", "7 jaar"],
                ["Websitestatistieken (Google Analytics 4)", "Pseudonieme cookie-ID, bezochte pagina's, apparaat- en browsergegevens, afgeleide regio", "Begrijpen hoe de website wordt gebruikt en die verbeteren", "Toestemming (art. 6 lid 1 sub a; art. 11.7a Telecommunicatiewet)", "14 maanden in Google Analytics; cookies maximaal 13 maanden"],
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
            p: "De website slaat uw bericht niet op in een database; het staat alleen in onze zakelijke mailbox. Om misbruik te beperken, houdt de server uw IP-adres kort in het werkgeheugen bij om het aantal berichten per tien minuten te begrenzen. Dat IP-adres wordt niet opgeslagen en verdwijnt uiterlijk na tien minuten.",
          },
          {
            let: "Deel in het formulier bij voorkeur geen medische details. Die bespreken wij liever persoonlijk, bij de intake, waar wij u ook om uw toestemming vragen (zie artikel 5).",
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
                ["Zoho Corporation B.V. (Utrecht)", "Zakelijke e-mail en verzending van het contactformulier", "Datacenters van Zoho in de EU", "Niet van toepassing (verwerking in de EU)"],
                ["Vercel Inc.", "Hosting van de website en serverfuncties", "Serverfuncties in Frankfurt; wereldwijd leveringsnetwerk", "EU-VS Data Privacy Framework (adequaatheidsbesluit (EU) 2023/1795); Vercel is daaronder gecertificeerd"],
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
            p: "Wij nemen geen besluiten over u die uitsluitend op geautomatiseerde verwerking berusten (artikel 22 AVG) en maken geen profielen van bezoekers. Uw programma wordt door een mens samengesteld.",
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
            p: "Wij passen deze verklaring aan wanneer onze diensten of de regelgeving veranderen; de versie en datum bovenaan laten zien wanneer dat voor het laatst is gebeurd. Versie 2.0 van 24 september 2026 vervangt versie 1 van 23 september 2026 en voegt onder meer de ontvangstbevestiging, de begeleiding en gezondheidsgegevens, de verwerkers en de bewaartermijnen toe.",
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
    versie: "2.0",
    bijgewerkt: "24 September 2026",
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
                ["Personal coaching", "Contact details, goals, training plans, progress, appointments", "Providing the coaching as agreed", "Performance of the contract (Art. 6(1)(b))", "12 months after the coaching ends"],
                ["Health data during coaching", "For example injuries, complaints, relevant medical history or medication you choose to share", "Training safely and responsibly, tailoring your programme", "Your explicit consent (Art. 9(2)(a))", "12 months after the coaching ends, or earlier if you withdraw consent"],
                ["Financial records", "Name, address, invoices, payments", "Meeting tax obligations", "Legal obligation (Art. 6(1)(c); Section 52 of the Dutch General Tax Act)", "7 years"],
                ["Website analytics (Google Analytics 4)", "Pseudonymous cookie ID, pages visited, device and browser data, derived region", "Understanding how the website is used and improving it", "Consent (Art. 6(1)(a); Section 11.7a Dutch Telecommunications Act)", "14 months in Google Analytics; cookies at most 13 months"],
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
            p: "The website does not store your message in a database; it exists only in our business mailbox. To limit abuse, the server briefly keeps your IP address in memory to cap the number of messages per ten minutes. That IP address is not stored and disappears after ten minutes at the latest.",
          },
          {
            let: "Please do not include medical details in the form. We prefer to discuss those in person at the intake, where we also ask for your consent (see section 5).",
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
                ["Zoho Corporation B.V. (Utrecht)", "Business email and sending the contact form", "Zoho data centres in the EU", "Not applicable (processing in the EU)"],
                ["Vercel Inc.", "Website hosting and server functions", "Server functions in Frankfurt; global delivery network", "EU-US Data Privacy Framework (adequacy decision (EU) 2023/1795); Vercel is certified"],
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
            p: "We do not take decisions about you based solely on automated processing (Article 22 GDPR) and do not profile visitors. Your programme is put together by a person.",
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
            p: "We update this statement when our services or the law change; the version and date at the top show when that last happened. Version 2.0 of 24 September 2026 replaces version 1 of 23 September 2026 and adds, among other things, the confirmation email, coaching and health data, processors and retention periods.",
          },
        ],
      },
    ],
  },
};
