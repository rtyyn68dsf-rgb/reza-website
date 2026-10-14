# REDESIGN QA-RAPPORT — REZA Health & Performance

Datum: 14 oktober 2026 · Branch: `claude/vibrant-allen-cdhn8e` · Basis: `main` @ `b527141`
Status: **lokaal gecommit, niet gepusht, niet gepubliceerd.** Roberto is inhoudelijk eindreviewer.

Alle metingen zijn lokaal gedaan op een productiebuild (`next build` + `next start`) in een Linux-container met
Chromium (Playwright) en Lighthouse 12.8.2. Voor de vergelijking voor/na is `main` @ `b527141` apart gebouwd in een
git-worktree en op dezelfde machine gemeten. Productie (`rezahealthandperformance.nl`) is vanuit deze container
niet bereikbaar (proxy 403); er is niets tegen productie gemeten.

## 1. Doelen uit de opdracht en uitkomst

| Doel | Uitkomst | Bewijs |
| --- | --- | --- |
| Inhoud zichtbaar zonder JavaScript, geen blanket reveals | ✔ | `visible-without-js.test.ts`; bibliotheek (169 studies) en artikellijst staan in de statische HTML |
| Primaire CTA volledig zichtbaar op 390×667 | ✔ | knop 448–500 px (vóór: 717–769 px, onder de vouw) |
| Homepage hooguit ±8 hoofdstukken | ✔ 8 | Hero, Herkenning, Wie u begeleidt, Vorm, Pijlers + werkwijze, Bewijs, Verder, Proefles |
| Roberto vroeg zichtbaar | ✔ | hero-regel "Roberto Djaló … neemt persoonlijk contact met u op"; hoofdstuk 3 (was 7 van 9) |
| Eén canonieke CTA-bestemming | ✔ | elke primaire CTA → `/{locale}/contact` (`data-cta="primary"`) |
| Invoervelden ≥16px, randen ≥3:1 | ✔ | 17px; rand `rule-strong` 4,2:1 op canvas, 3,9:1 op het formuliervel |
| Hooguit 3 verplichte inhoudsvelden | ✔ | naam, e-mail, bericht (+ bestaande toestemmingscheckbox) |
| Inline fouten, focus naar eerste fout of overzicht | ✔ | browsertest §4 |
| Geen conversie-event vóór geslaagde verzending; geen gezondheidsdata naar analytics | ✔ | `form_submit` alleen na `FORM_SUCCESS_EVENT`; browsertest: 0 events bij verzendfout; event zonder inhoud |
| Toestemmingscheckbox niet verwijderd of gewijzigd | ✔ | tekst identiek, nog steeds `required` |
| WCAG 2.2 AA | ✔ voor wat automatisch en met toetsenbord te toetsen is | Lighthouse A11y 100 op 11 routes, browsertest 22/22. Geen test met schermlezer (zie §8) |
| Viewports 320×568, 390×667, 430×932, 768, 1024, 1280, 1440, 200% zoom | ✔ | 240 weergaven, 0 problemen; alle 374 sitemap-URL's op 320 px zonder overflow |
| Lighthouse mobiel Performance ≥90 | ✔ | 91–99 (mediaan van 3), 92–98 op 11 routes (enkele run) |
| Lighthouse A11y ≥95, Best Practices ≥95, SEO ≥95 | ✔ | 100 / 96 / 100 op alle 11 routes |
| LCP ≤2,5 s | **Deels** | In de browser: 0,13–0,18 s (LCP = FCP). Lighthouse-simulatie: 2,2–3,3 s; vóór de redesign 2,8–3,2 s. Zie §5 |
| CLS ≤0,1 | ✔ | 0,000 op alle gemeten routes |
| Geen console- of hydratiefouten | ✔ | 0 op 374 URL's; enige melding is `/_vercel/insights/script.js` 404, bestaat alleen op Vercel |
| DESIGN.md en code gelijk | ✔ | `DESIGN.md` beschrijft de tokens uit `globals.css`; contrastwaarden opnieuw berekend |
| Juridische teksten ongewijzigd | ✔ | SHA-256 identiek (§7) |

## 2. Build en tests

