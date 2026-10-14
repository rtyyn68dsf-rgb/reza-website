# REDESIGN AUDIT — REZA Health & Performance

Datum: 14 oktober 2026 · Branch: `claude/vibrant-allen-cdhn8e` (basis `main` @ `b527141`)
Status: baseline, conflictregister en ontwerpbeslissing vóór implementatie. Niets gepubliceerd. Uitkomst en metingen
na de implementatie: `REDESIGN_QA_REPORT.md`; samenvatting en index: `docs/redesign/README.md`.

## 1. Werkwijze en bronnen

- Gelezen: `AGENTS.md`, `CLAUDE.md`, `docs/actualiteitstoets.md`, `DESIGN.md`, `.agents/product-marketing.md`,
  `HANDOFF.md`, `STATUS.md`, `CURRENT_TASK.md`, `DECISIONS.md`, beide woordenboeken (`src/i18n/dictionaries/nl.ts`, `en.ts`),
  alle pagina's onder `src/app/[locale]`, alle componenten, `src/lib/seo.ts`, `sitemap.ts`, de contactflow en de
  Next.js 16.3.8-documentatie in `node_modules/next/dist/docs/` (o.a. `useSearchParams`, images, fonts).
- Productie: `rezahealthandperformance.nl` is vanuit deze container geblokkeerd door het netwerkbeleid (HTTP 403 op de
  proxy). De live HTML en CSS zijn wél gelezen via de Vercel-koppeling (deployment `dpl_CNvQAaC7hWV5FLx3ptsdrB1PRTZA`,
  ~2 dagen oud). Er is geen Lighthouse-run tegen productie gedaan; alle metingen hieronder zijn lokaal op de
  productiebuild van `main`.
- Werkdirectory: de opdracht noemt `/Users/robertodjalo/Developer/reza/reza-health-website`; deze sessie draait in een
  verse clone van dezelfde repository (`rtyyn68dsf-rgb/reza-website`). Er waren geen lokale, ongecommitte
  gebruikerswijzigingen (`git status` schoon); `Claude outputs/` bestaat in deze clone niet.

## 2. Technische baseline (vóór redesign, lokaal gemeten)

| Controle | Resultaat |
| --- | --- |
| `npm test` | 35 bestanden / 295 tests groen, inventarisgate OK |
| `npx tsc --noEmit` | 0 fouten |
| `npx eslint` | 0 fouten, 0 waarschuwingen |
| `npm run build` | geslaagd, 357+ statische routes |
| Stack | Next.js 16.3.8, React 19.2.8, TypeScript 5, Tailwind 4, Vitest 4 |
| Console | 2 meldingen per pagina, beide van `/_vercel/insights/script.js` (bestaat alleen op Vercel; lokaal artefact) |
| Lighthouse mobiel (achteraf gemeten op een build van `b527141`, 11 routes) | Performance 93–96, A11y 91–100 (`/nl/blog` 91), Best Practices 96, SEO 100, LCP gesimuleerd 2,8–3,2 s, CLS 0. Vergelijking met de nieuwe versie in `REDESIGN_QA_REPORT.md` §5 |

Gemeten met Playwright/Chromium op de productiebuild (`before/report.json` in de sessie):

| Bevinding uit de opdracht | Geverifieerd? | Meting |
| --- | --- | --- |
| Primaire CTA onder de vouw op 390×667 | **Ja** | knop top 717 px, onderkant 769 px bij viewport 667 |
| Mobiele homepage ≈ 10.500 px | **Ja** | 10.520 px |
| Vijf pijlers vóór de eerste actie in de hero | **Ja** | pijlerregel staat tussen lead en knop |
| Roberto verschijnt laat | **Ja** | sectie 7 van 9 op de homepage |
| Formuliervelden ≈ 15px | **Ja** | alle velden 15px (iOS zoomt in onder 16px) |
| Zwakke formulierranden | **Ja** | contactvelden gebruiken `--border` (7% wit ≈ 1,2:1), niet `--border-strong` |
| Mobiele tapdoelen < 44px | **Ja** | logo 36×36, menuknop 40×40; desktop-taalwissel 20×21 |
| Menu zonder scroll-lock/focusbeheer | **Ja** | `body` blijft scrollen; focus blijft op de menuknop; geen focusval |
| Reveal verbergt content | **Ja** | 13 secties met `opacity:0` op de homepage; full-page capture toont lege vlakken |
| Bibliotheek zonder JS onzichtbaar | **Ja, ernstiger dan gemeld** | `useSearchParams` binnen `<Suspense>` laat de hele lijst client-side renderen: de statische HTML bevat alleen het skelet, geen enkele studie |
| Productie ≠ repository | **Deels** | live CSS en homepagecopy zijn gelijk aan `main`. Het echte verschil zit tussen `DESIGN.md` en code/productie (zie §3) |
| Zelfgegeven 9,5/10-scores | Genegeerd | geen bewijs; worden niet overgenomen |

