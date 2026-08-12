---
version: alpha
name: REZA Health & Performance
description: >
  Huisstijl voor de REZA Health & Performance-website en de REZA
  Strength Log-app — één merk, twee codebases. Bron van waarheid is
  src/app/globals.css (website) en src/styles.css (app, repo
  rtyyn68dsf-rgb/REZA-); dit bestand documenteert diezelfde tokens
  zodat mens en coding agent (op beide repo's) ze consistent kunnen
  toepassen zonder de CSS te hoeven doorzoeken.
colors:
  primary: "#d4af37"
  primary-light: "#e2be4c"
  primary-dark: "#9e7f1e"
  primary-border: "#806514"
  background: "#121212"
  surface: "#1f1f1f"
  foreground: "#ffffff"
  muted: "#b7b7b7"
  subtle: "#7f7f7f"
  border: "#343434"
  divider: "#2b2b2b"
  error: "#e2665c"
typography:
  h1:
    fontFamily: Fraunces
    fontSize: 2.75rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  h2:
    fontFamily: Fraunces
    fontSize: 1.875rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.15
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
    fontWeight: 400
    lineHeight: 1.6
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
  control: 10px
  surface: 16px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 56px
  "2xl": 112px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.control}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-light}"
  button-primary-pressed:
    backgroundColor: "{colors.primary-dark}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.surface}"
  field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
  field-border:
    backgroundColor: "{colors.border}"
  button-secondary-border:
    backgroundColor: "{colors.primary-border}"
  divider:
    backgroundColor: "{colors.divider}"
  text-body:
    textColor: "{colors.muted}"
    typography: "{typography.body-md}"
  text-caption:
    textColor: "{colors.subtle}"
---

## Overview

REZA Health & Performance is een premium 1-op-1/1-op-2 begeleidingsmerk
op het gebied van kracht, gezondheid en prestatie — geen massaproductie
van trainingsschema's. De huisstijl moet "rust + vertrouwen + kracht +
menselijke warmte" uitstralen: zwart als basis (nooit vlak-plat — een
zeer subtiele filmkorrel geeft het diepte), metallic/champagnegoud als
enige accentkleur, en een combinatie van een warm editoriaal serif voor
koppen met een rustig, humanistisch sans-serif voor body-tekst.

De website is bewust altijd donker (geen light/dark-toggle). De REZA
Strength Log-app (repo `rtyyn68dsf-rgb/REZA-`) deelt exact dezelfde
kleur-, radius- en typografietokens, maar is functioneel/data-dicht in
plaats van editorial — koppen blijven daar de getrackte hoofdletter-
labelstijl in plaats van het Fraunces-serif, en interactieve feedback
(bv. knop-hover) blijft minimaal omdat gebruikers die elementen
tientallen keren per dag zien (sets loggen) in plaats van incidenteel
(marketingpagina).

Directe klantfeedback (11 aug 2026) verving een eerdere, kille versie
van dit systeem — platte goudkleur, scherpe 2px-hoeken, een strak
geometrisch lettertype — door de warmere waarden die dit bestand nu
documenteert. Zie de git-geschiedenis van beide repo's voor de
volledige motivatie per wijziging.

## Colors

