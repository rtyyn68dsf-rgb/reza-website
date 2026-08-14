# REZA Health & Performance — verwerking klantreview 14 augustus 2026

**Bronnen:**
1. Interne review door een collega ("REZA Health & Performance — kritische review + briefing voor Claude Code"), 14 augustus 2026. **Scope:** rezahealthandperformance.nl (deze repo) + reza-mauve.vercel.app / REZA Strength Log (**ándere repo**, `rtyyn68dsf-rgb/REZA-`, niet aangesloten op deze sessie).
2. **Masterdocument website — versie 2** (14 augustus 2026): Roberto's antwoorden op de review + een aanvullende 40-vragenronde. Dit is de bron voor ronde 2 hieronder — strategische kern, doelgroep, locatie & hybride model, Roberto's echte achtergrond, klantreis, prijskader en de concrete TO-DO-lijst met prioriteiten.

**Kernoordeel van de reviewer:** de copy is uitzonderlijk goed (beter dan 95% van de NL PT-markt), maar de site is een merkpresentatie, geen verkopende website — vier dure gaten: geen locatie, geen bedrijfs-/juridische gegevens, geen foto's, geen bewijs van resultaat. Plus één inconsistentie: 160 bronnen over vreemden, nul bewijs over eigen cliënten.

Dit document volgt dezelfde structuur als `REZA-website-productieklaar-audit.md` (12-08-2026): wat is verwerkt, wat staat open, en wat heeft input van Roberto nodig. Vink af wat klaar is; de rest is actielijst.

---

## ✅ Verwerkt in deze sessie (geen ontbrekende feiten nodig)

- [x] **P1-10 — Hero-headline.** "Perfectie in begeleiding." (een onbewijsbare superlatief, precies het type claim dat de rest van de site — evidence library, expliciete grenzen — afwijst) vervangen door **"Begeleiding waarvan u elke keuze kunt navragen."** (NL) / **"Coaching where every choice can be questioned."** (EN), in lijn met het advies van de reviewer en de bestaande meta-description. `src/i18n/dictionaries/nl.ts`, `en.ts`.
- [x] **P1-10 — `[ SYSTEM // REZA HEALTH & PERFORMANCE ]`-label.** De tech-/terminal-esthetiek boven de hero, die botste met de bedachtzame klinische merktoon, is weggehaald. Eyebrow toont nu gewoon de merknaam. `src/components/home/Hero.tsx`, met een bijgewerkte voetnoot in `DESIGN.md`.
- [x] **P2 — Geen og:image.** Nieuwe `opengraph-image.tsx` (+ hergebruikt voor `twitter-image.tsx`) per locale: gegenereerd 1200×630-beeld met het merkmerk, de nieuwe hero-headline en de meta-description, in de bestaande zwart/goud-kleurtokens. Statisch gebouwd voor NL en EN (`generateStaticParams`). Elke gedeelde link toont voortaan een gemerkt beeld i.p.v. een kale tekstregel.
- [x] **P2 — Twitter-card op "summary".** `twitter: { card: "summary_large_image" }` toegevoegd aan de metadata in `layout.tsx`; werkt samen met bovenstaand beeld.
- [x] **P2 — Geen structured data (deels).** `Organization`-JSON-LD toegevoegd sitebreed (naam, url, logo, omschrijving) — de velden die al vaststaan. **Bewust géén `LocalBusiness`/`Person`/`FAQPage`**: die hebben adres, kwalificaties resp. FAQ-content nodig die nog ontbreken (zie open punten hieronder). Makkelijk uit te breiden zodra die er zijn.

Geverifieerd: `npm run lint` (0 issues), `npx tsc --noEmit` (0 typefouten), `npx next build` (343 routes, succesvol, alle nieuwe routes statisch).

## ✅ Verwerkt — ronde 2 (Masterdocument V2, feiten nu bekend)