Extra bevindingen die niet in de opdracht stonden:

1. **Faux-cursief**: de hero zet `die in uw leven past.` in cursief, maar Playfair is alleen in `normal` geladen; de
   browser schuint de letter synthetisch. Bovendien in sage, een kleur die niet in het merk thuishoort.
2. **Header gebruikt het logo niet**: een tekst-"R" in een cirkel; het echte schildlogo staat alleen in de footer.
3. **Conversie-event te vroeg**: `AnalyticsConsent` stuurt `form_submit` bij élke submit, ook bij validatiefouten.
4. **Ongebruikte metadata**: `overReza.meta`, `begeleiding.meta`, `werkwijze.meta`, `onderzoeken.meta` en
   `contact.meta` bestaan, maar de pagina's gebruiken het navigatielabel als `<title>` en de lead als description.
5. **Hardgecodeerd aantal**: de meta description van de bibliotheek zegt "167 geselecteerde publicaties"; de data
   bevat er **169**.
6. **Ongeldige HTML**: `BlogList` zet `<Reveal>` (een `div`) direct in een `<ul>`.
7. **Breadcrumb JSON-LD** op studiepagina's linkt naar `?pillar=` terwijl de bibliotheek `?pijler=` leest.
8. **Dode componenten**: `Method`, `Pillars`, `ResearchTeaser`, `FinalCta`, `BriefingDemo`, `ActionCard`,
   `ConfidenceBadge`, `PrivacyNotice`, `HeroLogo` worden nergens gerenderd.
9. **Twee namen voor één ding**: "Evidence library", "Onderzoeken", "Kennisbank", "4-minutencheck" en
   "Performance Profile" door elkaar.

## 3. Conflictregister en besluit per conflict

### 3.1 Design-tokens: `DESIGN.md` ↔ code/productie

| Token | `DESIGN.md` | `globals.css` = productie | Besluit (zie `DESIGN.md` nieuw) |
| --- | --- | --- | --- |
| Achtergrond | `#0b0c0e` | `#0e1013` (koel) | `#100f0d` warm obsidiaan |
| Tekst | `#eaeaea` | `#f5f4f0` | `#f1ece3` beenwit |
| Goud | `#d4af37` (geel metaal) | `#c2a675` (champagne) | `#c8a46a` champagne, afgeleid van het logo (mediaan `#c6903c`) en verhelderd voor contrast |
| Extra kleuren | geen | `sage #8a9a86`, `steel #9ea8b6` | **geschrapt**; geen merkkleuren |
| Radius | 2px / 4px | 10px / 16px | 4px bediening / 2px vlakken |
| Schaduw/gloed | verboden | knop- en paneelschaduwen, radial washes, blur-glas | **geschrapt** |
| Koppen | Playfair, nooit cursief | Playfair + faux-cursief accent | Newsreader (zie §5), geen cursief |
| Body | Jakarta 300 | Jakarta 300 | Jakarta **400**, 17–18px |
| Eyebrow | goud, tracked caps | mono, steel | geen automatische eyebrow; alleen functionele kantlijnlabels |

Er blijft één set over. `DESIGN.md` en `globals.css` worden in deze ronde exact gelijkgetrokken.

### 3.2 CTA's en aanbod

