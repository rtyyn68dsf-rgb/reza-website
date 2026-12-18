/*
 * Yin Yang Health: 1-op-1 training (besluit Roberto, 18-12-2026, go-to-market).
 *
 * De 1-op-1 training van REZA Health & Performance loopt via Yin Yang Health, de
 * vof van David Otten en Roberto Djaló (regio Amersfoort en Baarn). Elke verwijzing
 * naar 1-op-1 training komt via /personal-training uit op yinyanghealth.nl.
 * Roberto (18-12-2026): Yin Yang Health en de trainers mogen bij naam genoemd worden.
 *
 * Bron van de documenten en oefenkaarten: repository davidotten96/yinyang-health,
 * `src/content/site.ts` (DOCUMENTEN) en `src/content/oefenkaarten.ts` (OEFENKAARTEN),
 * stand van main op 18-12-2026 (commit 6adf7f8). Verandert daar een bestandsnaam,
 * draai dan `node scripts/controleer-yinyang-links.mjs`: dat script vraagt elke
 * link hieronder live op en faalt bij alles wat geen 200 geeft.
 *
 * Geen bedragen, geen klantervaringen en geen gezondheidsclaims van Yin Yang Health
 * op deze site: alleen wat er is en waar het staat.
 */

export const YIN_YANG = {
  naam: "Yin Yang Health",
  url: "https://yinyanghealth.nl",
  email: "info@yinyanghealth.nl",
  regio: "Amersfoort en Baarn",
  trainers: "David Otten en Roberto Djaló",
} as const;

/**
 * Adres op yinyanghealth.nl met UTM-parameters, zodat Yin Yang Health ziet hoeveel
 * bezoekers via REZA Health & Performance komen. Geen persoonsgegevens: alleen bron,
 * medium, campagne en de plek op de site (`content`). Een anker blijft achteraan staan.
 */
export function yinYangUrl(pad: string, content: string): string {
  const [pad_, anker] = pad.split("#");
  const url = new URL(pad_ || "/", YIN_YANG.url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "personal_training");
  url.searchParams.set("utm_content", content);
  if (anker) url.hash = anker;
  return url.toString();
}

export type YinYangDocument = {
  id: "route" | "methode" | "programmas" | "profielen" | "meten" | "voeding" | "herstel";
  titel: string;
  bestand: `/documenten/${string}.pdf`;
  paginas: number;
  versie: string;
  omschrijving: { nl: string; en: string };
};

/** De zeven documenten, in de volgorde van de documentenbibliotheek op yinyanghealth.nl. */
export const YIN_YANG_DOCUMENTEN: readonly YinYangDocument[] = [
  {
    id: "route",
    titel: "Uw Yin Yang Route",
    bestand: "/documenten/uw-yin-yang-route-v7.pdf",
    paginas: 22,
    versie: "16 december 2026",
    omschrijving: {
      nl: "Het ledenboek: hoe u begint, groeit en wat u krijgt. Het beste startpunt.",
      en: "The members' handbook: how you start, how you progress and what you receive. The best place to begin.",
    },
  },
  {
    id: "methode",
    titel: "The Yin Yang Method",
    bestand: "/documenten/the-yin-yang-method-v7.pdf",
    paginas: 23,
    versie: "16 december 2026",
    omschrijving: {
      nl: "De missie en de trainingsfilosofie: waarom zij werken zoals ze werken.",
      en: "The mission and training philosophy: why they work the way they do.",
    },
  },
  {
    id: "programmas",
    titel: "16 trainingsprogramma's",
    bestand: "/documenten/16-trainingsprogrammas-v7.pdf",
    paginas: 24,
    versie: "14 december 2026",
    omschrijving: {
      nl: "Voor elk van de zestien profielen twee trainingen, stap voor stap uitgewerkt.",
      en: "Two workouts for each of the sixteen profiles, set out step by step.",
    },
  },
  {
    id: "profielen",
    titel: "Performance Profiles A1–D4",
    bestand: "/documenten/performance-profiles-a1-d4-v7.pdf",
    paginas: 26,
    versie: "14 december 2026",
    omschrijving: {
      nl: "Per profiel: voor wie het is, waar de focus ligt en wat er nodig is voor de volgende stap.",
      en: "For each profile: who it is for, where the focus lies and what the next step takes.",
    },
  },
  {
    id: "meten",
    titel: "Performance Assessment Manual",
    bestand: "/documenten/performance-assessment-manual-v7.pdf",
    paginas: 40,
    versie: "14 december 2026",
    omschrijving: {
      nl: "Hoe de nulmeting en de hertests verlopen, test voor test.",
      en: "How the baseline assessment and the retests are done, test by test.",
    },
  },
  {
    id: "voeding",
    titel: "Yin Yang Nutrition Profile",
    bestand: "/documenten/nutrition-profile-v7.pdf",
    paginas: 11,
    versie: "14 december 2026",
    omschrijving: {
      nl: "De drie voedingsroutes Optimized, Guided en Complete, en hoe u samen kiest.",
      en: "The three nutrition routes, Optimized, Guided and Complete, and how you choose together.",
    },
  },
  {
    id: "herstel",
    titel: "Recovery Profile",
    bestand: "/documenten/recovery-profile-v7.pdf",
    paginas: 31,
    versie: "14 december 2026",
    omschrijving: {
      nl: "Hoe uw herstel wordt gevolgd en wanneer de training wordt aangepast.",
      en: "How your recovery is tracked and when the training is adjusted.",
    },
  },
];