- [x] **P0-1 Locatie & contact, sitewide.** Footer op elke pagina toont nu regio ("Amersfoort · provincie Utrecht — training in Baarn, Amersfoort en Utrecht, aan huis, op het werk of online"), telefoon (`06 50 90 90 79`), e-mail (`info@rezahealthandperformance.nl`) en WhatsApp (`wa.me/31650909079`). Contactpagina kreeg een eigen "Waar"-sectie. `Footer.tsx`, `contact/page.tsx`, `nl.ts`/`en.ts`. **Let op:** het adres Geerenweg 10, Baarn staat bewust **niet** in de zichtbare copy of in structured data — de postcode was in het masterdocument zelf onzeker ("3741?") en dat adres hoort bij een strikt gescheiden andere onderneming (§3/§11: geen kruisverwijzingen). Zodra je de volledige, bevestigde postcode geeft, kan die er specifiek bij.
- [x] **P0-1 — `LocalBusiness`-schema.** JSON-LD uitgebreid van generieke `Organization` naar `LocalBusiness` met telefoon, e-mail, `addressLocality: Amersfoort`, `addressRegion: Utrecht` en `areaServed` (Baarn/Amersfoort/Utrecht/provincie Utrecht).
- [x] **P0-1 — Titles + plaatsnaam.** Home- en contactpagina-titles bevatten nu "Baarn & Amersfoort" (target keyword uit §18 "personal trainer Baarn").
- [x] **P0-5 Kwalificaties.** Over REZA heeft nu een eigen sectie "Wat daaronder ligt": Fitness A en B, bewegingswetenschap hbo-niveau, rechtenstudie, jarenlange praktijkervaring bij sportscholen.
- [x] **Roberto's echte achtergrond.** De eerder bewust generieke bio (audit 12-08-2026: "mist het persoonlijke achtergrondverhaal") is vervangen door de echte: 32 jaar, rechtsgeleerdheid met basis in recht/ICT, persoonlijk traject van ~55 kg, ~5 jaar in de sport. Verwerkt op zowel Over REZA als de homepage-teaser (`achterReza`).
- [x] **"Waarom REZA" / betrokkenheid.** Nieuwe sectie op Over REZA: meer dan 100 mensen persoonlijk begeleid, bewust geen formele resultaatgarantie — wel aantoonbare resultaten in data, functioneren en omgeving.
- [x] **Medische positionering.** Nieuwe regel op Begeleiding & Diensten: REZA behandelt geen medische aandoeningen, helpt wel met bewegen naast/onder medische begeleiding waar dat past.
- [x] **Klantreis & afspraakflow.** Nieuwe sectie "Zo verloopt het eerste contact" op de contactpagina: de zes stappen uit §7 (korte aanvraag → belmoment → kennismaking → fysieke afspraak → analyse → concreet voorstel).
- [x] **Kort formulier + leeftijd.** Contactformulier heeft nu een leeftijdveld (12–110, met validatie), sitebreed in NL/EN, inclusief in de e-mail naar Roberto. `ContactForm.tsx`, `contact-validation.ts`, `actions.ts`, `mailer.ts`.
- [x] **Flexibiliteit als USP.** Nieuwe regel onder de 1-op-1/1-op-2-kaarten op de homepage: trainen buiten, thuis, op het werk, bij een sportschool naar keuze of online.
- [x] **"Wat u krijgt".** Nieuwe sectie op Begeleiding & Diensten met de negen concrete handvatten uit §8 (trainingsplan, voedingsrichtlijnen, REZA-app, meetgegevens, thuisoefeningen, enzovoort).
- [x] **"Wanneer bent u klaar bij REZA?"** Nieuwe sectie op Werkwijze: de anti-afhankelijkheidsfilosofie uit §9 — expliciet het tegenovergestelde van "klanten zo lang mogelijk vasthouden".
- [x] **Analytics.** Vercel Analytics + Speed Insights toegevoegd (geen los account/cookiebanner nodig, werkt automatisch op Vercel). Search Console-domeinverificatie zelf is geen codewijziging en blijft aan jou.

Geverifieerd (ronde 2): `npm run lint` (0 issues), `npx tsc --noEmit` (0 typefouten), `npx next build` (343 routes, succesvol) + steekproef op de draaiende site dat alle nieuwe secties daadwerkelijk renderen.

## 🟢 Was al opgelost (uit eerdere audit, 12-08-2026 — voor de volledigheid meegenomen in deze afstreeplijst)

- [x] **P2 — Contactformulier-spambescherming.** Honeypot-veld, server-side validatie, in-memory rate limiting zijn al aanwezig (`src/lib/rate-limit.ts`, `contact/actions.ts`). De reviewer zag dit niet expliciet terug, maar het zit er al.
- [x] **P2 — Canonical/hreflang.** Sitebreed aanwezig via `src/lib/seo.ts` (12-08-audit).
- [x] **P2 — EN-versie doelgroep.** In `en.ts` staat al vastgelegd dat de Engelse versie voor Roberto's Amsterdamse expat-doelgroep is (niet zomaar "geen strategie"); `hreflang`/`alternates.languages` zijn correct ingesteld voor beide talen.

---

## 🔴 P0 — nog open, nodig van jou (blokkerend volgens de reviewer)

- [ ] **P0-1 (restant) Bevestigde postcode Baarn.** "Geerenweg 10, 3741? Baarn" had een onzekere postcode in het masterdocument. Geef de volledige, bevestigde postcode en ik verwerk 'm in de `LocalBusiness`-schema (bewust nu weggelaten, zie hierboven).
- [ ] **P0-2 KvK-nummer en btw-nummer.** Expliciet in het masterdocument als "toevoegen zodra aangeleverd" en "nog niet ingevuld" gemarkeerd. Nodig voor een footer met volledige bedrijfsgegevens.
- [ ] **P0-2 Privacyverklaring, algemene voorwaarden, cookiebeleid.** Het masterdocument markeert dit expliciet als bewust nog *niet* in te vullen ("definitieve privacyverklaring... nog niet ingevuld") — dus ik heb hier bewust geen pagina's voor gebouwd. Zodra jij de inhoud (in elk geval KvK/btw, en voor de voorwaarden ook je annulerings-/betalingsbeleid) aanlevert, bouw ik `/privacy` en `/voorwaarden` en link ik het akkoordvinkje in het contactformulier ernaartoe.
- [ ] **P0-3 Foto's.** Het masterdocument noemt bestaand beeldmateriaal "in de Drive", maar ik heb geen toegang tot je Google Drive in deze sessie. **Upload de foto's van jou en de trainingsomgeving direct in de chat** (of geef Drive-toegang) en ik verwerk ze op home + Over REZA. Professionele fotoshoot volgt later (P2, expliciet).
- [ ] **P0-4 Cliëntcases.** Het masterdocument bevestigt dit als P0 maar levert de daadwerkelijke casebeschrijvingen niet aan. 3 casebeschrijvingen van 300–500 woorden (anoniem mag): uitgangspunt, plan, meetmomenten, uitkomst, bijsturing. Nog altijd de hoogste ROI-actie op de hele site.