| Conflict | Nu | Besluit |
| --- | --- | --- |
| Bestemming primaire CTA | homepage `#proefles` (formulier onderaan), elders `/contact` | **altijd `/{locale}/contact`** — één plek, één formulier |
| Tekst | "Plan uw gratis proefles" op knoppen, "Verstuur bericht" in contactvariant (ongebruikt) | dictionary uit de opdracht: link "Plan uw gratis proefles", knop "Plan mijn gratis proefles", contextueel "Bespreek dit in uw gratis proefles" |
| Bibliotheek-CTA op /onderzoeken | primair = "Bekijk de vijf pijlers" | primair = proefles; vijf pijlers secundair |
| Over REZA-slot | primair = werkwijze | primair = proefles, werkwijze secundair |
| Performance Profile | "4-minutencheck", "Performance Profile", "Maak mijn Performance Profile" | naam **Performance Profile**; beschrijving "vragenlijst van ongeveer vier minuten"; knop "Maak mijn Performance Profile"; pas ná de dienst |
| Bibliotheeknaam | "Evidence library", "Onderzoeken" | NL **Onderzoeksbibliotheek**, EN **Research library** |
| Blognaam | "Blog" | NL **Artikelen** (CTA "Lees de artikelen"), EN **Articles**; URL `/blog` blijft |
| Productmarketing noemt "kennismaking" | — | proefles blijft de primaire conversie (opdracht §7) |

### 3.3 NL ↔ EN

- Structuur is gelijk (afgedwongen door het `Dictionary`-type en `dictionaries.test.ts`).
- **Inhoudelijk verschil**: `begeleiding.services` is in het Engels de oudere, veel langere versie (training ±400
  woorden, voeding ±300) terwijl de Nederlandse versie op 6 september is ingekort. Besluit: de Engelse tekst wordt
  inhoudelijk gelijkgetrokken met de **Nederlandse** (die is de primaire, recentste en door Roberto bijgestuurde
  bron). Dit verwijdert in het Engels o.a. de zin "a set left with four reps in reserve does demonstrably less" en
  "for most people with a demanding job, the optimum sits lower than they think" — beide claims zonder bron op de
  pagina. Vastgelegd in de ledger.
- Performance Profile bestaat alleen in het Nederlands; Engelse pagina's tonen het niet (ongewijzigd).
- Enkele losse strings staan hard in componenten (`locale === "nl" ? … : …`). Ze verhuizen naar het woordenboek.

### 3.4 Routes en content (uit de databron, niet uit de sitemap van 14 oktober)

- 12 vaste routes × 2 talen: `/`, `/over-reza`, `/begeleiding`, `/werkwijze`, `/strength-log`, `/maaltijdbriefing`,
  `/onderzoeken`, `/blog`, `/contact`, `/privacy`, `/cookies`, `/disclaimer`.
- **169** onderzoeksdetails per taal (`studies.length`), waarvan 158 met PMID, 169 met DOI, 163 met leeslaag,
  117 met beperking, 2 met belangenverstrengeling; verdeling A 54 · B 93 · C 21 · D 1; laatste ronde 12 oktober 2026
  (2 nieuw).
- **6** gepubliceerde artikelen per taal (`publishedBlogPosts`), 1 concept achter de publicatiepoort.
- Juridische teksten staan in `src/data/juridisch/{privacy,cookies,disclaimer}.ts` en worden in deze ronde
  **niet aangeraakt** (alleen de leesweergave `JuridischDocument` krijgt een nieuw ontwerp).

## 4. Conversie- en toegankelijkheidsproblemen (prioriteit)

1. Primaire CTA niet in de eerste mobiele viewport; pijlerregel en radar-"dashboard" gaan vóór de actie.
2. Twee verschillende CTA-bestemmingen; formulier op de homepage maakt de pagina lang en laadt de formulier-JS ook
   voor wie alleen wil rondkijken.
3. Formulier: 15px velden, randen < 3:1, foutmeldingen elk als losse `role=alert`, geen `aria-invalid`, geen focus naar
   de eerste fout, selectmenu waar twee keuzes volstaan.
4. Menu: geen scroll-lock, geen focusval, geen focusterugkeer; tapdoelen < 44px.
5. Content standaard verborgen (Reveal) en bibliotheek alleen met JavaScript.
6. Menselijke aanwezigheid laat en abstract; geen fotografie beschikbaar.

## 5. Fase B — drie richtingen, één beslissing

### A. Het Folio — Private Performance Atelier *(gekozen)*

- **These**: REZA werkt zoals een goede coach een dossier bijhoudt: een hoofdtekst over de mens, met in de kantlijn
  wat vaststaat (feiten, meetmomenten, bronnen, status). De site ziet eruit als dat werkdocument.
