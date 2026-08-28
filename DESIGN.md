---
version: alpha
name: REZA Health & Performance
description: >
  Huisstijl voor de REZA Health & Performance-website. Bron van waarheid
  is src/app/globals.css; dit bestand documenteert diezelfde tokens
  zodat mens en coding agent ze consistent kunnen toepassen zonder de
  CSS te hoeven doorzoeken. Sinds 14-08-2026 (zie "Herziening
  14-08-2026" hieronder) is dit systeem NIET MEER identiek aan de REZA
  Strength Log-app (repo rtyyn68dsf-rgb/REZA-, src/styles.css) — de app
  draait nog op de vorige (11-aug) tokenset. Behandel de twee als
  tijdelijk uit sync totdat de app-pivot apart is uitgevoerd.
colors:
  gold: "#d4af37"
  gold-border: "#d4af37"
  gold-hairline: "rgba(212,175,55,0.12)"
  background: "#0b0c0e"
  surface: "#111317"
  foreground: "#eaeaea"
  muted: "#9a9a9a"
  subtle: "#6e6e6e"
  border: "rgba(255,255,255,0.08)"
  divider: "rgba(255,255,255,0.08)"
  error: "#e2665c"
typography:
  h1:
    fontFamily: Playfair Display
    fontStyle: normal
    fontSize: 2.75rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  h2:
    fontFamily: Playfair Display
    fontStyle: normal
    fontSize: 1.875rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0.14em
  h4:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.3125rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.0625rem
    fontWeight: 300
    lineHeight: 1.75
    letterSpacing: 0.005em
  lead:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.3125rem
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.24em
rounded:
  control: 2px
  surface: 4px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 80px
  "2xl": 160px
components:
  button-primary:
    backgroundColor: transparent
    borderColor: "{colors.gold-border}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "rgba(212,175,55,0.08)"
  button-secondary:
    backgroundColor: transparent
    borderColor: "{colors.gold-hairline}"
    textColor: "{colors.gold}"
    rounded: "{rounded.control}"
  button-secondary-hover:
    borderColor: "{colors.gold-border}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.gold}"
    underline: "expands on hover, 1px, 300ms"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.surface}"
    borderColor: "{colors.border}"
  field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
  field-border:
    backgroundColor: "{colors.border}"
  divider:
    backgroundColor: "{colors.divider}"
  text-body:
    textColor: "{colors.muted}"
    typography: "{typography.body-md}"
  text-caption:
    textColor: "{colors.subtle}"
---

## Herziening 14-08-2026 — Concept 1: "The Private Atelier"

Dit systeem is op 14-08-2026 bewust teruggedraaid van het warme,
gradient/rounded-systeem hieronder in "Overview" beschreven, naar een
vlakker, scherper, stiller editorial systeem — op expliciet verzoek,
niet als ongeautoriseerde regressie. Dat verdient een aparte sectie
omdat het letterlijk de dingen terugdraait die de 11-aug-2026-
klantfeedback net had gecorrigeerd:

| | Vóór 14-08 (11-aug-systeem) | Na 14-08 (Concept 1) |
|---|---|---|
| Goud | Gradient (`primary-light → primary → primary-dark`) | 100% vlak mat goud (`#d4af37`), geen gradient |
| Hoeken | 10px (knoppen) / 16px (kaarten) | 2px (knoppen) / 4px (kaarten) |
| Kop-lettertype | Fraunces, met italic-accenten | Playfair Display, nooit italic |
| Knop-/kaartdiepte | Binnenlicht + gouden gloed bij hover | Geen shadow/glow — alleen kleur-only randfeedback |
| Sectie-ritme | `clamp(…, 112px)` | `clamp(…, 160px)` |

