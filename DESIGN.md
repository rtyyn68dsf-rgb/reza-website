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

## Uitbreiding 15-08-2026 — Fotografie & Evidence Level Badges

Visuele-upgrade-opdracht (Senior Visual Director-rol, 7/10 → 9+/10).
Dit is een **uitbreiding** op Concept 1, geen pivot: bestaande tokens,
componenten en het "geen shadow/glow/gradient"-verbod blijven exact
zoals hieronder gedocumenteerd. Twee nieuwe systemen, plus één
tokenwijziging, vormen vanaf nu de nieuwe ondergrens (REZA Visual
Standard: eenmaal bereikt niveau is nooit meer een stap terug).

### Photography Placeholder System

**HUIDIG (vóór 15-08):** de drie plekken waar fotografie van Roberto
hoort — homepage-hero, "Achter REZA"/Over REZA, Begeleiding — toonden
óf het geanimeerde merkmerk (`HeroLogo`), óf helemaal geen beeld. Over
REZA, de meest persoonlijke pagina van de site, had geen enkele
afbeelding.

**VOORGESTELD:** een nieuwe `PortraitFrame`-component
(`src/components/ui/PortraitFrame.tsx`) op alle drie de voorgeschreven
fotomomenten:
- Foto 1 (Roberto zelf trainend) — homepage-hero, i.p.v. `HeroLogo`.
- Foto 2 ("Hallo, ik ben Roberto") — homepage "Achter REZA" + Over
  REZA-pagina (dezelfde scène, twee plekken).
- Foto 3 (Roberto die een cliënt begeleidt) — Begeleiding-pagina.

Elk kader is een leeg, art-directed beeldvlak: neutrale hairline-rand
(`--border`, `--radius-surface`), vier kleine hoekmarkeringen in
`--gold-hairline` (viewfinder-motief, geen vulling/schaduw) en een
onderstrip met een getrackt bracket-label (`[ FOTOGRAFIE 1/3 — Kracht &
performance ]`, zelfde patroon als de hero-eyebrow) plus de exacte
shot-instructie. Content komt uit `dictionary.photography` (NL/EN).

**WAAROM:** de opdracht vraagt om deze drie scènes nú al in de UI te
verankeren, niet pas na de fotoshoot. Er bestaat geen tool om
fotorealistische AI-portretten van een echte, naam-gekoppelde persoon
te genereren — en dat zou ook niet wenselijk zijn: een gefabriceerd
"Roberto"-gezicht zou later alsnog vervangen moeten worden en oogt tot
die tijd als een onwaarheid, niet als vooruitgang. Een premium leeg
kader met exacte art-direction is eerlijker (het beweert niets dat niet
klopt), professioneler ogend dan een kale "IMAGE HERE"-placeholder, én
direct bruikbaar als briefing voor een fotograaf. Zodra echte foto's er
zijn, vervangt een `<Image>` het kader 1-op-1 — geen component-
herstructurering nodig.

**Regels:** geen tweede accentkleur, geen shadow/glow (idem knoppen/
kaarten), radius-surface (4px), altijd `dictionary.photography`-tekst
gebruiken — nooit een nieuwe beschrijving losstaand in een pagina
hardcoden.

### Evidence Level Badge (Science Space)

**HUIDIG:** elke rating (A/B/C/D) in de evidence library kreeg exact
dezelfde vlakke gouden rand — scanbaar per rij, niet scanbaar over de
hele bibliotheek: het oog kon "sterkste bewijslast" niet in één blik
onderscheiden van "zwakste bewijslast" over 160 studies.