| Controle | Vóór | Na |
| --- | --- | --- |
| `npm test` | 35 bestanden / 295 tests | **37 bestanden / 304 tests**, alle groen; inventarisgate OK |
| `npx tsc --noEmit` | 0 fouten | 0 fouten |
| `npx eslint src scripts` | 0 / 0 | 0 fouten / 0 waarschuwingen |
| `npm run build` | geslaagd | geslaagd, 383 statische pagina's |

Nieuwe of aangepaste tests:

- `visible-without-js.test.ts`: geen Reveal, geen `useSearchParams`-bailout, geen schaduw/blur/korrel.
- `ContactForm.test.tsx`: fouten, focus, conversie-event pas na succes.
- `Header.test.tsx`: navigatie plus mobiel menu (focus, Escape, scroll-lock).
- `seo.test.ts`: merk niet dubbel in de titel, deelkaart zonder merk, canonical.
- `dictionaries.test.ts`: foutteksten gelijk aan de woordenboeken; geen Client Component importeert een woordenboek
  als waarde (houdt ±55 kB uit de JS van elke pagina).

## 3. Routes en viewports

**Route-inventaris** (uit de databron): 12 routes × NL/EN, 169 studiepagina's × 2, 6 artikelen × 2, plus 404,
error, global-error, `/api/evidence`, `sitemap.xml`, `robots.txt`. De sitemap telt vóór en na **374 URL's**; geen URL
toegevoegd of verdwenen. Redirects ongewijzigd.

| Controle | Omvang | Resultaat |
| --- | --- | --- |
| Responsieve matrix | 15 routes × NL/EN × 8 viewports (320×568, 390×667, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 640×450 = 200% zoom op 1280) = 240 weergaven | 0 problemen (status, overflow, consolefouten). Eén regressie uit revisieronde 2 (bewijskrachtlabel op 320 px, 5 px overflow) gevonden en hersteld |
| Alle sitemap-URL's | 374 URL's op 320×568 | 0 problemen |
| Tekst die binnen een vak uitsteekt | 14 routes × NL/EN op 320 px | Drie gevallen gevonden en hersteld: de datum in het hero-folio, de pijleraantallen in het Engelse bibliotheekfolio en een lange URL in de inhoudsopgave van de privacyverklaring (alleen opmaak; de tekst is onveranderd). Het schuine watermerk "Demo, geen persoonlijk advies" op Maaltijdbriefing wordt bewust afgesneden; dezelfde tekst staat voluit in de statusregel erboven |
| Doelen <24 px | alle weergaven | Alleen de skiplink in rust (1×1, verborgen tot focus) en de native radio's/checkbox (20×20) binnen een label van ≥52 px hoog of een klikbaar label |
| 404 | `/nl/bestaat-niet`, `/en/bestaat-niet` | status 404, eigen statuspagina |

**Paginahoogte mobiel (390 px):** homepage 10.520 → 9.201 px (−13%). Binnenpagina's zijn langer geworden, omdat
kantlijnfeiten, bronnen en het werkwijzeschema op mobiel onder elkaar staan. Begeleiding 7.074 → 8.153, Werkwijze
7.033 → 8.780, Bibliotheek 15.012 → 15.886, Contact 2.738 → 4.010. De verzendknop op Contact staat wel hoger:
1.938 → 1.548 px.

## 4. Toegankelijkheid

Lighthouse Accessibility: **100** op alle 11 gemeten routes (vóór: 91–100; `/nl/blog` had 91).

Browsertest (`interact.mjs`, Playwright), **22/22 geslaagd**:

- Eerste Tab = zichtbare skiplink; Enter zet de focus op `main`.
- Tabvolgorde header: logo → Begeleiding → Werkwijze → Over REZA → Kennis & tools → taal → proefles.
- Dropdown "Kennis & tools": opent met Enter (`aria-expanded`), sluit met Escape.
- Mobiel menu: focus naar binnen, focusval, Escape sluit en zet de focus terug op de menuknop, scroll-lock aan en weer
  uit.
- Formulier leeg verzenden: focus op het foutoverzicht, links naar alle vier velden, `aria-invalid` en
  `aria-describedby` per veld.
- Geldige aanvraag (lokaal zonder mailer): de verzendfout is zichtbaar en krijgt de focus, de ingevulde gegevens
  blijven staan en er gaat geen succes- of conversie-event uit.