Deze pivot is opnieuw geautoriseerd na expliciete bevestiging (zie
sessienotitie 14-08-2026); zonder die bevestiging was dit teruggewezen
als een regressie naar precies wat op 11-aug al werd afgekeurd.
**Nog niet meegenomen: de REZA Strength Log-app** (repo
`rtyyn68dsf-rgb/REZA-`) deelde tot deze pivot exact dezelfde tokens
(zie "Overview" hieronder) — die app draait nu nog op de 11-aug-
waarden. Behandel de twee merken als tijdelijk uit sync totdat iemand
de app-pivot apart uitvoert en beide weer expliciet gelijktrekt.

## Herziening 21-08-2026 — Gemini visuele audit

Op 21-08-2026 leverde Gemini (als Visual Excellence Agent) een visuele audit
op (`REZA_HEALTH_WEBSITE_VISUAL_AUDIT.md`) die Concept 1 bevestigt maar vier
gerichte verfijningen aandraagt — geen nieuwe richting, wel scherpere
uitvoering van dezelfde "Private Atelier"-taal:

1. **Mobiele sectie-afstand:** de ondergrens van `--space-section-y` week af
   van wat "Layout" hieronder al beschreef (`spacing.xl`–`spacing.2xl`) —
   56px in plaats van de gedocumenteerde 80px. Op mobiel stond de
   sectie-afstand daardoor te dicht bij de vaste interne kop→grid-afstand
   (`mt-12`, 48px), wat als "compacte lijst" oogde. Ondergrens
   gecorrigeerd naar 80px (`spacing.xl`), bovengrens (160px) ongewijzigd.
   `--space-section-y-tight` evenredig meegeschaald (40px → 56px
   ondergrens) omdat vrijwel elke binnenpagina uitsluitend dit "tight"-
   ritme gebruikt.
2. **h3-lineHeight:** verkleind van 1.15 naar 1.1 (zie `typography.h3`
   hierboven) voor een compacter, editorial-serieuzer ritme t.o.v. de
   Playfair-koppen ernaast. h4 blijft op 1.15.
3. **Card-grid gap:** de drie `<Card>`-grids met de kleinste gap (`gap-5`,
   20px — Pijlers, Vorm, Begeleidingsvorm) opgehoogd naar `gap-6`/`sm:gap-8`
   zodat de negatieve ruimte tussen kaarten dezelfde schaal volgt als de
   kaart z'n eigen binnenpadding (`p-6 sm:p-8`) in plaats van een losse
   ad-hoc waarde — consistente "negatieve ruimte", zonder de grotere
   index-lijst-gaps (ForWho/Method, bewust ander patroon per Do's/Don'ts
   hieronder) aan te passen.
4. **Filmkorrel op retina:** dekking van `body::before` verlaagd naar 2,5%
   op high-density schermen (`min-resolution: 2dppx`), 3,5% blijft
   ongewijzigd op standaardschermen — voorkomt dat de korrel op
   scherpere schermen als ruis i.p.v. filmdiepte leest.

Zie de audit zelf en `REZA_HEALTH_WEBSITE_HANDOFF.md` voor de volledige
motivatie en het geraakte-bestanden-overzicht.

## Overview

REZA Health & Performance is een premium 1-op-1/1-op-2 begeleidingsmerk
op het gebied van kracht, gezondheid en prestatie — geen massaproductie
van trainingsschema's. Concept 1: The Private Atelier vraagt om
"discrete luxury, extreme restraint, editorial space" — zwart als basis
(nooit vlak-plat — een zeer subtiele filmkorrel geeft het diepte),
mat champagnegoud als enige accentkleur (nooit een gradient of gloed),
en een combinatie van een stil editorial serif voor koppen (nooit
cursief) met een rustig, humanistisch sans-serif voor body-tekst.

De website is bewust altijd donker (geen light/dark-toggle).

