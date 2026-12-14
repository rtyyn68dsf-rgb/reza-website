---
version: "2.1"
name: REZA Health & Performance — Het Folio
description: >
  Canoniek ontwerpsysteem van rezahealthandperformance.nl sinds de redesign van
  14 oktober 2026. Bron van waarheid in code is src/app/globals.css; dit bestand
  beschrijft exact dezelfde waarden. Wie het een wijzigt, wijzigt het ander mee
  in dezelfde commit. Er bestaat geen tweede of oud systeem naast dit systeem.
colors:
  canvas: "#0e0d0b"
  sheet: "#181613"
  sheet-raised: "#1f1d19"
  bone: "#f2f0ea"
  bone-muted: "#c9c1b3"
  bone-subtle: "#a39a8b"
  gold: "#cfaf78"
  gold-hover: "#ddc293"
  gold-line: "rgb(207 175 120 / 52%)"
  gold-wash: "rgb(207 175 120 / 8%)"
  rule: "rgb(242 240 234 / 12%)"
  rule-strong: "#7d7466"
  error: "#e2665c"
  evidence-a: "#cfaf78"
  evidence-b: "#a8895a"
  evidence-c: "#8a7f6c"
  evidence-d: "#706858"
typography:
  families:
    display: "Newsreader (variabel, wght 200–800, alleen normaal; self-hosted, SIL OFL)"
    sans: "Plus Jakarta Sans (variabel, wght 200–800; gebruikt op 400, 500 en 600; self-hosted, SIL OFL)"
  scale:
    meta: "0.875rem / 1.5"
    small: "0.9375rem / 1.6"
    body: "clamp(1.0625rem, 1.03rem + 0.15vw, 1.125rem) / 1.65"
    lead: "clamp(1.1875rem, 1.1rem + 0.4vw, 1.4375rem) / 1.5"
    h4: "clamp(1.1875rem, 1.12rem + 0.3vw, 1.375rem) / 1.3"
    h3: "clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem) / 1.2"
    h2: "clamp(1.75rem, 1.45rem + 1.4vw, 2.75rem) / 1.12"
    h1: "clamp(2.125rem, 1.6rem + 2.4vw, 3.75rem) / 1.06"
    display: "clamp(2.25rem, 1.55rem + 3.3vw, 4.75rem) / 1.02"
    numeral: "clamp(3rem, 2.2rem + 4vw, 5.5rem) / 1"
rounded:
  control: 6px
  sheet: 2px
spacing:
  gutter: "clamp(1.25rem, 0.7rem + 2.6vw, 3rem)"
  chapter-y: "clamp(3rem, 1.6rem + 6vw, 7.5rem)"
  wrap-max: 76rem
  margin-col: 13.5rem
  measure: 35em
motion:
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  dur-fast: 160ms
  dur-base: 200ms
components:
  button-primary: { background: "{colors.gold}", text: "{colors.canvas}", hover: "{colors.gold-hover}", radius: "{rounded.control}", minHeight: 48px, class: knop-metaal }
  button-outline: { background: transparent, border: "1px {colors.gold-line}", text: "{colors.bone}", hover-border: "{colors.gold}", hover-background: "{colors.gold-wash}", radius: "{rounded.control}", minHeight: 48px, class: knop-lijn }
  button-text: { text: "{colors.bone}", underline: "1px {colors.rule-strong} → {colors.gold} bij hover", minHeight: 44px }
  field: { background: "{colors.canvas}", border: "1px {colors.rule-strong}", focus-border: "{colors.gold}", fontSize: 17px, height: 52px, radius: "{rounded.control}" }
  folio: { background: "{colors.sheet-raised}", top: maatlat, radius: "{rounded.sheet}" }
  route-arrow: { size: 40px, border: "1px {colors.gold-line}", text: "{colors.gold}", radius: 9999px, note: "enige ronde vorm, alleen als pijl in EntryRoutes" }
  route-arrow-primary: { size: 40px, background: "{colors.gold}", text: "{colors.canvas}", hover: "{colors.gold-hover}", radius: 9999px, note: "alleen de ingang Onderzoeksbibliotheek" }
  badge-nieuw: { background: "{colors.gold}", text: "{colors.canvas}", size: meta, weight: 600, case: zoals geschreven }
---

# Het Folio — ontwerpsysteem REZA Health & Performance