export function yinYangDocument(id: YinYangDocument["id"]): YinYangDocument {
  const doc = YIN_YANG_DOCUMENTEN.find((d) => d.id === id);
  if (!doc) throw new Error(`Onbekend Yin Yang-document: ${id}`);
  return doc;
}

export type Patroon =
  | "squat"
  | "lunge"
  | "hinge"
  | "brug"
  | "duwen_horizontaal"
  | "duwen_verticaal"
  | "trekken_horizontaal"
  | "trekken_verticaal"
  | "romp_anti_extensie"
  | "romp_anti_rotatie"
  | "dragen"
  | "kuit";

/** Volgorde en labels van de bewegingspatronen, gelijk aan /oefeningen op yinyanghealth.nl. */
export const PATRONEN: readonly { id: Patroon; nl: string; en: string }[] = [
  { id: "squat", nl: "Squat (kniebuigen)", en: "Squat" },
  { id: "lunge", nl: "Lunge en step-up", en: "Lunge and step-up" },
  { id: "hinge", nl: "Heupscharnier", en: "Hip hinge" },
  { id: "brug", nl: "Bilbrug", en: "Glute bridge" },
  { id: "duwen_horizontaal", nl: "Duwen (voorwaarts)", en: "Horizontal push" },
  { id: "duwen_verticaal", nl: "Duwen (omhoog)", en: "Vertical push" },
  { id: "trekken_horizontaal", nl: "Roeien", en: "Row" },
  { id: "trekken_verticaal", nl: "Optrekken", en: "Vertical pull" },
  { id: "romp_anti_extensie", nl: "Romp: niet hol trekken", en: "Core: anti-extension" },
  { id: "romp_anti_rotatie", nl: "Romp: niet draaien", en: "Core: anti-rotation" },
  { id: "dragen", nl: "Dragen", en: "Carry" },
  { id: "kuit", nl: "Kuit", en: "Calf" },
];

export type Rol = "Primair" | "Secundair" | "Tertiair";

export const ROL_LABEL: Record<Rol, { nl: string; en: string }> = {
  Primair: { nl: "Hoofdoefening", en: "Main exercise" },
  Secundair: { nl: "Aanvullende oefening", en: "Supporting exercise" },
  Tertiair: { nl: "Voorbereidende oefening", en: "Preparatory exercise" },
};

export type Oefening = {
  code: string;
  naam: string;
  /** Korte omschrijving zoals op de oefenkaart (Nederlands; de kaarten zelf zijn Nederlands). */
  ondertitel: string;
  patroon: Patroon;
  rol: Rol;
  /** Bestandsnaam in /documenten/oefenkaarten/, zonder pad. */
  kaart: `${string}-v7.pdf`;
};

