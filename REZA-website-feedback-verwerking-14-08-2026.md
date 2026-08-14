# REZA Health & Performance — verwerking klantreview 14 augustus 2026

**Bron:** interne review door een collega ("REZA Health & Performance — kritische review + briefing voor Claude Code"), gedateerd 14 augustus 2026. **Scope van de review:** rezahealthandperformance.nl (deze repo) + reza-mauve.vercel.app / REZA Strength Log (**ándere repo**, `rtyyn68dsf-rgb/REZA-`, niet aangesloten op deze sessie).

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

## 🟢 Was al opgelost (uit eerdere audit, 12-08-2026 — voor de volledigheid meegenomen in deze afstreeplijst)

- [x] **P2 — Contactformulier-spambescherming.** Honeypot-veld, server-side validatie, in-memory rate limiting zijn al aanwezig (`src/lib/rate-limit.ts`, `contact/actions.ts`). De reviewer zag dit niet expliciet terug, maar het zit er al.
- [x] **P2 — Canonical/hreflang.** Sitebreed aanwezig via `src/lib/seo.ts` (12-08-audit).
- [x] **P2 — EN-versie doelgroep.** In `en.ts` staat al vastgelegd dat de Engelse versie voor Roberto's Amsterdamse expat-doelgroep is (niet zomaar "geen strategie"); `hreflang`/`alternates.languages` zijn correct ingesteld voor beide talen.

---

## 🔴 P0 — open, nodig van jou (blokkerend volgens de reviewer)

- [ ] **P0-1 Locatie.** Straat + huisnummer, postcode, plaats, regio-omschrijving. Zodra ik dit heb: locatieblok in de footer, contactpagina met adres + kaart, plaatsnaam in title-tags, `LocalBusiness`-schema.
- [ ] **P0-2 Bedrijfs-/juridische gegevens.** KvK-nummer, btw-nummer, telefoonnummer, e-mailadres. Nodig voor `/privacy`, `/voorwaarden`, een footer met bedrijfsgegevens, en om het akkoordvinkje in het contactformulier ergens naartoe te laten linken. **Ik heb dit bewust niet zelf verzonnen of met placeholders ingevuld** — een privacyverklaring zonder echte verwerkingsverantwoordelijke is juridisch zinloos, en dat past niet bij de discipline die deze codebase al hanteert (zie de code-comments in `nl.ts` over eerder ontbrekende feiten).
- [ ] **P0-3 Foto's.** Minimaal één professionele foto van jou (home + over-reza) en 3–5 foto's van de trainingsomgeving.
- [ ] **P0-4 Cliëntcases.** 3 casebeschrijvingen van 300–500 woorden (anoniem mag): uitgangspunt, plan, meetmomenten, uitkomst, bijsturing. Reviewer noemt dit de hoogste ROI-actie op de hele site.
- [ ] **P0-5 Kwalificaties.** Welke trainersopleiding/certificering/scholing wil je noemen op Over REZA? Zijn ze er niet of beperkt: dat zelf benoemen en uitleggen waar de expertise dan wél op rust, past beter bij het merk dan stilte.

## 🟠 P1 — open, nodig van jou

- [ ] **P1-6 Prijsbeleid.** Zie beslisvraag hieronder.
- [ ] **P1-7 Lichte CTA / lead magnet.** Bijvoorbeeld een korte gids ("Zeven vragen die je je trainer zou moeten kunnen stellen") in ruil voor een e-mailadres — ik kan de tekst opzetten zodra je akkoord is op het idee en het onderwerp.
- [ ] **P1-8 Evidence library → REZA-standpunten.** 8–12 artikelen van 600–1.000 woorden bovenop de bibliotheek, elk gelinkt aan onderliggende studies, plus zoek/paginering op de bibliotheekpagina zelf. Grootste stuk werk op de lijst (impact hoog, moeite hoog) — apart traject, ik hoor graag welke standpunten prioriteit hebben.
- [ ] **P1-9 Strength Log-pagina.** Zie beslisvraag hieronder.
- [ ] **P1-11 Aanspreekvorm "u".** Zie beslisvraag hieronder.

## 🟡 P2 — technisch/SEO, open

- [ ] **Titles + plaatsnaam.** Afhankelijk van P0-1.
- [ ] **`LocalBusiness`/`Person`/`FAQPage`-schema.** Afhankelijk van P0-1, P0-5, en (voor FAQPage) echte FAQ-content die nu nergens op de site staat.
- [ ] **Analytics.** Er draait nu niets (geen GA/Plausible/Vercel Analytics gevonden in de code). Welke tool wil je? Dan bouw ik het in.
- [ ] **Contactformulier-bevestigingsmail aan de bezoeker.** Er is al een bevestiging op de pagina zelf (`successTitle`/`successBody`), maar geen automatische bevestigingsmail náár de bezoeker — kan ik toevoegen aan `src/lib/mailer.ts` zodra Zoho actief is (zie audit 12-08, punt 1, nog steeds de enige blokkade voor de mailflow).

## Strength Log-app (reza-mauve.vercel.app)

Zit in een **andere repo** (`rtyyn68dsf-rgb/REZA-`) die niet is aangesloten op deze sessie — ik kan de technische P2-punten van de reviewer (eigen domein i.p.v. `reza-mauve.vercel.app`, `noindex` tot productie, AVG-check op cliëntgegevens/blessure-info) pas oppakken zodra die repo aan de sessie is toegevoegd. Zeg het en ik regel dat.

---

## Beslissingen die alleen jij kunt nemen

Deze vier zijn in de chat als losse vragen gesteld, met kort de reden waarom ze het vervolg bepalen:

1. **Prijstransparantie** — bepaalt of/wat er in de microcopy op Begeleiding & Diensten en de homepage-CTA komt.
2. **Lokaal vs. landelijk positioneren** — bepaalt title-tags, contentrichting en of de EN-versie blijft bestaan.
3. **Aanspreekvorm "u" vs. "je"** — bepaalt of alle bestaande copy consistent blijft of herschreven moet worden.
4. **Strength Log in de hoofdnavigatie** — bepaalt of hij erin blijft (met binnenkort een demo/screenshots) of er nu uit gaat tot er iets te tonen is.