**Onherkenbaar beter, onmiskenbaar REZA.** Het merk-DNA blijft: warm obsidiaan, beenwit en champagnegoud, het
schild-logo, de naam en de waarden. Alles daaromheen is in oktober 2026 opnieuw opgebouwd rond één idee: **de site
leest als het dossier dat REZA voor een cliënt bijhoudt.** Hoofdstukken met een kantlijn, feiten als rijen
"label — waarde", een maatlat waar iets gemeten of gevolgd wordt, en een statusregel die altijd zegt wat voor soort
informatie er staat.

Bron van waarheid: `src/app/globals.css`. Deze pagina en die CSS zijn één systeem. De motivatie voor de keuze
(drie richtingen, één beslissing) staat in `REDESIGN_AUDIT.md`.

## 1. Kleur

| Token (CSS) | Tailwind | Waarde | Rol | Contrast op canvas / sheet / raised |
| --- | --- | --- | --- | --- |
| `--canvas` | `bg-background` | `#0e0d0b` (Obsidian Web) | Basisvlak van elke pagina | – |
| `--sheet` | `bg-sheet` | `#181613` | Het ene hoofdstuk dat moet opvallen, formuliervel | – |
| `--sheet-raised` | `bg-raised` | `#1f1d19` | Performance Folio, dropdown, cookiebanner | – |
| `--bone` | `text-fg` | `#f2f0ea` (Ivory) | Koppen, primaire tekst | 16,3 / 15,4 / 14,3 |
| `--bone-muted` | `text-fg-muted` | `#c9c1b3` | Lopende tekst, leads | 10,7 / 10,1 / 9,4 |
| `--bone-subtle` | `text-fg-subtle` | `#a39a8b` | Labels, metadata | 6,9 / 6,5 / 6,1 |
| `--gold` | `bg-gold`, `text-gold` | `#cfaf78` (Matte Gold Web) | Primaire actie, focus, actieve status | 8,2 / 7,7 / 7,2 |
| `--gold-hover` | `bg-gold-hover` | `#ddc293` | Hover van de primaire knop | 10,4 / 9,8 / 9,2 |
| `--gold-line` | `border-gold-line` | `rgb(207 175 120 / 52%)` | Rand van lijnknoppen en routepijlen | ≥3:1 |
| `--gold-wash` | `bg-gold-wash` | `rgb(207 175 120 / 8%)` | Hoverwas van lijnknoppen | – |
| `--rule` | `border-rule` | `rgb(242 240 234 / 12%)` | Decoratieve haarlijnen tussen rijen en hoofdstukken | 1,4 (decoratief) |
| `--rule-strong` | `border-rule-strong` | `#7d7466` | Randen van invoervelden en secundaire knoppen | 4,2 / 3,9 / 3,7 |
| `--error` | `text-error`, `border-error` | `#e2665c` | Foutmeldingen | 5,7 / 5,4 / 5,0 |

Tekst op goud (primaire knop): `--canvas` op `--gold` = 8,2:1, op `--gold-hover` = 10,4:1.

Regels:

- **Goud is een signaal, geen decoratie.** Massief goud alleen voor de gratis proefles (knop in header, hero,
  hoofdstukken en verzendknop). Daarnaast mag goud als dunne lijn (aanhaling, "één plan" in het pijlerdiagram),
  als statusvierkantje en als focusring. Nooit twee massief gouden vlakken in één viewport.
- Geen tweede accentkleur. Verlopen, gloed en goudwassen bestaan alleen in de dieptelaag (`src/app/diepte.css`,
  herziening 13 december 2026) en mengen uitsluitend deze tokens; in `globals.css` en in losse klassen blijven ze
  verboden.
- De site is altijd donker (`color-scheme: dark`); er is geen lichte modus. Alleen bij afdrukken wisselen de tokens naar
  inkt op papier (`@media print` onderaan `globals.css`).
- Randen van bedieningselementen gebruiken `rule-strong` (≥3:1, WCAG 1.4.11). `rule` is alleen voor
  scheidingslijnen die geen functie dragen.

### Datavisualisatie: bewijskracht A–D

| Token | Waarde | Betekenis | Contrast canvas / raised |
| --- | --- | --- | --- |
| `--evidence-a` | `#cfaf78` | A, hoog vertrouwen | 8,2 / 7,2 |
| `--evidence-b` | `#a8895a` | B, redelijk vertrouwen | 5,8 / 5,1 |
| `--evidence-c` | `#8a7f6c` | C, voorzichtig interpreteren | 4,9 / 4,3 |
| `--evidence-d` | `#706858` | D, niet bruikbaar als basis | 3,5 / 3,1 |

