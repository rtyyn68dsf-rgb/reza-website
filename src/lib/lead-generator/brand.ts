/*
 * REZA Health & Performance-specifieke instellingen voor de
 * leadgenerator-webhook (Performance Profile op
 * profiel.rezahealthandperformance.nl). De generieke regels staan in
 * contract.ts, mail-content.ts en delivery.ts; die bestanden zijn gelijk
 * aan de Legal-website, alleen dit bestand verschilt.
 *
 * Health ontvangt bewust géén ruwe antwoorden en géén dimensiescores:
 * slaap-, voedings-, herstel- en trainingsantwoorden blijven in de
 * browser van de bezoeker. `allowDiagnostics: false` laat die velden in
 * contract.ts altijd wegvallen, ook als de generator ze toch zou sturen.
 */

export const BRAND_RULES = {
  brand: "health",
  brandLabel: "REZA Health & Performance",
  productName: "Performance Profile",
  internalSubjectPrefix: "Nieuw Performance Profile",
  confirmationSubject: "Uw Performance Profile van REZA Health & Performance",
  senderName: "REZA Health & Performance",
  // 18-12-2026: de knop van het Performance Profile gaat naar het gratis proeftraject van Yin Yang Health.
  bookingHosts: [
    "rezahealthandperformance.nl",
    "www.rezahealthandperformance.nl",
    "yinyanghealth.nl",
    "www.yinyanghealth.nl",
  ] as readonly string[],
  fallbackBookingUrl: "https://rezahealthandperformance.nl/nl/personal-training",
  privacyUrl: "https://rezahealthandperformance.nl/nl/privacy",
  allowDiagnostics: false,
  timingLabels: {
    now: "Binnen twee weken",
    month: "Binnen één tot twee maanden",
    later: "Later dit jaar",
    explore: "Oriënteert zich eerst",
  } as Record<string, string>,
  routeHintLabel: "Gewenste begeleidingsvorm",
  routeHintLabels: {
    one: "1-op-1 begeleiding",
    two: "1-op-2 begeleiding",
    unsure: "Wil dit eerst bespreken",
  } as Record<string, string>,
  confirmation: {
    intro:
      "Dank u voor het invullen van uw Performance Profile. Hieronder vindt u de uitkomst nog eens rustig op een rij.",
    actionHeading: "Aanbevolen eerste stap",
    followUp:
      // 18-12-2026: de knop (bookingUrl) wijst naar het gratis proeftraject van Yin Yang Health.
      "Wilt u met uw uitslag aan de slag onder begeleiding? Via de knop hieronder start u het gratis proeftraject bij Yin Yang Health: 1-op-1 of 1-op-2 training met David Otten en Roberto Djaló, buiten in Amersfoort en Baarn. U kunt ook eenvoudig op deze e-mail antwoorden.",
    disclaimer:
      "Dit profiel geeft een vermoedelijk vertrekpunt en inzichten over training, herstel en voeding op basis van uw eigen antwoorden. Het is geen medische diagnose of behandeling. Heeft u pijn, klachten of medische vragen, bespreek die dan met uw huisarts of een andere bevoegde zorgprofessional.",
    signature: ["Met vriendelijke groet,", "", "REZA Health & Performance", "rezahealthandperformance.nl"],
    footer:
      "U ontvangt deze eenmalige bevestiging omdat dit e-mailadres is ingevuld bij het Performance Profile op profiel.rezahealthandperformance.nl. Dit is geen nieuwsbrief. Heeft u het profiel niet zelf ingevuld, beantwoord dan deze e-mail; wij verwijderen uw gegevens dan. Hoe wij met uw gegevens omgaan, leest u in onze privacyverklaring:",
  },
} as const;