/** De 31 oefenkaarten uit de zestien trainingsprogramma's. */
export const OEFENINGEN: readonly Oefening[] = [
  { code: "P01", naam: "Opstaan van vaste bank", ondertitel: "Rustig gaan zitten en weer opstaan, zonder gewicht", patroon: "squat", rol: "Secundair", kaart: "p01-opstaan-van-vaste-bank-v7.pdf" },
  { code: "P02", naam: "Heupscharnier naar muur", ondertitel: "De heupen naar achteren duwen tot uw billen de muur raken", patroon: "hinge", rol: "Tertiair", kaart: "p02-heupscharnier-naar-muur-v7.pdf" },
  { code: "P03", naam: "Push-up tegen muur", ondertitel: "Push-up staand, handen tegen de muur", patroon: "duwen_horizontaal", rol: "Secundair", kaart: "p03-push-up-tegen-muur-v7.pdf" },
  { code: "P04", naam: "Split squat met steun", ondertitel: "Op en neer in spreidstand, met een hand aan een vaste steun", patroon: "lunge", rol: "Secundair", kaart: "p04-split-squat-met-steun-v7.pdf" },
  { code: "P05", naam: "Dead bug", ondertitel: "Armen en benen bewegen in ruglig, de onderrug blijft stil", patroon: "romp_anti_extensie", rol: "Tertiair", kaart: "p05-dead-bug-v7.pdf" },
  { code: "P06", naam: "Glute bridge", ondertitel: "Bekken optillen vanuit ruglig", patroon: "brug", rol: "Tertiair", kaart: "p06-glute-bridge-v7.pdf" },
  { code: "P07", naam: "Push-up op vaste verhoging", ondertitel: "Push-up met de handen op een bank, box of stang in het rek", patroon: "duwen_horizontaal", rol: "Secundair", kaart: "p07-push-up-op-vaste-verhoging-v7.pdf" },
  { code: "P08", naam: "Lage step-up met steun", ondertitel: "Op een laag platform stappen, met een hand aan een steun", patroon: "lunge", rol: "Secundair", kaart: "p08-lage-step-up-met-steun-v7.pdf" },
  { code: "P09", naam: "Bird dog", ondertitel: "Op handen en knieën tegengestelde arm en been uitstrekken", patroon: "romp_anti_extensie", rol: "Tertiair", kaart: "p09-bird-dog-v7.pdf" },
  { code: "P10", naam: "Goblet squat naar vaste bank", ondertitel: "Squat met een gewicht voor de borst, tot u de bank raakt", patroon: "squat", rol: "Secundair", kaart: "p10-goblet-squat-naar-vaste-bank-v7.pdf" },
  { code: "P11", naam: "Suitcase carry", ondertitel: "Rechtop lopen met gewicht in één hand", patroon: "dragen", rol: "Tertiair", kaart: "p11-suitcase-carry-v7.pdf" },
  { code: "P12", naam: "Pallof press met band", ondertitel: "Armen naar voren duwen tegen een band van opzij, zonder mee te draaien", patroon: "romp_anti_rotatie", rol: "Tertiair", kaart: "p12-pallof-press-met-band-v7.pdf" },
  { code: "P14", naam: "Neutral Grip Chin-Up met bandondersteuning", ondertitel: "Optrekken met de handpalmen naar elkaar, met hulp van een band", patroon: "trekken_verticaal", rol: "Primair", kaart: "p14-neutral-grip-chin-up-met-bandondersteuning-v7.pdf" },
  { code: "P16", naam: "Barbell Back Squat", ondertitel: "Halter-squat met de stang op de rug", patroon: "squat", rol: "Primair", kaart: "p16-barbell-back-squat-v7.pdf" },
  { code: "YYE-0016", naam: "Barbell Bench Press", ondertitel: "Bankdrukken met halter op een vlakke bank", patroon: "duwen_horizontaal", rol: "Primair", kaart: "yye-0016-barbell-bench-press-v7.pdf" },
  { code: "YYE-0022", naam: "Barbell Hip Thrust", ondertitel: "Heupstrekking met de stang op het bekken, schouders op de bank", patroon: "brug", rol: "Secundair", kaart: "yye-0022-barbell-hip-thrust-v7.pdf" },
  { code: "YYE-0049", naam: "Bulgarian Split Squat", ondertitel: "Split squat met de achterste voet op een bank", patroon: "lunge", rol: "Primair", kaart: "yye-0049-bulgarian-split-squat-v7.pdf" },
  { code: "YYE-0095", naam: "Dumbbell Romanian Deadlift", ondertitel: "Heupscharnier met een dumbbell in elke hand", patroon: "hinge", rol: "Secundair", kaart: "yye-0095-dumbbell-romanian-deadlift-v7.pdf" },
  { code: "YYE-0100", naam: "Dumbbell Small Goblet Squat", ondertitel: "Goblet squat met één dumbbell, zonder bank, tot uw eigen diepte", patroon: "squat", rol: "Secundair", kaart: "yye-0100-dumbbell-small-goblet-squat-v7.pdf" },
  { code: "YYE-0127", naam: "Incline Barbell Bench Press", ondertitel: "Schuin bankdrukken met halter, leuning op 30–45 graden", patroon: "duwen_horizontaal", rol: "Primair", kaart: "yye-0127-incline-barbell-bench-press-v7.pdf" },
  { code: "YYE-0136", naam: "Incline Dumbbell Row", ondertitel: "Roeien met twee dumbbells, borst op een schuine bank", patroon: "trekken_horizontaal", rol: "Secundair", kaart: "yye-0136-incline-dumbbell-row-v7.pdf" },
  { code: "YYE-0169", naam: "Paused Barbell Bench Press", ondertitel: "Bankdrukken met 1–2 tellen stil op de borst", patroon: "duwen_horizontaal", rol: "Primair", kaart: "yye-0169-paused-barbell-bench-press-v7.pdf" },
  { code: "YYE-0180", naam: "Push-Ups", ondertitel: "Push-up op de vloer", patroon: "duwen_horizontaal", rol: "Secundair", kaart: "yye-0180-push-ups-v7.pdf" },
  { code: "YYE-0199", naam: "Single Arm Dumbbell Floor Press", ondertitel: "Eenarmig drukken met een dumbbell, liggend op de vloer", patroon: "duwen_horizontaal", rol: "Secundair", kaart: "yye-0199-single-arm-dumbbell-floor-press-v7.pdf" },
  { code: "YYE-0209", naam: "Single Hand Bench Dumbbell Row", ondertitel: "Eenhandig roeien met knie en hand op de bank", patroon: "trekken_horizontaal", rol: "Secundair", kaart: "yye-0209-single-hand-bench-dumbbell-row-v7.pdf" },
  { code: "YYE-0217", naam: "Single Leg Dumbbell Step-Up", ondertitel: "Op een kniehoog platform stappen met dumbbells", patroon: "lunge", rol: "Secundair", kaart: "yye-0217-single-leg-dumbbell-step-up-v7.pdf" },
  { code: "YYE-0229", naam: "Standing Calf Raises", ondertitel: "Op de tenen komen met gestrekte knieën", patroon: "kuit", rol: "Tertiair", kaart: "yye-0229-standing-calf-raises-v7.pdf" },
  { code: "YYE-0230", naam: "Standing Dumbbell Shoulder Press", ondertitel: "Staand twee dumbbells boven het hoofd drukken", patroon: "duwen_verticaal", rol: "Secundair", kaart: "yye-0230-standing-dumbbell-shoulder-press-v7.pdf" },
  { code: "YYE-0242", naam: "Trap Bar Deadlift", ondertitel: "Heffen met de zeshoekige stang, handgrepen naast het lichaam", patroon: "hinge", rol: "Primair", kaart: "yye-0242-trap-bar-deadlift-v7.pdf" },
  { code: "YYE-0261", naam: "TRX Lat Pulldown", ondertitel: "Schuin achterover aan de TRX, uzelf omhoog trekken met de armen boven het hoofd", patroon: "trekken_verticaal", rol: "Secundair", kaart: "yye-0261-trx-lat-pulldown-v7.pdf" },
  { code: "YYE-0268", naam: "TRX Row", ondertitel: "Schuin achterover aan de TRX, de borst naar de handen trekken", patroon: "trekken_horizontaal", rol: "Secundair", kaart: "yye-0268-trx-row-v7.pdf" },
];