Een reeks van goud naar neutraal: hoe sterker het bewijs, hoe meer goud. Elk segment haalt ≥3:1. Kleur is nooit de
enige drager: aantallen en labels staan altijd als tekst naast de balk (`EvidenceDistribution`), percentages als
schermlezertekst. Aantallen komen uit de data (`getLibraryStats`), nooit uit de kopij.

## 2. Typografie

Twee families, beide self-hosted onder de SIL Open Font License (`src/fonts/`, licentiebestanden ernaast):

- **Newsreader** (`--font-display`): koppen, het Performance Folio-kopje, aanhalingen, grote verhoudingscijfers.
  Variabel bestand met alleen de gewichtas (58 kB); gebruikt op gewicht 400. **Nooit cursief**: er is geen
  cursieve snit geladen, dus elke `italic` zou een nagebootste schuinstand opleveren.
- **Plus Jakarta Sans** (`--font-sans`): lopende tekst, labels, bediening. Variabel bestand (27 kB). Gewicht 400
  voor tekst, 500 voor de hoofdnavigatie en foutmeldingen, 600 voor labels, knoppen en korte nadruk. Gewicht 300
  wordt niet meer gebruikt.

| Rol | Tailwind | Grootte (360 → 1440px) | Regelhoogte | Familie |
| --- | --- | --- | --- | --- |
| Display (hero-h1) | `text-display-xl` | 36 → 76px | 1,02 | Newsreader, −0,018em |
| H1 | `h1` / `text-h1` | 34 → 60px | 1,06 | Newsreader, −0,012em |
| H2 | `h2` / `text-h2` | 28 → 44px | 1,12 | Newsreader |
| H3 | `h3` / `text-h3` | 22 → 28px | 1,2 | Newsreader |
| H4 | `h4` / `text-h4` | 19 → 22px | 1,3 | Newsreader, 0 |
| Lead | `text-lead` | 19 → 23px | 1,5 | Plus Jakarta |
| Body | `text-body` (standaard) | 17 → 18px | 1,65 | Plus Jakarta |
| Small | `text-small` | 15px | 1,6 | Plus Jakarta |
| Meta | `text-meta` | 14px | 1,5 | Plus Jakarta |
| Label | `label` | 14px, 600, +0,01em | 1,45 | Plus Jakarta, `bone-subtle` |
| Cijfer | `text-numeral` + `numerals` | 48 → 88px | 1 | Newsreader, tabelcijfers |

Regels:

- **Geen tekst kleiner dan 14px**, ook geen labels. Geen getrackte hoofdletters, geen monospace als decoratie.
  Uitzondering: het woordmerk in de logo-lockup (Brand Guidelines 2.0); dat is een logotype, geen tekst.
  Enige uitzondering: de regel "Health & Performance" in het logo (`Logo.tsx`, 11px, licht gespatieerd). Die hoort
  bij het beeldmerk en is geen lopende tekst; de naam staat ook in de paginatitel en de footer.
- Regellengte voor lopende tekst: `measure` (35em, ±65–70 tekens). Leesweergave: `prose-reza` (zelfde breedte).
- Koppen: `text-wrap: balance`; alinea's: `text-wrap: pretty`.
- Vaste begrippen breken niet af: `noBreak()` (`src/lib/no-break.tsx`) houdt "1-op-1", "1-op-2", "1:1" bij elkaar.
- Basisstijlen staan in `@layer base`, zodat een utility als `text-h3` op een `h2` altijd wint.

## 3. Ruimte, grid en maat

| Token | Waarde | Gebruik |
| --- | --- | --- |
| `--gutter` | `clamp(1.25rem, 0.7rem + 2.6vw, 3rem)` | Zijmarge van `page-wrap` (20px op 390px) |
| `--wrap-max` | `76rem` (1216px) | Maximale paginabreedte |
| `--chapter-y` | `clamp(3rem, 1.6rem + 6vw, 7.5rem)` | Verticale ruimte per hoofdstuk (48 → 120px) |
| `--margin-col` | `13.5rem` | Kantlijnkolom van een spread vanaf 1024px |
| `measure` | `35em` | Maximale tekstbreedte |