## 🟠 P1 — nog open, nodig van jou

- [ ] **P1-6 Prijsbeleid.** Het masterdocument is hier expliciet: €49 is een voorbeeld van Roberto, geen vastgesteld bedrag/product — de exacte betekenis (per maand, week, sessie) is nog niet bepaald. Ik heb dus bewust **niets** aan de prijsmicrocopy veranderd ("tarieven bespreken we in het gesprek" staat nog). Zodra je de definitieve structuur hebt, verwerk ik een vanaf-bedrag.
- [ ] **P1-7 Lead magnet — inhoud.** Titel is definitief: *"De REZA Gids voor een gezonde levensstijl in een druk leven."* Ik heb dit nog niet als downloadbare/gated flow gebouwd — dat vraagt om de daadwerkelijke inhoud van de gids en een keuze over de aflevermethode (automatisch vs. Roberto verstuurt 'm zelf na aanmelding). Zeg het zodra je de inhoud hebt en ik bouw de aanmeldflow.
- [ ] **P1-8 Evidence library → REZA-standpunten.** Het masterdocument bevestigt dit als P1 maar levert de definitieve eerste 8–12 standpunten niet aan (expliciet nog niet uitgewerkt). Zodra je aangeeft welke standpunten prioriteit hebben, werk ik ze uit.
- [ ] **App/Store-architectuur (P1, §13/§14).** Het masterdocument vraagt om de app "subtiel" te tonen (telefoonmockups, schermen) — ook dit materiaal staat "in de Drive". Zelfde als P0-3: lever de schermen/mockups aan en ik verwerk ze. De Store zelf hoeft nu nog niet zichtbaar te zijn; de huidige Next.js-architectuur (routes toevoegen zonder herontwerp) ondersteunt dat al zonder aanpassing.

## 🟡 P2 — open

- [ ] **`Person`/`FAQPage`-schema.** `LocalBusiness` staat er nu; `Person` (Roberto) en `FAQPage` volgen zodra er FAQ-content is resp. zodra je een achternaam/volledige identiteit wilt tonen.
- [ ] **Contactformulier-bevestigingsmail aan de bezoeker.** Er is al een bevestiging op de pagina zelf (`successTitle`/`successBody`), maar geen automatische bevestigingsmail náár de bezoeker — kan ik toevoegen aan `src/lib/mailer.ts` zodra Zoho actief is (zie audit 12-08, punt 1, nog steeds de enige blokkade voor de mailflow).
- [ ] **Search Console-domeinverificatie.** Geen codewijziging, moet je zelf doen (DNS/meta-tag verificatie) — zeg het als je de verificatiecode hebt, dan zet ik 'm erin.

## Strength Log-app (reza-mauve.vercel.app)

Zit in een **andere repo** (`rtyyn68dsf-rgb/REZA-`) die niet is aangesloten op deze sessie — ik kan de technische P2-punten van de reviewer (eigen domein i.p.v. `reza-mauve.vercel.app`, `noindex` tot productie, AVG-check op cliëntgegevens/blessure-info) pas oppakken zodra die repo aan de sessie is toegevoegd. Zeg het en ik regel dat.

---

## Beslissingen die alleen jij kunt nemen

- [x] **Lokaal vs. landelijk positioneren.** Beantwoord in Masterdocument V2 §3: hybride model, provinciebreed vanuit Utrecht met vaste locaties Baarn/Amersfoort/Utrecht + sportscholen/aan huis/werk/online. EN-versie blijft (voor de Amsterdamse expat-doelgroep) en moet blijven meesynchroniseren met NL. Verwerkt.
- [x] **Aanspreekvorm "u" vs. "je".** Beantwoord in §2: consequent "u". Geen wijziging nodig, al het nieuwe materiaal is al in "u" geschreven.
- [ ] **Strength Log in de hoofdnavigatie.** Niet behandeld in het masterdocument — staat nog open. Laten staan tot er een demo is, er nu uitgooien, of er een wachtlijst-teaser van maken?
- [ ] **Community-sectie (§10).** Het masterdocument beschrijft een 12-maanden-ambitie (~50 betalende klanten in een community) als toekomstbeeld, niet als huidige stand. Ik heb dit bewust niet als live claim op de site gezet (zou nu feitelijk onjuist zijn). Wil je dit al zichtbaar maken als "in opbouw"-vooruitblik, of wachten tot het er daadwerkelijk is?