- Alle invoervelden ≥16px; 200% zoom zonder horizontale scroll.

Contrast (berekend, WCAG-formule): tekst bone 16,3:1, bone-muted 10,7:1, bone-subtle 6,9:1, goud 8,2:1 op canvas.
Donkere tekst op de gouden knop 8,2:1. Randen van bediening 4,2:1. Bewijskrachtkleuren A–D allemaal ≥3:1, met de
aantallen ook als tekst. Volledige tabel in `DESIGN.md` §1.

Overig: de toestemmingsbalk had `role="dialog"` zonder focusbeheer; het is nu een gelabelde `aside`, met Toestaan en
Weigeren in gelijk gewicht. Het logo staat nu in de header (was een tekst-"R"). De taalwissel en de menuknop zijn
≥44×44 px.

## 5. Performance

**Lighthouse mobiel (gesimuleerde throttling), mediaan van 3 runs, zelfde machine:**

| Route | Vóór Perf | Na Perf | Vóór LCP (sim.) | Na LCP (sim.) | Na TBT |
| --- | --- | --- | --- | --- | --- |
| `/nl` | 94 | 95 | 2,94 s | 2,99 s | 46 ms |
| `/nl/begeleiding` | 94 | 96 | 3,01 s | 2,85 s | 53 ms |
| `/nl/onderzoeken` | 93 | 91 | 3,22 s | 3,30 s | 127 ms |
| `/nl/onderzoeken/acsm-…` | 95 | 97 | 2,96 s | 2,55 s | 54 ms |
| `/nl/contact` | 95 | 99 | 2,94 s | 2,19 s | 60 ms |

Enkele run op 11 routes (na): Performance 92–98, A11y 100, Best Practices 96, SEO 100, CLS 0,000.

**Over LCP.** In de browser is LCP gelijk aan FCP: 128 ms (studiepagina) en 176 ms (homepage). Het LCP-element is
tekst (de lead), niet een afbeelding. De hogere gesimuleerde waarde komt van Lighthouse's Lantern-model: dat rekent
alle bytes mee die vóór de waargenomen LCP zijn aangevraagd, en daaronder valt ±180 kB framework-JavaScript (React en
Next.js) dat op elke pagina laadt. Dezelfde 2,8–3,2 s stond er vóór de redesign. Het doel "LCP ≤2,5 s" is in de
simulatie in de mediaan alleen op Contact gehaald (in losse runs ook op home en de artikelindex, 2,4 s). Of het in het veld wordt gehaald, blijkt pas na deployment uit echte
gebruikersdata (Vercel Speed Insights of Chrome UX Report).

Wat de redesign aan gewicht heeft gedaan:

- **Studiepagina:** 708 → 431 kB overdracht, JS 388 → 180 kB. De volledige studiedataset (178 kB) ging vóór de
  redesign als JS-chunk mee; de taxonomie staat nu in een los bestand (`study-taxonomy.ts`).
- **Homepage-HTML:** 147 → 99 kB. Het hele woordenboek zat als prop van de header in elke pagina; de header krijgt nu
  alleen wat hij gebruikt (`header-dictionary.ts`).
- **Client-JS op elke pagina:** twee kopieën van het Nederlandse woordenboek (±40 kB gecomprimeerd) via de
  foutgrenzen zijn eruit (`error-copy.ts`). Dat stond er ook al vóór de redesign.
- **Lettertype voor koppen:** Newsreader alleen met de gewichtas, 58 kB (de variant met optische maat was 130 kB).
- **Bibliotheek:** iets trager (93 → 91, TBT 87 → 127 ms). Dat is de prijs van de eis "inhoud zonder JavaScript":
  alle 169 rijen staan nu in de HTML in plaats van later via JavaScript. Zoeken over samenvatting, conclusie en
  praktijk blijft werken, dus de velden zijn niet ingekort.

## 6. SEO

Vergelijking van de `<head>` van alle 374 sitemap-URL's, oud ↔ nieuw:

- **Gelijk:** canonical, hreflang (nl, en), robots, `<html lang>`, sitemap, redirects.
- **Exact één `h1`** op elke URL.
- **Bewust gewijzigd:** titels en descriptions van zes pagina's per taal, die nu hun eigen `meta`-tekst gebruiken.
  De studietitels hebben "Onderzoeksbibliotheek" in plaats van "Evidence library". `og:title` staat overal zonder
  merknaam. Blog en Maaltijdbriefing hebben er een `BreadcrumbList` bij. Details en de beslissing voor Roberto staan in
  `CONTENT_MIGRATION_LEDGER.md` §11.
- De breadcrumb-JSON-LD van studiepagina's linkt nu naar `?pijler=`, de parameter die de bibliotheek leest
  (vóór: `?pillar=`).

## 7. Zero-loss en juridisch

- Tekstvergelijking oud ↔ nieuw op 32 routeweergaven en P0-controle (31/31): zie `CONTENT_MIGRATION_LEDGER.md` §11.
- Juridische databestanden, SHA-256 vóór = na:

| Bestand | SHA-256 |
| --- | --- |
| `src/data/juridisch/cookies.ts` | `001f193eaefa29b978dd399684379da4d35b5281c0e6720168b5aa8405c582f2` |
| `src/data/juridisch/disclaimer.ts` | `6eddb4338692db7387b974c97574fb808b204f1575324f4a7b185022b1795293` |
| `src/data/juridisch/privacy.ts` | `8154c102b497c52b72b456798820cd0309265bcd3aad7db5c6dc28df4dac900a` |
| `src/data/juridisch/types.ts` | `73bbac3026bfb582032413028f7e66bb390b52cec05a1c60fa5b915c2d4091fc` |

- Ongewijzigd (git diff tegen `b527141` leeg): `src/data/blog.ts`, `src/data/company.ts`, alle studierecords,
  `src/app/[locale]/contact/actions.ts`, de API-routes.
- `src/data/studies.ts`: alleen de typen `Pillar` en `Rating` en de volgordes zijn verplaatst naar
  `study-taxonomy.ts` en worden opnieuw geëxporteerd; geen record gewijzigd, dus geen verificatiedatum aangepast.
- REZA Legal-repository: niet aangeraakt.

## 8. Beperkingen en open punten

1. **Geen test met een echte schermlezer** (VoiceOver/NVDA) en geen test op een fysiek iOS- of Android-toestel. Wel:
   Lighthouse, toetsenbord en ARIA-controles in Chromium. Advies: één ronde VoiceOver op iPhone vóór livegang.
2. **LCP in de simulatie >2,5 s** op de meeste pagina's (zie §5). Dit is niet door de redesign ontstaan en ook niet
   verder op te lossen zonder framework-JS te schrappen. Na deployment meten met velddata.
3. **Geen meting tegen productie** of een Vercel-preview; alles lokaal. De container kan productie niet bereiken.
4. **Safari en Firefox niet getest**, alleen Chromium. De gebruikte CSS (`text-wrap`, `:has()`, `mask`) heeft in
   beide moderne versies ondersteuning; `text-wrap: balance/pretty` valt in oudere browsers terug op gewone
   regelafbreking.
5. **Geen fotografie.** De site is typografisch compleet; de opdracht voor een shoot staat in
   `docs/fotoshoot-brief.md`.
6. **Feiten die Roberto moet bevestigen** staan in `CONTENT_MIGRATION_LEDGER.md` §9 (o.a. navigatiekeuze,
   e-mailadres, wie de sessies geeft, titelwijzigingen).
7. **Ongebruikte bestanden** die buiten deze redesign vallen en zijn blijven staan: `public/brand/reza-logo-hero.png`
   en `reza-logo-64.png` (nergens meer gebruikt), `src/components/jarvis/ChatWidget.tsx` (niet gerenderd; bevat nog
   je-vorm en het verouderde aantal "167").
8. Een eerste onafhankelijke review (6/10) is in revisieronde 2 verwerkt. Een tweede onafhankelijke review van de
   eindstand is niet gedaan.

## 9. Screenshots

Voor en na, telkens mobiel 390×667 (eerste scherm en volledige pagina) en desktop 1440×900:
`docs/redesign/screenshots/voor/` en `docs/redesign/screenshots/na/`. Onderwerpen: home, begeleiding,
onderzoeken (bibliotheek), onderzoek-detail (ACSM position stand), blog, contact, plus het geopende mobiele menu.