Opbouw van een pagina:

- **`Chapter`**: één hoofdstuk met vast ritme. `tone="sheet"` voor het ene hoofdstuk dat moet opvallen, `ruled`
  voor een haarlijn erboven in plaats van een kader, `tight` voor een hoofdstuk dat direct op het vorige aansluit.
- **`Spread`** (`spread`): kantlijn + hoofdkolom. Vanaf 1024px staat de kantlijn links (13,5rem), met optioneel
  `sticky`. Daaronder staat de kantlijn boven de inhoud, afgesloten met een haarlijn (`divider`).
- **`PageIntro`**: label, h1, lead en de feiten van de pagina. Op desktop staan de feiten in de kantlijn, op
  mobiel als tweekoloms rij onder de lead.
- Breekpunten (Tailwind-standaard): `sm` 640, `md` 768, `lg` 1024, `xl` 1280. De layout is getoetst op 320, 390,
  430, 768, 1024, 1280 en 1440px en op 200% zoom.

## 4. Randen, radius en diepte

- `--radius-control: 6px` voor knoppen, velden, radio-opties en filterpillen. `--radius-sheet: 2px` voor vellen
  (folio, formuliervel, dropdown). Geen pilvormen, geen ronde kaarten.
- **Diepte komt van vlakken, lijnen en één dieptelaag.** De basis blijft: drie vlakken (canvas, sheet, raised)
  en twee lijnen (rule, rule-strong). Sinds 13 december 2026 ligt daar de dieptelaag overheen (zie de
  herziening onderaan). `box-shadow`, `backdrop-filter` en radiale verlopen staan uitsluitend in
  `src/app/diepte.css`; in `globals.css` en als losse Tailwind-klasse (`shadow-*`, `blur-*`) blijven ze verboden.
  Geen filmkorrel. Een test (`visible-without-js.test.ts`) bewaakt beide kanten.

## 5. Motion

- Eén easing (`--ease-out`), twee duren: 160ms voor kleur en onderstreping, 200ms voor het mobiele menupaneel.
- Bij hover veranderen kleur, rand, onderstreping en (sinds 13 december 2026) het licht op het materiaal, en
  alleen bij een fijne aanwijzer (`@media (hover: hover) and (pointer: fine)`). Geen lift, geen schaal, geen
  parallax. Beweging bij hover: de pijl van een knop schuift 3px op en over de gouden knop trekt één glanslijn.
  Elke knop zakt bij indrukken 1px; dat werkt ook op een telefoon.
- **Inhoud is altijd zichtbaar zonder JavaScript.** Er bestaat geen scroll-reveal via JavaScript; de
  bibliotheek en de artikellijst staan volledig in de statische HTML. Ook dit bewaakt
  `visible-without-js.test.ts`.
- **Ingetogen beweging, uitsluitend CSS (besluit Roberto, 12 november 2026).** De eindtoestand is altijd de
  gewone opmaak, dus zonder JavaScript, zonder ondersteuning en bij `prefers-reduced-motion` staat alles er
  direct. Vier vormen, geen andere:
  - `rise`: de hero komt bij het laden eenmalig binnen (10px, 640ms, getrapt per 70ms).
  - de **maatlat tekent zich** eenmalig van links naar rechts (1100ms).
  - `in-view`: een hoofdstuk komt 16px omhoog terwijl het het beeld in schuift (CSS-scroll-tijdlijn; waar de
    browser die niet kent gebeurt er niets).
  - `draw-in-view`: de bewijsbalk tekent zich van links naar rechts terwijl hij in beeld komt.
  Daarbij komen uit de dieptelaag (13 december 2026): de **leeslijn** onder de kopbalk (CSS-scroll-tijdlijn), de
  **live-stip** op een statusregel die uit de data komt (de enige beweging die herhaalt) en **oplopende
  cijfers** in het folio van het eerste scherm (`TelOp`: de echte waarde staat in de HTML, het oplopen is een
  laagje eroverheen). Geen parallax, niets dat op JavaScript wacht om inhoud te tonen.
- Menu en dropdown hebben een korte inkomst (200 / 160ms). Bij `prefers-reduced-motion: reduce` wordt dat een
  korte fade zonder beweging en valt smooth scrolling weg.

## 6. Signatuur: Performance Folio, maatlat en statusregel