**VOORGESTELD:** een gedeelde `EvidenceBadge`-component
(`src/components/research/EvidenceBadge.tsx`, gebruikt in
`ResearchCard` en de studie-detailpagina) met een toon per graad:
- **A** — volle `--gold`-rand + gouden tekst + zeer lichte gouden was (6%).
- **B** — `--gold-hairline`-rand, gewone voorgrondtekst.
- **C** — gewone `--border`-rand, gedempte tekst.
- **D** — `--error`-rand/tekst (bestaande systeemkleur voor "niet
  bruikbaar", geen nieuwe hue).
Vanaf `sm` toont de badge ook de volledige graad-omschrijving (bv. "A
Hoog vertrouwen") naast de letter, opgehaald uit `onderzoeken.ratings`
— geen aparte, dubbel onderhouden tekst.

Daarnaast is er een tweede, onafhankelijke filterrij (Niveau A/B/C/D)
toegevoegd naast de bestaande pijlerfilter in `ResearchLibrary`,
client-side AND-gecombineerd.

**WAAROM:** richtlijn vraagt expliciet "duidelijke Evidence Level
Badges … en strakke scannabiliteit". Vier identieke badges naast elkaar
beantwoordt de eerste eis niet. De toon-mapping gebruikt uitsluitend
al bestaande tokens (verschillende dekking van hetzelfde goud, plus de
al aanwezige `--error`-kleur) — geen tweede accentkleur naast goud
(richtlijn blijft: "één accent per view"). Een gouden vulling is
bewust beperkt tot rating A (de sterkste claim in de bibliotheek), niet
op alle vier de graden — anders zou de hele bibliotheek "overmatig
goud" ogen, precies de valkuil die de richtlijn benoemt.

### Animatiesnelheid: 0.15s als harde ondergrens

**HUIDIG:** `--duration-fast` (Button-/Card-hover) stond op 160ms.

**VOORGESTELD:** `--duration-fast` naar 150ms. De Header-hamburger-
transities zijn meeverlaagd van 200ms naar 150ms voor consistentie.
Button-ghost-underline (300ms) en `Reveal`-sectie-intredes (600ms)
zijn **bewust ongewijzigd** gelaten.

**WAAROM:** "Ultra-fast & direct (0.15s transitions / instant tactile
feedback)" staat nu als harde regel in de opdracht, niet meer als
richtwaarde — 160ms rondde daar niet meer exact op af. De twee
uitzonderingen zijn geen tactiele UI-feedback (die tientallen keren per
dag wordt gezien) maar eenmalige "marketing/explanatory"-animaties per
paginabezoek (emil-design-eng-skill-onderscheid, al vastgelegd in
Tip #002) — die sneller maken zou ze goedkoop laten aanvoelen in
plaats van premium, wat de richtlijn evenzeer verbiedt.

## Uitbreiding 15-08-2026, ronde 2 — richting 9/10

Vervolg op de fotografie/evidence-badge-ronde van dezelfde dag. Twee
nieuwe, spaarzaam ingezette editorial devices plus één consistentie-fix.

### Pull Quote

**HUIDIG:** geen enkele pagina had een visueel uitgelicht statement —
elke alinea woog even zwaar, ook de zinnen die het sterkst de
merkpositionering dragen (bv. "Techniek is geen inleiding op de
training. Het is de training.").

**VOORGESTELD:** nieuwe `PullQuote`-component
(`src/components/ui/PullQuote.tsx`): grote Playfair Display-tekst (nooit
cursief, zelfde regel als h1/h2), enige accent een gouden hairline-regel
links, geen quote-glyph/achtergrondvulling/shadow. Gebruikt op Over
REZA en Begeleiding, telkens met een zin die **verbatim** al in de
dictionary stond — geen nieuwe marketingtaal, alleen een bestaande,
goedgekeurde zin visueel uitgelicht.

**WAAROM:** richtlijn vraagt "haarscherpe typografische hiërarchie" —
een pagina zonder enige gewichtsvariatie tussen zinnen bereikt dat
plafond niet, hoe goed de copy ook is. Verbatim hergebruik i.p.v. nieuw
schrijven voorkomt het risico op verzonnen/overdreven claims.

### Proof Strip (homepage evidence-teaser)

**HUIDIG:** `ResearchTeaser` op de homepage was tekst + knop, zonder
enig cijfer — de bewijskracht van de bibliotheek (160 publicaties, vijf
pijlers, A–D-schaal) was pas zichtbaar ná de klik naar `/onderzoeken`.

**VOORGESTELD:** een kleine, data-driven statregel (drie kerncijfers)
vóór de CTA, berekend uit `studies.length`/`pillarOrder.length` in
`src/data/studies.ts` — nooit hardcoded, kan dus niet uit sync raken met
de echte bibliotheek. Cijfer in goud, label in gedempte
`subtle-foreground` (bewust **niet** de `text-eyebrow`-utility, die
forceert altijd goud — dat zou "twee accenten per stat" geven).

**WAAROM:** een cijfer-bewijs vóór de klik verhoogt het vertrouwen op
het punt waar een bezoeker beslist of hij doorklikt, en is per
definitie niet verzonnen omdat het rechtstreeks uit de brondata komt.

### Consistentiefix: Contact-reassurancelijst

Contact's "Wat u kunt verwachten" gebruikte een losse bullet-lijst
terwijl Method/Werkwijze/Science dezelfde soort opsomming al als
genummerde 01/02/03-lijst tonen. Uitgelijnd op hetzelfde patroon — geen
nieuwe stijl, alleen consistentie tussen pagina's die dezelfde
inhoudelijke vorm (korte titel + toelichting) delen.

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
- **portrait-frame** (15-08-2026, zie "Photography Placeholder System"):
  leeg beeldkader met hairline-rand, vier `gold-hairline`-hoekmarkeringen
  en een onderstrip met bracket-eyebrow + art-direction-tekst. Alleen de
  hoekmarkeringen en het label zijn goud — de kaderrand zelf blijft
  neutrale `border`, net als `card`.
- **evidence-badge** (15-08-2026, zie "Evidence Level Badge"): rating-
  afhankelijke toon (A = volle goud, B = gold-hairline, C = neutrale
  border, D = `error`) i.p.v. één vaste stijl voor alle vier de graden.
- **pull-quote** (15-08-2026 ronde 2): Playfair Display, nooit cursief,
  gouden hairline-regel links als enige accent, geen quote-glyph.
- **proof-strip** (15-08-2026 ronde 2, `ResearchTeaser`): cijfer in
  goud, label in `subtle-foreground` (nooit `text-eyebrow`, die is
  altijd goud) — voorkomt twee accenten binnen één stat.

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