/** Webadres-deel van een oefening, gelijk aan `kaartSlug` op yinyanghealth.nl: "Glute bridge" wordt "glute-bridge". */
export function oefeningSlug(naam: string): string {
  return naam
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Pad van de oefenpagina op yinyanghealth.nl. */
export function oefeningPad(o: Pick<Oefening, "naam">): string {
  return `/oefeningen/${oefeningSlug(o.naam)}`;
}

/** Pad van de oefenkaart (pdf) op yinyanghealth.nl. */
export function oefenkaartPad(o: Pick<Oefening, "kaart">): string {
  return `/documenten/oefenkaarten/${o.kaart}`;
}

export function oefeningenPerPatroon(): { patroon: (typeof PATRONEN)[number]; oefeningen: Oefening[] }[] {
  return PATRONEN.map((patroon) => ({
    patroon,
    oefeningen: OEFENINGEN.filter((o) => o.patroon === patroon.id),
  })).filter((g) => g.oefeningen.length > 0);
}

export function vindOefening(code: string): Oefening {
  const o = OEFENINGEN.find((x) => x.code === code);
  if (!o) throw new Error(`Onbekende oefenkaart: ${code}`);
  return o;
}

/**
 * Begrippen in lopende tekst die naar hun vindplaats op yinyanghealth.nl linken
 * (zoals de bronnen in de onderzoeksbibliotheek). De zin moet letterlijk in de
 * tekst staan; alleen de eerste keer wordt een link. Pad op yinyanghealth.nl.
 */
export type TekstLink = { zin: string; pad: string };

const doc = (id: YinYangDocument["id"]) => yinYangDocument(id).bestand;
const oef = (code: string) => oefeningPad(vindOefening(code));

export const YIN_YANG_TEKSTLINKS: { nl: readonly TekstLink[]; en: readonly TekstLink[] } = {
  nl: [
    { zin: "Yin Yang Health", pad: "/" },
    { zin: "ledenboek", pad: doc("route") },
    { zin: "trainingsfilosofie", pad: doc("methode") },
    { zin: "nulmeting", pad: doc("meten") },
    { zin: "zestien trainingsprofielen", pad: doc("profielen") },
    { zin: "zestien trainingsprogramma's", pad: doc("programmas") },
    { zin: "oefenbibliotheek", pad: "/oefeningen" },
    { zin: "oefenkaart", pad: "/oefeningen" },
    { zin: "drie voedingsroutes", pad: doc("voeding") },
    { zin: "herstel", pad: doc("herstel") },
    { zin: "in de buitenlucht", pad: "/buiten-trainen" },
    { zin: "squat", pad: oef("P16") },
    { zin: "deadlift", pad: oef("YYE-0242") },
    { zin: "bankdrukken", pad: oef("YYE-0016") },
    { zin: "roeien", pad: oef("YYE-0268") },
    { zin: "opstaan van een bank", pad: oef("P01") },
    { zin: "push-up tegen de muur", pad: oef("P03") },
    { zin: "tarieven", pad: "/aanbod" },
    { zin: "gratis proeftraject", pad: "/gratis-proeftraject" },
    { zin: "David en Roberto", pad: "/over-ons" },
  ],
  en: [
    { zin: "Yin Yang Health", pad: "/" },
    { zin: "members' handbook", pad: doc("route") },
    { zin: "training philosophy", pad: doc("methode") },
    { zin: "baseline assessment", pad: doc("meten") },
    { zin: "sixteen training profiles", pad: doc("profielen") },
    { zin: "sixteen training programmes", pad: doc("programmas") },
    { zin: "exercise library", pad: "/oefeningen" },
    { zin: "exercise card", pad: "/oefeningen" },
    { zin: "three nutrition routes", pad: doc("voeding") },
    { zin: "recovery", pad: doc("herstel") },
    { zin: "outdoors", pad: "/buiten-trainen" },
    { zin: "squat", pad: oef("P16") },
    { zin: "deadlift", pad: oef("YYE-0242") },
    { zin: "bench press", pad: oef("YYE-0016") },
    { zin: "row", pad: oef("YYE-0268") },
    { zin: "standing up from a bench", pad: oef("P01") },
    { zin: "wall push-up", pad: oef("P03") },
    { zin: "rates", pad: "/aanbod" },
    { zin: "free trial", pad: "/gratis-proeftraject" },
    { zin: "David and Roberto", pad: "/over-ons" },
  ],
};

/** Alle paden op yinyanghealth.nl die deze site gebruikt (voor de live controle). */
export function alleYinYangPaden(): string[] {
  const paden = new Set<string>(["/", "/oefeningen"]);
  for (const d of YIN_YANG_DOCUMENTEN) paden.add(d.bestand);
  for (const o of OEFENINGEN) {
    paden.add(oefeningPad(o));
    paden.add(oefenkaartPad(o));
  }
  for (const l of [...YIN_YANG_TEKSTLINKS.nl, ...YIN_YANG_TEKSTLINKS.en]) paden.add(l.pad.split("#")[0]);
  return [...paden].sort();
}
