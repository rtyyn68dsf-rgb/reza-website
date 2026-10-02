import type { Tweetalig } from "./types";

/*
 * Cookieverklaring REZA Health & Performance, versie 1.0 (24-09-2026).
 * Inventaris gecontroleerd tegen code en productie: zonder toestemming geen
 * Set-Cookie op /nl en /nl/contact; keuze in localStorage
 * `reza_analytics_consent`; GA4 G-WK1556JN37 na toestemming (cookie_expires
 * 13 maanden); lettertypen lokaal via next/font/local; geen embeds.
 */
export const cookies: Tweetalig = {
  nl: {
    eyebrow: "Juridisch / Cookies",
    titel: "Cookieverklaring",
    inleiding: [
      "In deze verklaring leest u welke cookies en vergelijkbare technieken deze website gebruikt, waarvoor, hoe lang ze blijven staan en hoe u uw keuze wijzigt.",
      "Kort gezegd: zonder uw toestemming plaatst deze website geen enkele cookie. Alleen als u statistieken toestaat, plaatst Google Analytics twee cookies. Wij gebruiken geen advertentie-, marketing- of social-mediacookies.",
    ],
    versie: "1.0",
    bijgewerkt: "2 oktober 2026",
    secties: [
      {
        id: "wat-zijn-cookies",
        titel: "Wat zijn cookies en vergelijkbare technieken",
        blokken: [
          {
            p: "Een cookie is een klein tekstbestand dat een website via uw browser op uw apparaat opslaat. De lokale opslag van uw browser (localStorage) werkt vergelijkbaar. Waar wij 'cookies' schrijven, bedoelen wij ook die vergelijkbare technieken.",
          },
          {
            p: "Artikel 11.7a van de Telecommunicatiewet bepaalt dat een website alleen informatie op uw apparaat mag opslaan of uitlezen als u daarvoor toestemming geeft, tenzij dat strikt noodzakelijk is voor de dienst die u vraagt. Verwerken wij met cookies persoonsgegevens, dan geldt ook de AVG; zie de [privacyverklaring](/nl/privacy).",
          },
        ],
      },
      {
        id: "overzicht",
        titel: "Welke cookies deze website gebruikt",
        blokken: [
          {
            tabel: {
              kop: ["Naam", "Aanbieder", "Soort", "Doel", "Bewaartermijn", "Toestemming nodig"],
              rijen: [
                ["reza_analytics_consent (lokale opslag)", "REZA Health & Performance", "Functioneel", "Onthoudt of u statistieken hebt toegestaan of geweigerd. Wordt niet naar een server verzonden.", "Tot u uw keuze wijzigt of uw browsergegevens wist", "Nee, strikt noodzakelijk om uw keuze te respecteren"],
                ["_ga", "Google (Google Analytics 4)", "Analytisch", "Onderscheidt bezoekers met een willekeurig, pseudoniem nummer om bezoeken te tellen.", "13 maanden", "Ja"],
                ["_ga_WK1556JN37", "Google (Google Analytics 4)", "Analytisch", "Houdt de sessie bij, zodat een bezoek als één bezoek wordt geteld.", "13 maanden", "Ja"],
              ],
            },
            bijschrift: "De cookies van Google worden alleen geplaatst nadat u op 'Statistieken toestaan' hebt geklikt. Weigert u, dan wordt het script van Google niet geladen.",
          },
          {
            p: "De lettertypen van deze website worden vanaf onze eigen server geladen; er gaat geen verzoek naar Google Fonts. Wij gebruiken geen ingesloten video's, kaarten, chatwidgets, sociale-mediaknoppen of advertentienetwerken.",
          },
          {
            p: "Hoe wij Google Analytics hebben ingesteld, staat in artikel 6 van de [privacyverklaring](/nl/privacy#statistieken).",
          },
          {
            p: "Daarnaast meet deze website bezoekersaantallen met Vercel Web Analytics. Dat gebeurt zonder cookies en zonder andere opslag op uw apparaat; een bezoek wordt herkend aan een tijdelijke, onomkeerbaar omgerekende code (een hash) die na 24 uur vervalt. Er wordt niets op uw apparaat opgeslagen en wij zien alleen geaggregeerde cijfers, geen individuele bezoekers. Wij vragen hiervoor daarom geen toestemming: het gaat om een meting met geen of geringe gevolgen voor uw privacy (artikel 11.7a, derde lid, Telecommunicatiewet).",
          },
        ],
      },
      {
        id: "keuze-wijzigen",
        titel: "Uw keuze wijzigen of intrekken",
        blokken: [
          {
            p: "U kunt uw keuze op elk moment wijzigen via 'Cookie-instellingen' onderaan elke pagina. Trekt u uw toestemming in, dan stopt het meten direct en verwijdert de website de cookies van Google Analytics.",
          },
          {
            p: "U kunt cookies ook zelf blokkeren of verwijderen via de instellingen van uw browser, zoals [Chrome](https://support.google.com/chrome/answer/95647), [Safari](https://support.apple.com/nl-nl/guide/safari/sfri11471/mac), [Firefox](https://support.mozilla.org/nl/kb/cookies-verwijderen-gegevens-wissen-websites-opgeslagen) en [Edge](https://support.microsoft.com/nl-nl/microsoft-edge). De website werkt ook als u alle cookies blokkeert.",
          },
        ],
      },
      {
        id: "vragen",
        titel: "Vragen en wijzigingen",
        blokken: [
          {
            p: "Vragen over cookies kunt u sturen naar [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl). Gaan wij andere cookies gebruiken, dan passen wij deze verklaring aan en vragen wij, waar nodig, opnieuw om uw toestemming.",
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Legal / Cookies",
    titel: "Cookie statement",
    inleiding: [
      "This statement explains which cookies and similar technologies this website uses, what for, how long they remain and how to change your choice.",
      "In short: without your consent, this website sets no cookies at all. Only if you allow analytics does Google Analytics set two cookies. We use no advertising, marketing or social media cookies. If the Dutch and English versions differ, the [Dutch version](/nl/cookies) prevails.",
    ],
    versie: "1.0",
    bijgewerkt: "2 October 2026",
    secties: [
      {
        id: "wat-zijn-cookies",
        titel: "What cookies and similar technologies are",
        blokken: [
          {
            p: "A cookie is a small text file that a website stores on your device through your browser. Your browser's local storage (localStorage) works in a similar way. Where we write 'cookies', we include such similar technologies.",
          },
          {
            p: "Section 11.7a of the Dutch Telecommunications Act provides that a website may only store or read information on your device with your consent, unless this is strictly necessary for the service you request. Where cookies involve personal data, the GDPR also applies; see the [privacy statement](/en/privacy).",
          },
        ],
      },
      {
        id: "overzicht",
        titel: "Cookies used on this website",
        blokken: [
          {
            tabel: {
              kop: ["Name", "Provider", "Type", "Purpose", "Retention", "Consent required"],
              rijen: [
                ["reza_analytics_consent (local storage)", "REZA Health & Performance", "Functional", "Remembers whether you allowed or declined analytics. Not sent to any server.", "Until you change your choice or clear your browser data", "No, strictly necessary to respect your choice"],
                ["_ga", "Google (Google Analytics 4)", "Analytics", "Distinguishes visitors with a random, pseudonymous number to count visits.", "13 months", "Yes"],
                ["_ga_WK1556JN37", "Google (Google Analytics 4)", "Analytics", "Keeps track of the session so that one visit is counted as one visit.", "13 months", "Yes"],
              ],
            },
            bijschrift: "Google's cookies are only set after you click 'Allow analytics'. If you decline, Google's script is not loaded.",
          },
          {
            p: "The fonts on this website are served from our own server; no request is made to Google Fonts. We use no embedded videos, maps, chat widgets, social media buttons or advertising networks.",
          },
          {
            p: "How we configured Google Analytics is described in section 6 of the [privacy statement](/en/privacy#statistieken).",
          },
          {
            p: "In addition, this website measures visitor numbers with Vercel Web Analytics. This happens without cookies and without any other storage on your device; a visit is recognised by a temporary, irreversibly converted code (a hash) that expires after 24 hours. Nothing is stored on your device and we only see aggregated figures, not individual visitors. We therefore do not ask for consent: this is a measurement with no or minor impact on your privacy (Section 11.7a(3) Dutch Telecommunications Act).",
          },
        ],
      },
      {
        id: "keuze-wijzigen",
        titel: "Changing or withdrawing your choice",
        blokken: [
          {
            p: "You can change your choice at any time via 'Cookie settings' at the bottom of every page. If you withdraw consent, measurement stops immediately and the website removes the Google Analytics cookies.",
          },
          {
            p: "You can also block or delete cookies in your browser settings, for example in [Chrome](https://support.google.com/chrome/answer/95647), [Safari](https://support.apple.com/guide/safari/sfri11471/mac), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox) and [Edge](https://support.microsoft.com/microsoft-edge). The website still works if you block all cookies.",
          },
        ],
      },
      {
        id: "vragen",
        titel: "Questions and changes",
        blokken: [
          {
            p: "Questions about cookies can be sent to [info@rezahealthandperformance.nl](mailto:info@rezahealthandperformance.nl). If we start using other cookies, we will update this statement and, where required, ask for your consent again.",
          },
        ],
      },
    ],
  },
};