> **Historie (vóór 14-08-2026):** de REZA Strength Log-app (repo
> `rtyyn68dsf-rgb/REZA-`) deelde tot deze pivot exact dezelfde kleur-,
> radius- en typografietokens; koppen bleven daar de getrackte
> hoofdletter-labelstijl in plaats van het display-serif, en
> interactieve feedback (bv. knop-hover) bleef minimaal omdat
> gebruikers die elementen tientallen keren per dag zien (sets loggen)
> in plaats van incidenteel (marketingpagina). Zie "Herziening
> 14-08-2026" hierboven voor de huidige (uit-sync) status.
>
> Directe klantfeedback (11 aug 2026) verving een eerdere, kille versie
> van dit systeem — platte goudkleur, scherpe 2px-hoeken, een strak
> geometrisch lettertype — door warmere waarden. De 14-08-pivot draait
> dat bewust weer terug; zie git-geschiedenis van beide repo's voor de
> volledige motivatie per wijziging.

## Colors

- **Gold (#d4af37):** het enige accent, uitsluitend voor de
  belangrijkste actie op een scherm — CTA-randen, actieve
  navigatie-status, kernaccenten in het logo. Altijd 100% vlak (matte
  only) — richtlijn verbiedt expliciet gradients en gloed-effecten.
  Twee randtoepassingen van hetzelfde goud: `gold-border` (volle
  dekking, zichtbare 1px-rand op primaire CTA's) en `gold-hairline`
  (12%-dekking, bijna onzichtbaar, voor kaartranden en de subtielere
  navigatie-CTA).
- **Background (#0b0c0e) / Surface (#111317):** bijna-zwart canvas met
  één stap lichtere kaartvlakken erbovenop — nooit een zuiver `#000`.
- **Foreground (#eaeaea) / Muted (#9a9a9a) / Subtle (#6e6e6e):**
  aflopende tekstnadruk — primaire tekst (been-wit, nooit zuiver wit),
  body-tekst, terughoudende metadata/bijschriften.
- **Border / Divider (beide `rgba(255,255,255,0.08)`):** terughoudende,
  bijna onzichtbare scheidingen; contrast komt van typografie en
  ruimte, niet van randen.
- **Error (#e2665c):** een gedempte, warme koraalrood — bewust géén
  felle alarmkleur, moet passen bij het zwart/goud-palet zonder als
  tweede schreeuwerig accent naast goud te concurreren. Ongewijzigd
  door de 14-08-pivot.

Overmatig goud is een expliciete valkuil: één accent per view, niet
meerdere naast elkaar. Geen tweede accentkleur naast goud toevoegen.

## Typography

Twee lettertypefamilies, elk met een duidelijke rol: **Playfair
Display** (stil editorial serif, altijd normaal — nooit cursief) voor
grote koppen op marketingcontent, en **Plus Jakarta Sans** (rondere,
humanistische sans-serif, gewicht 300/400) voor al het overige —
body-tekst, labels, UI-tekst.

- **H1/H2 (Playfair Display, gewicht 500, letter-spacing -0.02em):**
  normale hoofdletters, geen all-caps, nooit cursief.
- **H3/sub-headings/badges/index-labels (Plus Jakarta Sans, uppercase,
  0.14–0.24em tracking, 10–12px):** de getrackte label-stijl,
  gecombineerd met een groot Playfair Display-statement erboven —
  klein/getrackt label + groot serif is het herkenbare
  boetiekpatroon van dit merk.
- **Body (Plus Jakarta Sans, 1.0625rem/1.75, gewicht 300–400):** ruime
  regelafstand (verhoogd van 1.6 naar 1.75) voor moeiteloze
  leesbaarheid op lange paragrafen.
- **Label-caps (0.24em tracking):** kleine gouden eyebrow-labels boven
  een kop (bv. "[ SYSTEM // REZA HEALTH & PERFORMANCE ]" in de hero).

## Layout

Fluid, editorial ritme in plaats van een strak grid: sectie-afstand
schaalt via `clamp()` tussen `spacing.xl` (mobiel) en `spacing.2xl`
(desktop, nu 160px — richtlijn vraagt 120–160px "maximum breathable
space", was 112px) zodat het ritme nooit te krap of te overweldigend
oogt. Twee containerbreedtes: leesbreedte voor tekst/formulieren,
volledige sectiebreedte (max 1280px) voor grids/hero's. Content- en
detailsecties gebruiken waar passend een asymmetrische kolomverdeling
(bv. een smallere kolom met label/koptekst naast een bredere
inhoudskolom) om een print-editoriale indruk te wekken.

## Elevation & Depth

Geen drop-shadows, geen box-shadow-gloed — richtlijn 3 verbiedt dit
expliciet ("STRICTLY PROHIBITED"). Diepte komt uitsluitend van (1) een
zeer subtiele filmkorrel-textuur over de hele viewport (SVG-turbulence,
3,5% dekking, `mix-blend-mode: overlay`) en (2) een zeer zachte,
eenmalige gouden achtergrondwas (radial, 8% dekking) op hero-/
sectieachtergronden — nooit gestapeld, nooit als schaduw/gloed op een
individueel element (knop, kaart). Interactieve feedback is kleur-only:
een randkleur die verschuift van hairline (12%) naar volle dekking, of
een tekstkleur die naar goud gaat.

## Shapes

Vlak en scherp (`rounded.control` = 2px op knoppen, formuliervelden en
badges; `rounded.surface` = 4px op kaarten en het hero-beeldkader) —
richtlijn verbiedt expliciet `rounded-full`/pil-vormen; alleen
`rounded-sm`/`rounded-none`-achtige waarden zijn toegestaan. Dit is een
bewuste terugkeer naar de scherpere hoeken die de 11-aug-feedback nog
afkeurde (zie "Herziening 14-08-2026" hierboven) — vandaar dat dit
bewust en herhaaldelijk als geautoriseerde pivot staat gedocumenteerd,
niet als incidentele stijlkeuze van een los component.

## Components

- **button-primary:** transparante achtergrond, 1px vlakke gouden rand
  (`gold-border`), tekst in `foreground` (niet in goud). Hover
  verschuift de achtergrond naar een nauwelijks zichtbare gouden was
  (8% dekking) — geen kleurflip, geen gloed.
- **button-secondary:** dezelfde vlakke stijl maar met een bijna
  onzichtbare 12%-gouden hairline-rand (`gold-hairline`) en gouden
  tekst — de subtielere variant, gebruikt in de navigatie-CTA. Hover
  verdiept de rand naar volle dekking.
- **button-ghost:** pure tekstknop in goud met een 1px onderlijn die
  bij hover van 0 naar volle breedte schaalt (300ms) — geen statische
  underline meer.
- **card:** `surface`-achtergrond, `rounded.surface` (4px), hairline-
  rand (`border`). `interactive`-kaarten verschuiven de rand naar
  `gold-hairline` bij hover — geen lift, geen schaduw.

## Do's and Don'ts

- Do: één primaire CTA (vlak goud) als belangrijkste actie per view.
- Do: `prefers-reduced-motion` altijd respecteren — kleurfeedback
  blijft staan, transform-beweging valt weg.
- Do: bibliografische/data-lijsten (bv. de evidence library) als
  index-lijst met kolomkoppen en 1px-scheidingslijnen presenteren,
  niet als kaartgrid.
- Don't: een tweede accentkleur naast goud toevoegen.
- Don't: een gradient-vulling of box-shadow-gloed op knoppen/kaarten
  terugzetten — richtlijn 3 verbiedt dit expliciet, ook al "oogt het
  warmer".
- Don't: `rounded-full`/pil-vormen, of het 10px/16px-afrondingsritme
  van vóór 14-08 terugzetten zonder een even expliciete, opnieuw
  geautoriseerde pivot als deze.
- Don't: cursieve koppen (H1/H2) — accentwoorden krijgen alleen een
  kleurwissel (goud), geen lettervorm-wissel.
- Don't: deze tokens wijzigen zonder ook `src/app/globals.css` bij te
  werken (en vice versa) — en zonder de app-pivot-status hierboven na
  te kijken vóórdat je aanneemt dat de REZA-app dezelfde waarden heeft.