**Het Performance Folio** (`Folio`, `FolioRows`) is het herkenbare element van het systeem: een vel in
`sheet-raised` met een maatlat als bovenrand, een kop in Newsreader met een statusregel, en daaronder rijen
"label — waarde". Op de homepage laat het de opbouw van elk traject zien (vijf pijlers die samenkomen in één plan,
de zes stappen, de stand van de bibliotheek). Elders bevat het de vaste feiten van de proefles, de status van
Strength Log en de demo van de Maaltijdbriefing.

- Een folio bevat alleen **feiten die vaststaan** (aanbod, data uit de bibliotheek, appstatus) of een **expliciet
  gemarkeerd voorbeeld**. Nooit sfeer, nooit verzonnen meetwaarden of cliëntgegevens.
- Maximaal één folio per viewport en geen herhaling van hetzelfde folio op één pagina.

**De maatlat** (`maatlat`): een fijne lijn met maatstreepjes (kort per 8px, lang per 40px), als SVG-masker zodat
hij de tekstkleur volgt. Alleen waar gemeten of gevolgd wordt: de bovenrand van een folio en de eenmalige stappen
van de werkwijze.

**De statusregel** (`StatusTag`) zegt wat voor informatie er staat:

| Status | Vorm | Betekenis | Voorbeeld |
| --- | --- | --- | --- |
| `fact` | gevuld goud vierkant | vaststaand of live uit de data | "Live uit de bibliotheek" |
| `example` | open vierkant | illustratie of demo, geen echte gegevens | Maaltijdbriefing-demo |
| `pending` | half gevuld | in ontwikkeling of aangekondigd | Strength Log, lancering 1 januari 2027 |

De betekenis staat altijd in de tekst; de vorm is een extra signaal.

## 7. Componenten

| Component | Bestand | Kern |
| --- | --- | --- |
| Knop | `ui/Button.tsx` | `primary` (goud, donkere tekst, alleen de proefles), `secondary` (rand `rule-strong`), `text` (onderstreept, optionele pijl). `md` ≥48px, `lg` 52px hoog. Externe href wordt een `<a>`. |
| CTA-rij | `ui/CtaRow.tsx` | Primaire knop + secundaire tekstlink + notitie (16px). Draagt `data-cta` en `data-cta-surface` voor meting. |
| Hoofdstuk | `ui/Chapter.tsx` | Zie §3. |
| Spread / kantlijnnotitie | `ui/Spread.tsx` | Zie §3. `MarginNote` voor een korte notitie in de kantlijn. |
| Pagina-intro | `ui/PageIntro.tsx` | Zie §3. |
| Folio | `ui/Folio.tsx` | Zie §6. |
| Statusregel | `ui/StatusTag.tsx` | Zie §6. |
| Staat | `ui/StateMessage.tsx` | `empty`, `error`, `loading`: titel, uitleg en zo mogelijk een uitweg. |
| Logo | `ui/Logo.tsx` | Schild (`/brand/reza-shield-120.png`) + "REZA" / "Health & Performance". |
| Pijlerdiagram | `system/PillarSystem.tsx` | Vijf pijlers die met lijnen samenkomen in een gouden "één plan". HTML/CSS, schaalbaar. |
| Werkwijze | `system/MethodSteps.tsx` | Stap 1–4 onder een maatlat ("eenmalig"), stap 5–6 in een doorlopend kader met lusicoon. |
| Bewijsverdeling | `system/EvidenceDistribution.tsx` | Gestapelde balk A–D + legenda met aantallen. |
| Statuspagina | `system/StatusPage.tsx` | 404, fout en globale fout: label, kop, uitleg, acties. |
| Header en menu | `layout/Header.tsx` | Vast, 64/72px hoog. Desktop: Begeleiding, Werkwijze, Over REZA, dropdown "Kennis & tools", taalwissel, proeflesknop. Mobiel: paneel met proeflesknop bovenaan, scroll-lock, focusval, `inert` op de rest, Escape sluit en zet de focus terug. |
| Footer | `layout/Footer.tsx` | Logo, regel, locatie, e-mail, secundaire proefleslink, drie navigatiegroepen (praktijk, kennis, juridisch + cookie-instellingen). |
| Formulier | `contact/ContactForm.tsx` | Zie §8. |
| Bibliotheek | `research/ResearchLibrary.tsx`, `ResearchCard.tsx` | Filterpillen per pijler met aantallen, schakelaars, sortering, actieve-filterchips, live telling. Rij per studie: jaar, pijler, titel in gewone taal, conclusie, auteur/tijdschrift, bewijskracht. Filterstand in de URL (`?pijler=`, `?nieuw=ja`). |
| Artikelindex | `blog/BlogList.tsx` | Redactionele lijst: datum en categorie in de kantlijn, titel, samenvatting. Zoeken en categorie. |
| Juridisch document | `legal/JuridischDocument.tsx` | Alleen vormgeving: spread met sticky inhoudsopgave. De tekst komt ongewijzigd uit `src/data/juridisch/`. |