- **Signature-element — het Performance Folio**: één vel dat het hele systeem codeert: vijf pijlers die in één plan
  samenkomen, de zes stappen waarvan de laatste twee rondgaan, en de actuele bibliotheekstand uit de data. Geen
  meetwaarden, geen persoon, geen voorbeeldcijfers. Hetzelfde vel-patroon draagt elders feiten (proefles, appstatus,
  bibliotheek), altijd met een statusregel ("feitelijk", "in ontwikkeling", "demo").
- **Tweede, kleinere signatuur**: de **maatlat**, een fijne lijn met maatstreepjes als bovenrand van een folio en als
  tijdlijn van de werkwijze. Hij verwijst naar meten, niet naar decoratie, en komt alleen voor waar gemeten of
  gevolgd wordt.
- **Kleur**: warm obsidiaan, beenwit, champagnegoud alleen voor de primaire actie, de actieve staat en de maatlat.
- **Typografie**: Newsreader (koppen, optische maatvoering, rechte cijfers) + Plus Jakarta Sans 400 (tekst, UI).
- **Grid**: 12 kolommen met een vaste kantlijnkolom op ≥1024px; op mobiel schuift de kantlijn als korte regel boven de
  tekst.
- **Fotografie**: systeem is compleet zonder beeld; fotoplekken zijn ontworpen als optionele aanvulling
  (`docs/fotoshoot-brief.md`).
- **Motion**: geen scroll-reveals; 160–220 ms kleur/opacity-feedback; één verklarende overgang (menu).
- Voor: codeert echte inhoud, onderscheidend zonder beeld, sluit aan op "meten en bijsturen" en de bibliotheek.
  Tegen: vraagt discipline (het folio mag geen generieke kaart worden); minder warm zolang foto's ontbreken.

### B. Het Trainingslogboek

- These: de site als gelinieerd logboek; signature een setkaart (sets × herhalingen × RIR), monospace cijfers, ruitjespapier.
- Voor: direct herkenbaar als training. Tegen: kan alleen leven met voorbeeldcijfers (fictieve meetwaarden), oogt als
  sporttech/gym, monospace-als-tech is expliciet een anti-patroon, koud voor 60+.

### C. Warm documentair (fotografie-gedreven)

- These: grote, rustige documentaire beelden van Roberto en de ruimte; lichte beenwitte hoofdstukken afgewisseld met donker.
- Voor: maximale menselijkheid. Tegen: niet eerlijk uitvoerbaar nu (geen enkel geschikt beeld; stock is uitgesloten),
  lichte vlakken breken het obsidiaan-DNA, valt zonder foto's volledig om.

### Score (1–5, gewogen)

| Criterium (gewicht) | A Folio | B Logboek | C Documentair |
| --- | --- | --- | --- |
| Doelgroep 40–70 (3) | 4 | 2 | 5 |
| Merk-DNA (3) | 5 | 3 | 3 |
| Onderscheid (2) | 5 | 4 | 3 |
| Toegankelijkheid (2) | 5 | 3 | 4 |
| Performance (1) | 5 | 4 | 2 |
| Inhoudelijke eerlijkheid (3) | 5 | 2 | 2 (nu) |
| **Totaal** | **66** | 40 | 45 |

**Besluit: A — Het Folio.** C wordt de natuurlijke tweede fase zodra er echte fotografie is; het systeem heeft daar
plekken voor zonder dat de huidige versie leeg oogt.

### Waarom Newsreader in plaats van Playfair Display

Vergeleken op echte copy (specimen in de sessie): Playfair heeft bij koppen het silhouet van mode en hotels
(hoog contrast, druppeleinden) en mediaevale cijfers ("169" springt op en neer), slecht voor data. Newsreader is
ontworpen voor lezen op scherm, heeft een optische-maat-as (rustiger op 36px, verfijnder op 72px) en rechte cijfers.
Het verschuift de indruk van "luxe" naar "serieuze vakman die schrijft". Plus Jakarta Sans blijft (door Roberto op
11 augustus gekozen om de rondere vormen), maar gaat van gewicht 300 naar 400 voor leesbaarheid.
Beide fonts: SIL Open Font License 1.1, zelf gehost in `src/fonts/`.