- **Primary (#d4af37 / "goud"):** het enige accent, uitsluitend voor de
  belangrijkste actie op een scherm — primaire CTA-knoppen, actieve
  navigatie-status, kernaccenten in het logo. `primary-light`
  (#e2be4c) en `primary-dark` (#9e7f1e) zijn de lichtste/donkerste
  stops van dezelfde gouden gradient (`linear-gradient(135deg,
  primary-light 0%, primary 55%, primary-dark 100%)`), gebruikt op
  knoppen en de hero-gloed zodat knop en logo uit hetzelfde
  "materiaal" ogen. `primary-border` (#806514) is de gedempte
  randkleur voor secundaire knoppen/focus-states.
- **Background (#121212) / Surface (#1f1f1f):** bijna-zwart canvas met
  één stap lichtere kaartvlakken erbovenop — nooit een zuiver `#000`,
  dat oogt goedkoop tegenover het warme goud.
- **Foreground (#ffffff) / Muted (#b7b7b7) / Subtle (#7f7f7f):**
  aflopende tekstnadruk — primaire tekst, body-tekst, terughoudende
  metadata/bijschriften.
- **Border (#343434) / Divider (#2b2b2b):** terughoudende, bijna
  onzichtbare scheidingen; contrast komt van typografie en ruimte, niet
  van randen.
- **Error (#e2665c):** een gedempte, warme koraalrood — bewust géén
  felle alarmkleur, moet passen bij het zwart/goud-palet zonder als
  tweede schreeuwerig accent naast goud te concurreren.

Overmatig goud is een expliciete valkuil: één primary-knop of accent
per view, niet meerdere naast elkaar.

## Typography

Twee lettertypefamilies, elk met een duidelijke rol: **Fraunces** (warm
editorial serif, italic voor accentwoorden) voor grote koppen op
marketingcontent, en **Plus Jakarta Sans** (rondere, humanistische
sans-serif) voor al het overige — body-tekst, labels, UI-tekst in beide
codebases. Plus Jakarta Sans verving Inter Tight sitebreed nadat de
klant het eerdere lettertype "blokkerig" noemde; de rondere
letterspatiëring van Jakarta Sans is de directe correctie daarop.

- **H1/H2 (Fraunces, gewicht 500):** normale hoofdletters, geen
  all-caps — een grote getrackte all-caps serif oogt al snel log.
  Cursieve stukken markeren één accentwoord per kop, niet meer.
- **H3 (Plus Jakarta Sans, uppercase, 0.14em tracking):** de getrackte
  label-stijl, gecombineerd met een groot Fraunces-statement erboven —
  klein/getrackt label + groot warm serif is het herkenbare
  boetiekpatroon van dit merk. In de app (geen Fraunces-koppen) is dit
  de enige kopstijl.
- **Body (Plus Jakarta Sans, 1.0625rem/1.6):** rustige, ruime
  regelafstand voor lange leesparagrafen.
- **Label-caps (0.24em tracking):** kleine gouden eyebrow-labels boven
  een kop (bv. "PERSONAL TRAINING").

## Layout

Fluid, editorial ritme in plaats van een strak grid: sectie-afstand
schaalt via `clamp()` tussen `spacing.xl` (mobiel) en `spacing.2xl`
(desktop) zodat het ritme nooit te krap of te overweldigend oogt. Twee
containerbreedtes: leesbreedte voor tekst/formulieren, volledige
sectiebreedte voor grids/hero's. De app is single-column en
mobile-first (het is primair een onderweg-te-gebruiken logboek), met
een compacte topnav in plaats van een marketing-hero.

## Elevation & Depth

Geen zware drop-shadows. Diepte komt van (1) een zeer subtiele
filmkorrel-textuur over de hele viewport (SVG-turbulence, 3.5%
dekking, `mix-blend-mode: overlay`), (2) een dun binnenlicht bovenaan
knoppen/kaarten (`inset 0 1px 0 rgba(255,255,255,0.3-0.35)`) dat ze als
eigen materiaal laat ogen in plaats van platte kleurvlakken, en (3) een
ingetogen gouden gloed bij hover/focus op interactieve elementen — nooit
gestapeld, één laag per element.

## Shapes

Klein en consistent afgerond (`rounded.control` = 10px op knoppen,
formuliervelden en navigatie-items; `rounded.surface` = 16px op
kaarten) — net genoeg zachtheid om warm te ogen, expliciet géén
bubbly `rounded-2xl`/pill-vorm. Scherpe 0-2px hoeken werden als te
blokkerig/koud beoordeeld; volledig afgeronde shadcn-achtige kaarten
zijn evenzeer verboden — dit systeem zit bewust tussen die twee
uitersten in.

## Components

- **button-primary:** de gouden gradient-vulling, donkere tekst,
  `rounded.control`. Op de website: geanimeerde gradient-shift +
  gloed bij hover (incidenteel gezien element — marketing-CTA). In de
  app: alleen het statische materiaal + brightness-hover, géén
  bewegingslaag (element wordt tientallen keren per dag gebruikt).
- **button-secondary:** warme, licht getinte surface-vulling met
  gouden rand/tekst — geen kale transparante outline.
- **card:** `surface`-achtergrond, `rounded.surface`, dun binnenlicht
  bovenaan. Hover-lift (`-translate-y-0.5` + gouden gloed) alleen als
  de kaart daadwerkelijk klikbaar is.

## Do's and Don'ts

- Do: één primary-knop (goud) als belangrijkste actie per view.
- Do: `prefers-reduced-motion` altijd respecteren — kleur-/
  opacity-feedback blijft staan, transform-beweging valt weg.
- Do: dezelfde tokens in website én app aanhouden; wijzig je een
  kleur/radius/font hier, werk beide `src/app/globals.css` (website)
  en `src/styles.css` (app) bij.
- Don't: een tweede accentkleur naast goud toevoegen.
- Don't: volledig transparante "outline-only" knoppen — secundaire
  knoppen krijgen altijd een eigen (subtiele) vulling.
- Don't: `rounded-xl`/pill-vormen op kaarten, en niet terug naar
  volledig scherpe 0-2px hoeken.
- Don't: animaties toevoegen op elementen die gebruikers tientallen
  keren per dag zien (bv. de log-knoppen in de app) — feedback daar
  blijft kleur/schaal, geen doorlopende beweging.