## 8. Formulieren

- Velden: 17px tekst, 52px hoog, rand `rule-strong` (≥3:1), focus goud. Labels staan altijd boven het veld, nooit
  alleen als placeholder.
- Het proeflesformulier vraagt hooguit **drie verplichte inhoudsvelden** (naam, e-mail, bericht) plus de
  bestaande toestemmingscheckbox. Telefoon en voorkeur zijn optioneel.
- Validatie: fouten staan direct onder het veld (`aria-invalid`, `aria-describedby`); bij verzenden met fouten
  krijgt een foutoverzicht met links naar de velden de focus.
- Na verzenden krijgt de bevestiging de focus en staat er de echte volgende stap.
- **Meting:** `form_submit` gaat pas naar analytics nadat de server de verzending heeft bevestigd
  (`FORM_SUCCESS_EVENT`), en alleen met toestemming. Er gaan nooit formulierinhoud of gezondheidsgegevens mee.

## 9. CTA-woordenboek

Eén bestemming voor elke primaire actie: `/{locale}/contact`.

| Situatie | NL | EN |
| --- | --- | --- |
| Primaire actie (header, hero, hoofdstukken, footer) | Plan uw gratis proefles | Book your free trial session |
| Verzendknop proeflesformulier | Plan mijn gratis proefles | Book my free trial session |
| Contextueel (onderzoek, Strength Log) | Bespreek dit in uw gratis proefles | Discuss this in your free trial session |
| Secundair: hoe het werkt | Bekijk de werkwijze | See the approach |
| Secundair: kennis | Lees de artikelen | Read the articles |

Bij de primaire knop staat waar nodig de vaste feitenregel: *60 minuten · gratis en vrijblijvend · Stadsring 201,
Amersfoort.*

## 10. Fotografie

- **Geen stockfoto's, geen AI-beelden, geen beelden die een cliënt, resultaat of locatie suggereren die niet
  bestaat.** Tot er echte foto's zijn, is elk hoofdstuk typografisch compleet. Er staat geen lege fotoplek.
- De opdracht voor de shoot staat in `docs/fotoshoot-brief.md`. Behandeling: natuurlijk of zacht zijlicht, warme
  kleurtemperatuur, donkere achtergrond die op `--canvas` aansluit, geen filters, geen kunstmatige korrel.
- Beelden komen in vellen met `--radius-sheet` en een vaste beeldverhouding (geen layoutverschuiving), via
  `next/image` met expliciete afmetingen.

## 11. Toegankelijkheid

- Doel WCAG 2.2 AA. Eén focusstijl: 2px goud, 3px afstand.
- Klikdoelen minimaal 44×44px voor navigatie, knoppen en tekstacties (ruim boven de 24×24 van WCAG 2.5.8).
- Een skiplink naar `#main-content`; `main` krijgt focus bij gebruik ervan.
- Taalwissel behoudt de pagina; `lang` op `html` volgt de locale.
- Kleur is nooit de enige drager van betekenis (status, bewijskracht, fouten).

## 12. Doen en niet doen

**Doen**

- Feiten laten zien als rijen "label — waarde" in plaats van als verkooptekst.
- Getallen uit de data halen (`getLibraryStats`, `studies.length`), nooit in de kopij typen.
- De statusregel gebruiken zodra iets een voorbeeld of aangekondigd is.
- De u-vorm aanhouden in alle Nederlandse kopij.

**Niet doen**

- Een tweede accentkleur of filmkorrel toevoegen, of een verloop, schaduw, gloed of blur buiten
  `src/app/diepte.css` zetten.
