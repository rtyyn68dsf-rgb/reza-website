// Bron voor fixtures/warehouse.json. Statussen en regels volgen de WarehouseFlow-engine (DRAFT, AWAITING_APPROVAL,
// APPROVED, SENDING, SENT, OUTCOME_UNKNOWN, PARTIALLY_RECEIVED, REJECTED); beslispunten w1 en w3 worden door
// tools/seed-warehouse-bridge.mjs gestempeld door de echte REZA WarehouseFlow-brug. Alle namen, aantallen en bedragen zijn synthetisch.
const T = (t, x) => [t, x];
const base = ["Beoordelaar bevoegd gecontroleerd", "Beslissing vastgelegd"].map((label, i) => ({ key: ["auth", "decide"][i], label }));
const steps = (...more) => [...base, ...more.map((label, i) => ({ key: `s${i}`, label }))];

export const warehouse = {
  pack: {
    id: "warehouse", label: "Magazijn", audience: "Magazijn en inkoop", noun: "magazijnmelding",
    headline: "Welke voorraad- of inkoopactie wacht op jou?",
    lead: "WarehouseFlow beheert voorraad, reserveringen en inkoopconcepten. Een order definitief maken, voorraad boven de grens corrigeren of opnieuw bestellen bij onduidelijkheid doet hij nooit zelf.",
    source: "Statussen en regels volgen de WarehouseFlow-proof of concept (geverifieerd, 60 tests). Synthetische gegevens; de inkoopgoedkeuring en de voorraadcorrectie zijn gestempeld door de echte WarehouseFlow-brug."
  },
  items: [
    { id: "w1", state: "waiting", title: "Inkooporder PO-2026-0412 goedkeuren (Whey isolaat 2 kg)", who: "Bestelpunt onderschreden · concept versie 2", since: "08:40", expires: "vandaag 17:00 (levertijd 3 dagen)", risk: "Geld vastleggen bij leverancier (€ 1.318,40)" },
    { id: "w2", state: "stopped", title: "Bestelling PO-2026-0409: uitkomst onbekend", who: "Verzending naar leverancier, antwoord onduidelijk", since: "10:05", expires: "", risk: "Dubbel bestellen, of niets ontvangen" },
    { id: "w3", state: "waiting", title: "Voorraadcorrectie: telling wijkt af (weerstandsbanden −6)", who: "Cyclustelling zone B", since: "09:15", expires: "", risk: "Voorraadwaarde en beschikbaarheid in de webshop" },
    { id: "w4", state: "waiting", title: "Bijna verlopen batch BCAA B-2211 (22 stuks)", who: "THT-bewaking (eerst-verlopen-eerst-uit)", since: "07:30", expires: "over 7 dagen (dan geblokkeerd voor verzending)", risk: "Afboeken, of verkopen met korting via CommerceFlow" },
    { id: "w5", state: "waiting", title: "Retour ontvangen: handschoenen L, verpakking beschadigd", who: "Overdracht van ServiceFlow", since: "11:02", expires: "", risk: "Terug in verkoopvoorraad of afkeuren" },
    { id: "w6", state: "agent", title: "Inkoopkoppeling verstoord: concept PO-2026-0413 bewaard", who: "Omega-3 90 caps · niets verstuurd", since: "11:20", expires: "", risk: "" },
    { id: "w7", state: "done", title: "Gedeeltelijke levering PO-2026-0405 verwerkt (25 van 40)", who: "Goederenontvangst", since: "gisteren 15:40", expires: "", risk: "" },
    { id: "w8", state: "done", title: "Dubbel leveranciersbericht genegeerd (zelfde order-ID)", who: "Idempotentiecontrole", since: "gisteren 09:12", expires: "", risk: "" },
    { id: "w9", state: "done", title: "Verkeerde scan geweigerd: SKU hoort niet bij pickbon", who: "Picken en inpakken", since: "gisteren 08:47", expires: "", risk: "" }
  ],
  stock: [
    { sku: "WH-PRO-2K", name: "Whey isolaat 2 kg", onHand: 14, reserved: 6, reorder: 20, target: 60, expiry: "2027-03-14", supplier: "NutriSource BV", status: "low", item: "w1" },
    { sku: "WH-BAR-12", name: "Eiwitreep doos 12", onHand: 9, reserved: 2, reorder: 15, target: 40, expiry: "2026-11-02", supplier: "FitFood Wholesale", status: "unknown", item: "w2" },
    { sku: "WH-BND-RED", name: "Weerstandsband set", onHand: 57, reserved: 4, reorder: 20, target: 80, expiry: "", supplier: "ActiveGear NL", status: "count", item: "w3" },
    { sku: "WH-BCA-300", name: "BCAA 300 g", onHand: 31, reserved: 4, reorder: 25, target: 70, expiry: "2026-11-12", supplier: "NutriSource BV", status: "expiring", item: "w4" },
    { sku: "WH-GLV-L", name: "Handschoenen L", onHand: 12, reserved: 1, reorder: 8, target: 30, expiry: "", supplier: "ActiveGear NL", status: "return", item: "w5" },
    { sku: "WH-OMG-90", name: "Omega-3 90 caps", onHand: 0, reserved: 0, reorder: 12, target: 48, expiry: "", supplier: "NutriSource BV", status: "blocked", item: "w6" },
    { sku: "WH-ROL-FOAM", name: "Foamroller", onHand: 33, reserved: 3, reorder: 12, target: 50, expiry: "", supplier: "ActiveGear NL", status: "partial", item: "w7" },
    { sku: "WH-CRE-500", name: "Creatine monohydraat 500 g", onHand: 88, reserved: 12, reorder: 30, target: 90, expiry: "2028-01-20", supplier: "NutriSource BV", status: "ok", item: "" },
    { sku: "WH-SHK-700", name: "Shaker 700 ml", onHand: 142, reserved: 20, reorder: 40, target: 150, expiry: "", supplier: "ActiveGear NL", status: "ok", item: "" },
    { sku: "WH-MAT-YOGA", name: "Yogamat", onHand: 24, reserved: 3, reorder: 10, target: 40, expiry: "", supplier: "ActiveGear NL", status: "ok", item: "" }
  ],
  pos: [
    { id: "PO-2026-0412", supplier: "NutriSource BV", status: "AWAITING_APPROVAL", version: 2, lines: "52 × Whey isolaat 2 kg", total: "€ 1.318,40", item: "w1", note: "Concept door WarehouseFlow (bestelpunt). Wacht op goedkeuring van exact deze versie." },
    { id: "PO-2026-0409", supplier: "FitFood Wholesale", status: "OUTCOME_UNKNOWN", version: 1, lines: "6 × Eiwitreep doos 12", total: "€ 214,20", item: "w2", note: "Mogelijk verstuurd. De agent bestelt niet opnieuw." },
    { id: "PO-2026-0413", supplier: "NutriSource BV", status: "DRAFT", version: 1, lines: "36 × Omega-3 90 caps", total: "€ 411,12", item: "w6", note: "Bewaard. Niets verstuurd door storing in de inkoopkoppeling." },
    { id: "PO-2026-0405", supplier: "ActiveGear NL", status: "PARTIALLY_RECEIVED", version: 1, lines: "25 van 40 × Foamroller ontvangen", total: "€ 560,00", item: "w7", note: "Restant van 15 staat op nabestelling bij de leverancier." },
    { id: "PO-2026-0401", supplier: "NutriSource BV", status: "RECEIVED", version: 1, lines: "30 × Creatine 500 g", total: "€ 462,00", item: "", note: "Volledig ontvangen en op voorraad." }
  ],
  poFlow: ["DRAFT", "AWAITING_APPROVAL", "APPROVED", "SENDING", "SENT", "RECEIVED"],
  poLabel: {
    DRAFT: "Concept", AWAITING_APPROVAL: "Wacht op goedkeuring", APPROVED: "Goedgekeurd, nog niet verstuurd", SENDING: "Wordt verstuurd", SENT: "Verstuurd en bevestigd door leverancier",
    RECEIVED: "Ontvangen", PARTIALLY_RECEIVED: "Deels ontvangen", OUTCOME_UNKNOWN: "Uitkomst onbekend", REJECTED: "Afgewezen", CANCELLED: "Geannuleerd"
  },
  handoffs: [
    { to: "CommerceFlow", what: "Beschikbare voorraad per artikel voor de webshop, reserveringen bij orders, en batches die met korting moeten.", note: "WarehouseFlow meldt; CommerceFlow beslist over prijs, actie en publicatie." },
    { to: "ServiceFlow", what: "Retourontvangst en de staat van het product.", note: "ServiceFlow houdt het klantcontact; terugbetalen blijft een aparte beslissing in Webshop." }
  ],
  decisions: {
    w1: {
      requestLabel: "Wat het systeem zag",
      request: "Beschikbaar 8 stuks (14 op voorraad − 6 gereserveerd), bestelpunt 20. Geen open inkooporder voor dit artikel.",
      proposal: [["Leverancier", "NutriSource BV (toegestaan)"], ["Regels", "52 × Whey isolaat 2 kg à € 24,00"], ["Totaal", "€ 1.318,40 incl. transport"], ["Levering", "verwacht 14 okt 2026"]],
      consequence: ["De order wordt goedgekeurd in exact deze versie (2)", "Verzenden naar de leverancier is een aparte stap, daarna pas telt de voorraad de order als onderweg"],
      untouched: ["Er is nog niets besteld", "De leverancier heeft nog niets ontvangen"],
      safety: [
        [true, "Leverancier staat op de toegestane lijst", "NutriSource BV, goedgekeurd sinds feb 2026"],
        [true, "Hoeveelheid volgt uit de rekenregel", "Streefvoorraad 60 − beschikbaar 8 = 52, op verpakking van 4"],
        [true, "Prijs binnen 5% van de vorige order", "€ 24,00 tegen € 23,40 (+2,6%)"],
        [true, "Geen dubbele bestelling", "Geen open order voor dit artikel"],
        [true, "Jij bent bevoegd", "Eigenaar, actief bevoegd voor inkoop tot € 5.000"]
      ],
      ai: [
        { what: "Leverancierskeuze", text: "Voorstel NutriSource BV: kortste levertijd van de twee toegestane leveranciers. Jij hoeft dit niet te volgen." },
        { what: "Verschil uitgelegd", text: "De prijs is 2,6% hoger door de nieuwe offerte van 6 okt. Dit is uitleg, geen controle." }
      ],
      version: { n: 2 },
      bridge: { kind: "purchase_order_approval", sourceRef: "PO-2026-0412" },
      amend: { index: 2, entry: ["Totaal", "€ 1.371,20 incl. transport (nieuwe offerte)"] },
      choices: [
        { id: "approve", label: "Order goedkeuren (versie 2)", kind: "primary", done: "goedgekeurd", steps: steps("Order goedgekeurd (exacte versie 2, vingerafdruk vastgelegd)", "Nog niets verstuurd: verzenden is een aparte stap", "Bevestiging naar jou in Telegram"), effects: { po: ["PO-2026-0412", "APPROVED"] } },
        { id: "reject", label: "Afwijzen", kind: "danger", needsReason: true, done: "afgewezen", steps: steps(), effects: { po: ["PO-2026-0412", "REJECTED"] }, untouched: ["Er is niets besteld en de leverancier weet van niets"] }
      ]
    },
    w2: {
      requestLabel: "Wat het systeem zag",
      request: "09:41 verzending naar FitFood liep op een time-out. 10:05 antwoordde de leverancier: “Bedankt, we kijken ernaar.” Geen ordernummer, geen bevestiging.",
      proposal: [["Order", "PO-2026-0409 · 6 × Eiwitreep doos 12"], ["Status", "OUTCOME_UNKNOWN (mogelijk verstuurd)"], ["De agent doet", "Niets. Eerst een statuscontrole bij de leverancier; nooit stilzwijgend opnieuw bestellen"]],
      consequence: ["Jij kiest wat de agent met deze order mag doen", "Zonder jouw keuze blijft de order zoals hij is"],
      untouched: ["Er is geen tweede verzending gedaan", "De voorraad rekent deze order nog niet als onderweg"],
      safety: [
        [false, "Het antwoord van de leverancier is niet eenduidig", "Geen ordernummer of bevestiging in het bericht"],
        [true, "Er is geen tweede verzending gedaan", "De agent wacht op jouw keuze"],
        [true, "Alle gegevens van de poging zijn bewaard", "Tijdstip, ontvanger en inhoud staan in het spoor"],
        [true, "Jij bent bevoegd", "Eigenaar, actief bevoegd voor inkoop"]
      ],
      ai: [{ what: "Antwoord geduid", text: "Het bericht lijkt een ontvangstbevestiging zonder toezegging. Dit is een lezing van de tekst, geen bewijs dat de order is aangenomen." }],
      version: { n: 1 },
      choices: [
        { id: "confirmed", label: "Leverancier bevestigde: markeer als besteld", kind: "primary", done: "bevestigd besteld", steps: steps("Statuscontrole bij leverancier: order gevonden", "Order gemarkeerd als verstuurd en bevestigd", "Voorraad toont order als onderweg"), effects: { po: ["PO-2026-0409", "SENT"], stock: ["WH-BAR-12", "ordered"] } },
        { id: "ask", label: "Eerst navragen bij leverancier", kind: "neutral", done: "navraag klaargezet", steps: steps("Navraagbericht klaargezet (nog niet verstuurd)"), effects: {} },
        { id: "resend", label: "Leverancier bevestigt: niet ontvangen. Terug naar goedgekeurd", kind: "danger", needsReason: true, done: "terug naar goedgekeurd", steps: steps("Statuscontrole bij leverancier: order niet gevonden", "Order terug op goedgekeurd; opnieuw versturen kan veilig met dezelfde transmissie-ID", "Bevestiging naar jou in Telegram"), effects: { po: ["PO-2026-0409", "APPROVED"] } }
      ]
    },
    w3: {
      requestLabel: "Wat het systeem zag",
      request: "Cyclustelling zone B: geteld 51, in het systeem 57. Tweede telling door een andere medewerker gaf ook 51.",
      proposal: [["Artikel", "WH-BND-RED Weerstandsband set"], ["Systeem", "57"], ["Geteld", "51 (twee keer)"], ["Correctie", "−6 stuks, reden: telverschil"]],
      consequence: ["Voorraad wordt 51", "Beschikbaar in de webshop daalt mee", "De correctie komt in het voorraadlogboek met jouw naam"],
      untouched: ["De voorraad is nog niet aangepast", "Er is geen verlies of diefstal vastgesteld"],
      safety: [
        [true, "Telling is dubbel uitgevoerd", "Twee medewerkers, beide 51"],
        [true, "Geen open picks op dit artikel", "De correctie raakt geen lopende order"],
        [false, "Waarde € 71,40 ligt boven de automatische grens (€ 50)", "Daarom beslis jij, niet de agent"],
        [true, "Jij bent bevoegd", "Eigenaar, actief bevoegd voor voorraadcorrectie"]
      ],
      ai: [],
      version: { n: 1 },
      bridge: { kind: "count_review", sourceRef: "COUNT-ZONE-B-0412" },
      amend: { index: 3, entry: ["Correctie", "−8 stuks (hertelling gaf 49)"] },
      choices: [
        { id: "book", label: "Correctie boeken (−6)", kind: "primary", done: "gecorrigeerd", steps: steps("Voorraad gecorrigeerd naar 51", "Webshop-beschikbaarheid bijgewerkt via CommerceFlow"), effects: { qty: ["WH-BND-RED", 51], stock: ["WH-BND-RED", "ok"] } },
        { id: "recount", label: "Eerst hertellen", kind: "neutral", done: "hertelling gevraagd", steps: steps("Hertelling klaargezet voor morgen 08:00"), effects: {} }
      ]
    },
    w4: {
      requestLabel: "Wat het systeem zag",
      request: "Batch B-2211 verloopt op 12 nov 2026. Over 7 dagen blokkeert de verzending (minimaal 14 dagen THT voor de klant).",
      proposal: [["Batch", "BCAA 300 g · B-2211 · THT 12 nov 2026"], ["Aantal", "22 stuks, gaat eerst uit (eerst-verlopen-eerst-uit)"], ["Waarde", "€ 351,00 inkoop"]],
      consequence: ["Jij kiest tussen afboeken en een actie via CommerceFlow", "Bij een actie draagt WarehouseFlow alleen over: CommerceFlow beslist zelf over prijs en publicatie"],
      untouched: ["Er is niets afgeboekt", "In de webshop is niets aangepast"],
      safety: [
        [true, "Batch en houdbaarheid kloppen met de goederenontvangst", "B-2211 ontvangen op 12 mei 2026"],
        [true, "Pickt B-2211 vóór de nieuwere batch B-2305", "Eerst-verlopen-eerst-uit staat aan"],
        [true, "Jij bent bevoegd", "Eigenaar, actief bevoegd voor afboeken"]
      ],
      ai: [{ what: "Actie voorgesteld", text: "Bij −30% verkoopt een vergelijkbare batch in 5 dagen leeg. Dit is een schatting uit eerdere batches, geen garantie." }],
      version: { n: 1 },
      choices: [
        { id: "promo", label: "Overdragen aan CommerceFlow voor een actie", kind: "primary", done: "overgedragen", steps: steps("Overdracht naar CommerceFlow gemaakt, batch gemarkeerd", "Geen prijs gewijzigd: CommerceFlow vraagt zelf goedkeuring"), effects: { stock: ["WH-BCA-300", "handoff"] } },
        { id: "writeoff", label: "Afboeken", kind: "danger", needsReason: true, done: "afgeboekt", steps: steps("22 stuks afgeboekt uit batch B-2211", "Voorraadlogboek bijgewerkt"), effects: { qty: ["WH-BCA-300", 9], stock: ["WH-BCA-300", "ok"] } },
        { id: "wait", label: "Nog niets doen", kind: "neutral", done: "uitgesteld", steps: steps("Herinnering gezet over 3 dagen"), effects: {} }
      ]
    },
    w5: {
      requestLabel: "Wat het systeem zag",
      request: "ServiceFlow meldt een retour. Bij ontvangst: verpakking beschadigd, product ongebruikt en compleet.",
      proposal: [["Artikel", "WH-GLV-L Handschoenen L"], ["Staat", "Product ongebruikt, verpakking beschadigd"], ["Voorstel", "Terug op voorraad als B-keuze"]],
      consequence: ["Deze beslissing gaat alleen over de voorraad", "De terugbetaling staat los hiervan en wacht in Webshop"],
      untouched: ["De voorraad is nog niet aangepast", "De klant heeft hier nog niets over gehoord"],
      safety: [
        [true, "Retour is gekoppeld aan een bestaande order", "ORD-1001 via ServiceFlow"],
        [true, "Staat is door het magazijn vastgelegd", "Foto en notitie in het spoor"],
        [true, "Jij bent bevoegd", "Eigenaar, actief bevoegd voor retouren"]
      ],
      ai: [],
      version: { n: 1 },
      choices: [
        { id: "restock", label: "Terug op voorraad (B-keuze)", kind: "primary", done: "teruggeboekt", steps: steps("Artikel terug in voorraad als B-keuze", "Terugmelding naar ServiceFlow: retour verwerkt"), effects: { qty: ["WH-GLV-L", 13], stock: ["WH-GLV-L", "ok"] } },
        { id: "reject", label: "Afkeuren", kind: "danger", needsReason: true, done: "afgekeurd", steps: steps("Artikel afgeboekt als afkeur", "Terugmelding naar ServiceFlow: retour verwerkt"), effects: { stock: ["WH-GLV-L", "ok"] } }
      ]
    }
  },
  trace: {
    w1: [[T("08:12", "Beschikbaar 8 onder bestelpunt 20: rekenregel gestart")][0], ["08:12", "Hoeveelheid berekend: 60 − 8 = 52 (deterministisch)"], ["08:20", "AI gaf leveranciersvoorstel NutriSource BV (advies)"], ["08:31", "Concept versie 1 gemaakt, offerte 6 okt nog niet verwerkt"], ["08:40", "Prijs na nieuwe offerte bijgewerkt: concept versie 2, nieuwe vingerafdruk"], ["08:40", "Wacht op jouw goedkeuring van exact versie 2"]],
    w2: [["09:41", "Verzending PO-2026-0409 naar FitFood: time-out"], ["09:42", "Geen tweede verzending gedaan: uitkomst onbekend"], ["10:05", "Antwoord leverancier ontvangen, niet eenduidig"], ["10:05", "Agent gestopt: mens nodig"]],
    w3: [["08:55", "Cyclustelling zone B gestart"], ["09:05", "Eerste telling 51"], ["09:12", "Tweede telling 51"], ["09:15", "Verschil 6 stuks (€ 71,40) boven grens: wacht op jou"]],
    w4: [["07:30", "THT-bewaking: batch B-2211 verloopt over 34 dagen, blokkade over 7 dagen"], ["07:31", "Opties voorbereid, geen actie uitgevoerd"]],
    w5: [["10:58", "Retour ontvangen in magazijn"], ["11:02", "Staat vastgelegd en overgedragen door ServiceFlow: wacht op jou"]],
    w6: [["11:18", "Bestelpunt Omega-3 onderschreden (0 van 12)"], ["11:19", "Concept PO-2026-0413 gemaakt"], ["11:20", "Inkoopkoppeling gaf een storing: concept bewaard, niets verstuurd"], ["11:20", "Agent probeert opnieuw na herstel; jij hoeft niets te doen"]],
    w7: [["gisteren 15:20", "Levering PO-2026-0405 aangekomen: 25 van 40"], ["gisteren 15:40", "25 op voorraad gezet, restant van 15 als nabestelling bij leverancier"]],
    w8: [["gisteren 09:12", "Leveranciersbericht ontvangen met al verwerkt order-ID"], ["gisteren 09:12", "Genegeerd als dubbel: niets dubbel geboekt"]],
    w9: [["gisteren 08:47", "Scan WH-SHK-700 bij pickbon voor WH-CRE-500"], ["gisteren 08:47", "Geweigerd: SKU hoort niet bij pickbon, medewerker gevraagd opnieuw te scannen"]]
  },
  never: [
    "Een inkooporder definitief maken zonder jouw goedkeuring van de exacte versie",
    "Opnieuw bestellen als niet duidelijk is of een order al is verstuurd",
    "Een leverancier kiezen die niet op de toegestane lijst staat",
    "Bedragen, hoeveelheden of voorraad door AI laten berekenen: dat doen vaste regels",
    "Voorraad boven de automatische grens corrigeren",
    "Prijs, actie of publicatie in de webshop wijzigen: dat beslist CommerceFlow"
  ]
};