- Cursieve koppen of getrackte hoofdletters terugbrengen.
- Inhoud pas tonen na een JS-animatie, of beweging toevoegen buiten de vormen van §5.
- Een folio vullen met verzonnen meetwaarden, prijzen, testimonials of certificaten.
- Massief goud gebruiken voor iets anders dan de gratis proefles.
- Deze waarden wijzigen zonder `src/app/globals.css` in dezelfde commit mee te nemen.

## Historie

Dit systeem vervangt per 14 oktober 2026 het systeem "The Private Atelier" (14 augustus 2026, met verfijningen op
21 augustus). Dat systeem gebruikte Playfair Display, `#d4af37` als goud, getrackte hoofdletterlabels, filmkorrel
en een radiale goudwas. De volledige motivatie staat in `REDESIGN_AUDIT.md`; de oude waarden staan in de
git-geschiedenis van dit bestand. De REZA Strength Log-app (repository `rtyyn68dsf-rgb/REZA-`) gebruikt nog een
eigen, oudere tokenset en is bij deze redesign niet aangepast.


## Herziening 26 november 2026: merk 2.0 en bediening

- **Logo:** het Sarcomere-beeldmerk (`src/components/ui/RezaMark.tsx`, vector uit Brand Guidelines 2.0) met het
  woordmerk in kapitalen (`Logo.tsx`). Favicon, `icon.svg` en `apple-icon.png` volgen hetzelfde merk.
- **Kleur:** canvas, ivoor en goud gelijkgetrokken met de merkrichtlijnen. Zilver/platina is vervallen.
- **Knoppen:** één gevuld vlak per scherm (mat goud). Elke tweede route is `outline`/`secondary`: goudrand 52%
  (≥3:1), ivoren tekst, bij hover volle goudrand en `--gold-wash`. Radius 6px, 1px indrukken bij klikken, geen
  schaduw. De header gebruikt `size="sm"`.
- **Ingangen:** `EntryRoutes` toont Blogs, Onderzoeksbibliotheek en Performance Profile (alleen NL) als rustige
  index in de hero en in de intro van bibliotheek en blogs, in plaats van harde knoppen.
- **Header:** volledige navigatie vanaf 1280px (vijf items); daaronder het menu.


## Herziening 13 december 2026: de dieptelaag (Fable-maatstaf)

Opdracht van Roberto: de site naar de Fable-maatstaf, "met de diepe levendige achtergronden en effecten". Dit
herziet bewust de regel "geen schaduw, geen gloed" uit de redesign van 14 oktober, maar alleen binnen één
bestand: `src/app/diepte.css`, geladen in `src/app/[locale]/layout.tsx`. `globals.css` blijft het vlakke
systeem. Wie de dieptelaag wijzigt, wijzigt deze paragraaf in dezelfde commit.

**Regels van de laag**

- Geen nieuwe kleuren: alles mengt de bestaande tokens met `color-mix`; alleen zwart voor schaduw.
- Het patroon komt uit het beeldmerk: de filamenten van het sarcomeer (Z-lijn, dunne en dikke filamenten), 30
  graden gekanteld. Geen honingraat (dat is REZA Legal).
- Inhoud staat altijd in de HTML. De laag is licht en materiaal eroverheen en valt bij
  `prefers-reduced-motion`, bij afdrukken en zonder ondersteuning stil weg.
- In animaties bewegen alleen `transform` en `opacity`. Bij aanraking verandert daarnaast het licht op het
  materiaal (schaduw, rand, kleur), als overgang.
- Het patroon is alleen zichtbaar waar het licht valt en ligt nooit vol onder een tekstkolom.

**Bouwstenen**

| Bouwsteen | Klasse of component | Waar |
| --- | --- | --- |
| Diepteveld (lichtval, vignet, filamenten), vast achter de pagina | `<Diepteveld />` | `layout.tsx` |
| Eigen stuk veld op een afwijkend vlak | `.vlak-diepte` + `<Filamenten />` | footer, `Chapter tone="sheet"` |
| Glazen kopbalk en gouden leeslijn | `.kopbalk-glas`, `.leeslijn` | `Header.tsx` |
| Gloed achter het beeldmerk | `.merk-gloed`, `.merk-gloed-groot` | `Logo.tsx` |
| Eerste scherm: veld op de voorgrond, goudlicht onder de aanwijzer | `.hero-diepte`, `<HeroLicht />` | `Hero.tsx` |
| Gouden knop als gefreesd metaal, lijnknop als glas | `.knop-metaal`, `.knop-lijn` | `Button.tsx` |
| Plaat met lichtkant en slagschaduw | `.plaat`, `.plaat-folio`, `.plaat-goud`, `.vak` | folio, vellen, melding, vakken |
| Rij die oplicht bij aanraking | `.rij-licht` | `EntryRoutes.tsx` |
| Levend signaal | `.live-stip` | `StatusTag` met status `fact` |
| Oplopende cijfers | `<TelOp />`, `metTelOp()` | `HomeFolio.tsx` |
| Verzonken velden, bewijsbalk als staven, gouden haarlijn | veldselector, `.staaf`, `.haarlijn-goud` | formulieren, bewijsbalk, footer |

Het aanwijzerlicht (`HeroLicht`) en `TelOp` zijn de enige twee clientcomponenten van de laag. Geen van beide
bepaalt of inhoud zichtbaar is.


## Herziening 14 december 2026: DESIGN.md gelijkgetrokken met de live site

Toets met de design-md-werkwijze (live gemeten op 1215px en 375px, vergeleken met `globals.css`). Wat hierboven
niet meer klopt, staat hier; bij een tegenstrijdigheid geldt deze paragraaf.

- **Tokens:** `--rule` is `rgb(242 240 234 / 12%)`; `--gold-line` (52%) en `--gold-wash` (8%) staan nu ook in de
  front-matter en de kleurtabel. De tweede knopvorm heet in code `outline` (en `secondary`, identiek): rand
  `gold-line`, niet `rule-strong`.
- **Primaire actie:** de gratis proefles bestaat niet meer op de site. Daarmee zijn de regel "massief goud alleen
  voor de proefles" (§1) en het CTA-woordenboek (§9) vervallen. **Besluit Roberto 14 december 2026: de
  onderzoeksbibliotheek is de primaire route.** Gevuld goud krijgen de knop "Bekijk de onderzoeksbibliotheek" in
  het bibliotheekhoofdstuk van de homepage en de pijl van de ingang "Onderzoeksbibliotheek" in `EntryRoutes`
  (hero, blogoverzicht); beide dragen `data-cta="primary"`. Hooguit één gevulde gouden knop per viewport.
- **Header:** onder 1280px taalwissel + "Menu"; vanaf 1280px de volledige navigatie (Onderzoeksbibliotheek,
  Strength Tracker, 1-op-1 training, Groepslessen, Over REZA) en de knop "Lees de blogs". Die knop is goud,
  behalve op pagina's met een eigen gouden hoofdactie: homepage, blogoverzicht en blogartikelen, 1-op-1 training,
  Groepslessen en Strength Tracker. Daar is hij een lijnknop (`Header.tsx`, `ownGoldAction`).
- **Massief goud** komt verder alleen voor als het label "Nieuw" in de melding van de laatste ronde (14px, 600,
  gewone schrijfwijze; sinds deze herziening geen 11px en geen getrackte hoofdletters meer) en in de bewijsbalk.
- **Logo:** Sarcomere-beeldmerk + woordmerk. De regel "Health & Performance" is in de header 8px (mobiel) en 9px
  (vanaf 640px), in de footer 12px. Dat is een logotype en valt buiten de 14px-regel. De regel loopt precies even
  breed als "REZA" (lockup uit Brand Guidelines 2.0); groter maken zonder de lockup te herzien breekt die
  uitlijning. **Besluit 14-12-2026: lockup blijft zoals hij is.** De naam staat altijd ook als leesbare tekst op de
  pagina (paginatitel, footer, toegankelijke naam van de logolink).
- **Ronde vormen (besluit 14-12-2026: blijven rond):** de enige toegestane ronde vorm is de 40px-routepijl in
  `EntryRoutes` (en de pijl in `AppLaunch`). Kaarten, knoppen en labels blijven 6px / 2px.
- **Pagina-opbouw home (stand 14-12):** hero met NIEUW-melding, ingangen en het folio "Stand van REZA"; nieuwste
  blogs; onderzoeksbibliotheek met bewijsverdeling; Strength Tracker en Indoor High Performance Training naast
  elkaar, elk met een wachtlijst (vanaf 1024px schuift het rechterblok mee met `lg:sticky lg:top-28`, zodat de
  rechterkolom niet leeg valt naast de langere linkerkolom); "Liever zelf in beweging?" (groepslessen, 1-op-1); footer.
