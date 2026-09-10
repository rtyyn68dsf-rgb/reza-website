# REZA Websites — Verificatiematrix & SEO/Tracking-Releasebewijs

> **Datum:** 2026-09-10 (bijgewerkt)
> **Branch:** `docs/qa-seo-tracking-verification` (gepusht naar origin)
> **Commit:** `310f8ca` → gepusht als `origin/docs/qa-seo-tracking-verification`
> **Scope:** `reza-website` (Health & Performance) + `reza-legal` (Legal)
> **Bronnen:** Gemini Legal-rapport, Gemini Health-rapport, actuele repository-inspectie, live-site verificatie

---

## 0. Samenvatting

- **Push:** Commit `310f8ca` is succesvol gepusht naar `origin/docs/qa-seo-tracking-verification`.
- **Live sitemap:** De bevinding dat `sitemap.xml` de vier blogartikelen niet zou tonen, is **onjuist**. De live sitemap bevat alle 4 gepubliceerde artikelen (NL + EN = 8 URLs). Geen codebug, geen cache-probleem.
- **SEO-meetwinst:** Huidige sitemap wegt conversiepagina's zwaarder dan studiepagina's, `lastmod` is statisch (geen build-datum), hreflang is correct. Geen UTM-vervuiling.
- **Echte blockers:** 2 (consent-banner + event-tracking). Beide zijn geen coderegel, maar configuratie.

---

## 1. Verificatiematrix — Gemini-voorstellen

Elk concreet gegeven uit de Gemini-rapporten gelabeld als:
- **BEWEZEN** — aantoonbaar aanwezig in code of live-site
- **WEGLATEN** — niet aanwezig, niet geïmplementeerd
- **BESLUIT NODIG** — onbevestigde claim die Roberto moet bevestigen/weigeren
- **VEILIG HERFORMULEREN** — claim is misleidend, onjuist of risicovol

### 1.1 REZA Legal — Gemini-voorstellen

| # | Gegeven | Label | Bron / Toelichting |
|---|---------|-------|-------------------|
| L1 | `LegalService` JSON-LD | **WEGLATEN** | Niet geïmplementeerd. Alleen `Article` + `BreadcrumbList` JSON-LD voor blog/expertise. |
| L2 | Telefoon `+316****0000` | **WEGLATEN** | Placeholder uit rapport; niet in code. Geen enkel telefoonnummer op de site. |
| L3 | Openingstijden `08:30–18:00` | **WEGLATEN** | Niet in code. Geen openingstijdenpagina of -vermelding. |
| L4 | `priceRange: €€` | **WEGLATEN** | Geen prijsinformatie op de site. |
| L5 | "Beoordeeld met 5 sterren door ondernemers" | **WEGLATEN** | Geen reviewwidget, geen sterren, geen testimonials. |
| L6 | "€ 495 — Contract QuickScan & Redline" | **WEGLATEN** | Geen pakketten, geen prijzen, geen productized services. |
| L7 | "100% Geheimhouding gegarandeerd" | **WEGLATEN** | Niet geïmplementeerd. |
| L8 | "Reactie binnen 1 werkdag" | **WEGLATEN** | Niet geïmplementeerd. |
| L9 | "Vaste prijsafspraken" | **WEGLATEN** | Niet geïmplementeerd. |
| L10 | WhatsApp Click-to-Chat knop | **WEGLATEN** | Geen WhatsApp-links op de site. |
| L11 | "Plan gratis juridische scan" | **WEGLATEN** | Quickscan bestaat maar is geen "gratis scan" — tag "In Principe Gratis" staat wel op homepage. |
| L12 | "Populairste keuze" label | **WEGLATEN** | Geen pakketten om een als "populairste" te labelen. |
| L13 | Functietitel "jurist" | **BEWEZEN** | `src/data/blog.ts` rol: "Jurist, REZA Legal". `over-reza-legal/page.tsx`: "Roberto is de jurist achter REZA Legal". |
| L14 | "Geen advocatenkantoor" | **BEWEZEN** | `Footer.tsx` + `over-reza-legal/page.tsx`: expliciet vermeld. |
| L15 | "In Principe Gratis" (Quickscan) | **BEWEZEN** | `src/app/page.tsx` ProtocolTag: "[ Quickscan — In Principe Gratis ]". |
| L16 | "MKB — 1 tot 50 medewerkers" | **BEWEZEN** | `src/app/page.tsx` ProtocolTag. |
| L17 | "RECHT × AI" hero | **BEWEZEN** | `src/app/page.tsx` h1. |
| L18 | "AI Governance & Compliance" | **BEWEZEN** | `src/app/page.tsx` eyebrow. |
| L19 | "Roberto is de jurist achter REZA Legal" | **BEWEZEN** | `over-reza-legal/page.tsx`. |
| L20 | "REZA Legal is geen advocatenkantoor" | **BEWEZEN** | `Footer.tsx` + `over-reza-legal/page.tsx`. |

### 1.2 REZA Health & Performance — Gemini-voorstellen

| # | Gegeven | Label | Bron / Toelichting |
|---|---------|-------|-------------------|
| H1 | `HealthClub` JSON-LD | **WEGLATEN** | Niet geïmplementeerd. Alleen `Organization` (minimaal), `ScholarlyArticle`, `BreadcrumbList`. |
| H2 | Telefoon `+316****0000` | **WEGLATEN** | Placeholder; niet in code. Geen telefoonnummer op de site. |
| H3 | "Amersfoort" vestigingsplaats | **WEGLATEN** | Niet in code. `[[vestigingsplaats]]` placeholder in content-pack noemt "Baarn" maar dit is NIET in de live-site. |
| H4 | `priceRange: €€€` | **WEGLATEN** | Geen prijsinformatie. "Tarieven bespreken we in het gesprek" is de enige verwijzing. |
| H5 | "Boutique Coaching & Performance • Amersfoort" | **WEGLATEN** | Niet in code. |
| H6 | "Private — Geen overvolle gym" | **WEGLATEN** | Niet in code. "1-op-1 of 1-op-2" is het closest equivalent. |
| H7 | "24/7 Accountability" | **WEGLATEN** | Niet in code. Geen 24/7-claims. |
| H8 | "100% Maatwerk Data" | **WEGLATEN** | Niet in code. |
| H9 | "bloedwaarden" | **WEGLATEN** | Niet in code. Geen medische claims of bloedwaardevermeldingen. |
| H10 | "Vraag een intake & analyse aan" | **WEGLATEN** | Niet in code. CTA is "Plan een kennismaking". |
| H11 | "Wij nemen binnen 24 uur contact met je op" | **WEGLATEN** | Niet in code. "We nemen persoonlijk contact op" zonder tijdspecificatie. |
| H12 | "Discretie gegarandeerd" | **WEGLATEN** | Niet in code. |
| H13 | "1-op-1 en 1-op-2 begeleiding" | **BEWEZEN** | `nl.ts` vorm.items: "1-op-1" + "1-op-2". Homepage: "Alleen 1-op-1 en 1-op-2". |
| H14 | "Vijf pijlers" | **BEWEZEN** | `nl.ts` pillars.items: Training & beweging, Voeding, Mentale coaching, Prestatie, Herstel. |
| H15 | "Roberto is jurist" | **BEWEZEN** | `nl.ts` achterReza.body[0]: "Roberto is jurist." |
| H16 | "Een kennismaking kost niets en verplicht u tot niets" | **BEWEZEN** | `nl.ts` cta.lead. |
| H17 | "Tarieven bespreken we in het gesprek" | **BEWEZEN** | `nl.ts` begeleiding.microcopy. |
| H18 | "Wetenschappelijk onderbouwde begeleiding" | **BEWEZEN** | `nl.ts` footer.tagline + meerdere secties. |
| H19 | "Geen groepslessen" | **BEWEZEN** | `nl.ts` vorm.lead: "REZA biedt geen groepslessen". |
| H20 | "Zes stappen werkwijze" | **BEWEZEN** | `nl.ts` werkwijze.steps: Intake, Analyse, Plan, Begeleiding, Meten, Bijsturen. |

### 1.3 Samenvatting

| Categorie | Legal | Health |
|-----------|-------|--------|
| BEWEZEN | 8 | 8 |
| WEGLATEN | 12 | 12 |
| BESLUIT NODIG | 0 | 0 |
| VEILIG HERFORMULEREN | 0 | 0 |

**Conclusie:** De Gemini-rapporten bevatten veel verzonnen claims (telefoon, prijzen, openingstijden, reviews, 24/7, Amersfoort, bloedwaarden) die **niet** in de codebase bestaan. Dit is consistent met de content-regels van REZA: "niets verzinnen". De live-site is daarom **honest** — maar mist ook de voorgestelde SEO-optimalisaties (structured data, contactgegevens).

---

## 2. JSON-LD Structured Data — Technische Correctheid

### 2.1 REZA Health & Performance (`reza-website`)

| Type | Locatie | Correctheid | Opmerkingen |
|------|---------|-------------|-------------|
| `Organization` | `src/app/[locale]/layout.tsx` | ✅ Technisch correct | Minimaal: alleen `name` + `url`. Mist `telephone`, `address`, `sameAs` — maar dit is bewust (geen verzonnen gegevens). |
| `ScholarlyArticle` | `src/lib/seo.ts` buildScholarlyArticleJsonLd | ✅ Technisch correct | Geldige `@context`, `headline`, `description`, `url`, `inLanguage`, `datePublished`, `publisher`, `citation`. |
| `BreadcrumbList` | `src/lib/seo.ts` buildBreadcrumbJsonLd | ✅ Technisch correct | Correcte `itemListElement` met `position`, `name`, `item`. |

**Dubbel/misleidend:** Nee. Elke pagina heeft maximaal één `Organization` (sitebreed in layout) + eventueel `ScholarlyArticle` of `BreadcrumbList` per route.

### 2.2 REZA Legal (`reza-legal`)

| Type | Locatie | Correctheid | Opmerkingen |
|------|---------|-------------|-------------|
| `Article` | `src/app/blog/[slug]/page.tsx` buildArticleJsonLd | ✅ Technisch correct | Geldige `headline`, `author` (Person met `jobTitle`), `publisher` (Organization), `datePublished`, `dateModified`. |
| `BreadcrumbList` | `src/app/blog/[slug]/page.tsx` buildArticleJsonLd | ✅ Technisch correct | Correcte positions. |
| Expertise JSON-LD | `src/components/patterns/ExpertiseDetail.tsx` | ✅ Technisch correct | `ExpertiseDetail` heeft eigen JSON-LD voor expertise-pagina's. |

**Dubbel/misleidend:** Nee. Blog-pagina's hebben `Article` + `BreadcrumbList`. Expertise-pagina's hebben hun eigen JSON-LD. Geen overlap.

### 2.3 Ontbrekende JSON-LD (gemiste kansen)

- **LegalService** — Gemini stelde dit voor maar het is niet geïmplementeerd. Zou `telephone`, `address`, `openingHoursSpecification` bevatten — maar die gegevens zijn niet geleverd.
- **HealthClub** — Idem, niet geïmplementeerd.
- **LocalBusiness** — Niet aanwezig; vereist vestigingsplaats die ontbreekt.
- **FAQPage** — Niet aanwezig; er is geen FAQ-sectie.
- **WebSite** met `SearchAction` — Niet aanwezig; er is geen on-site zoekfunctie.

**Aanbeveling:** Implementatie van `LegalService` / `HealthClub` / `LocalBusiness` is alleen zinvol zodra Roberto de ontbrekende gegevens (adres, telefoon, openingstijden) aanlevert. Voor nu is het correct dat deze JSON-LD ontbreekt.

---

## 3. Live & Code-verificatie — SEO/Analytics/Consent

### 3.1 Canonicals, Hreflang, Sitemap, Robots

| Controle | Health | Legal | Status |
|----------|--------|-------|--------|
| Canonical per pagina | ✅ `buildAlternates(locale, path)` in elke `generateMetadata` | ✅ `alternates: { canonical: "/pad" }` in elke page | ✅ Correct |
| Hreflang (NL/EN) | ✅ `alternates.languages` via `buildAlternates` | ❌ Niet van toepassing (één taal: NL) | ✅ Correct |
| Sitemap | ✅ `src/app/sitemap.ts` — 356 URLs met alternates, inclusief alle 4 blogartikelen | ✅ `src/app/sitemap.ts` — statische + dynamische routes | ✅ Correct |
| Robots.txt | ✅ Disallow `/api/`, verwijst naar sitemap | ✅ Disallow `/auth/` + `/portaal/*`, verwijst naar sitemap | ✅ Correct |
| noindex | Niet van toepassing (site is indexeerbaar) | `src/app/layout.tsx`: `robots: { index: false, follow: false }` — **Legal App is NIET indexeerbaar** | ✅ Correct (bewust) |

**Sitemap-verificatie (live):**
- `https://rezahealthandperformance.nl/sitemap.xml` retourneert HTTP 200, `x-vercel-cache: HIT`, `age: 63s`.
- Bevat alle 4 gepubliceerde artikelen (NL + EN = 8 URLs):
  - `/nl/blog/trainen-tot-falen-of-niet`
  - `/nl/blog/eiwitinname-hoeveelheid-timing`
  - `/nl/blog/slaaptekort-en-prestatie`
  - `/nl/blog/gewoontes-vormen-voor-consistentie`
  - + Engelse varianten
- `lastmod` is statisch (`2026-08-21`), geen build-datum — correct volgens ontwerp.
- `changeFrequency` en `priority` zijn expliciet gezet (homepage 1.0, conversiepagina's 0.8-0.9, studies 0.5).

**Conclusie:** De bevinding dat `sitemap.xml` de blogartikelen niet zou tonen, is **onjuist**. De live deployment serveert de correcte sitemap. Geen codebug, geen cache-probleem.

### 3.2 Open Graph & Social Cards

| Controle | Health | Legal | Status |
|----------|--------|-------|--------|
| OG type | ✅ `website` (layout) / `article` (blog) | ✅ `website` (layout) / `article` (blog) | ✅ Correct |
| OG title | ✅ Via `buildSocialCard` | ✅ Via `generateMetadata` | ✅ Correct |
| OG description | ✅ Via `buildSocialCard` | ✅ Via `generateMetadata` | ✅ Correct |
| OG image | ✅ `https://rezahealthandperformance.nl/og/reza-og-{locale}.png` (1200x630) | ✅ Via blog `ogImage` | ✅ Correct |
| OG url | ✅ Via `buildSocialCard` | ✅ Via `generateMetadata` | ✅ Correct |
| Twitter card | ✅ `summary_large_image` | ✅ `summary_large_image` | ✅ Correct |
| Twitter image | ✅ Via `buildSocialCard` | ✅ Via `generateMetadata` | ✅ Correct |

### 3.3 Consent-gestuurde Analytics

| Controle | Health | Legal | Status |
|----------|--------|-------|--------|
| Analytics provider | Vercel Analytics (`@vercel/analytics`) | Vercel Analytics (`@vercel/analytics`) | ✅ Aanwezig |
| Consent-gestuurd | ❌ Niet consent-gestuurd — Vercel Analytics draait altijd | ❌ Niet consent-gestuurd | ⚠️ Aandacht |
| Cookies | Vercel Analytics gebruikt geen cookies (privacy-friendly) | Vercel Analytics gebruikt geen cookies | ✅ Privacy-friendly |
| PII in analytics | Geen PII verzameld | Geen PII verzameld | ✅ Correct |
| Health/legal intake in analytics | Nee — formuliergegevens worden niet naar analytics gestuurd | Nee — geen formuliergegevens in analytics | ✅ Correct |

**Aandachtspunt:** Vercel Analytics is privacy-friendly (geen cookies, geen PII) maar niet consent-gestuurd. Voor een juridische/gezondheidswebsite is een expliciete consent-banner wenselijk — zelfs als de tracker geen cookies gebruikt. De AVG vereist een wettelijke grondslag voor verwerking; "legitimate interest" kan volstaan voor anonieme pageview-tracking, maar een banner is best practice.

### 3.4 UTM-links zonder canonical-vervuiling

| Controle | Health | Legal | Status |
|----------|--------|-------|--------|
| Canonical hard-gecodeerd | ✅ `buildAlternates` genereert canonical uit `BASE_URL + locale + path` | ✅ `alternates: { canonical: "/pad" }` | ✅ Correct |
| UTM-params beïnvloeden canonical | ❌ Nee — canonical is statisch, los van query-params | ❌ Nee — canonical is statisch | ✅ Correct |
| `?utm_source=...` in sitemap | Nee — sitemap bevat alleen canonical URLs | Nee — sitemap bevat alleen canonical URLs | ✅ Correct |

### 3.5 Formulieren & CTA-events

| Controle | Health | Legal | Status |
|----------|--------|-------|--------|
| Contactformulier | ✅ Server action, validatie, honeypot, rate-limiting, consent | ❌ Geen formulier — alleen `mailto:info@rezalegal.nl` | ✅ Correct |
| Formulier validatie | ✅ Server-side (`contact-validation.ts`) | N.v.t. | ✅ Correct |
| Header-injectie-sanitatie | ✅ `sanitizeHeaderValue` in `mailer.ts` | N.v.t. | ✅ Correct |
| Rate-limiting | ✅ In-memory per-IP | N.v.t. | ✅ Correct |
| Consent checkbox | ✅ Verplichte checkbox met `required` | N.v.t. | ✅ Correct |
| CTA-event tracking | ❌ Geen CTA-events geïmplementeerd | ❌ Geen CTA-events geïmplementeerd | ⚠️ Ontbrekend |

---

## 4. Minimale Eventtaxonomie

Voor meetbare conversie zonder persoonsgegevens:

| Event | Trigger | Context | PII |
|-------|---------|---------|-----|
| `intake_start` | Bezoeker opent contactformulier / intake-pagina | Pagina-pad | Nee |
| `intake_submit` | Formulier succesvol verzonden | Pagina-pad, interesse-keuze (label, niet waarde) | Nee |
| `whatsapp_click` | Koppeling naar WhatsApp aangeklikt | Pagina-pad, locatie (header/footer/hero) | Nee |
| `phone_click` | `tel:`-koppeling aangeklikt | Pagina-pad, locatie | Nee |
| `booking_click` | CTA naar kennismaking/intake aangeklikt | Pagina-pad, locatie, CTA-label | Nee |

**Implementatie-regels:**
- Geen `email`, `phone`, `name`, `message` of andere PII in event-labels
- Geen gezondheids- of juridische intake-inhoud in analytics
- Events alleen na consent (zie §3.3)
- Vercel Analytics ondersteunt custom events via `window.va` of `@vercel/analytics/events`

---

## 5. GO/NO-GO Matrix voor Codex Integratie

| # | Criterium | Status | Actie |
|---|-----------|--------|-------|
| 1 | Canonicals correct (geen UTM-vervuiling) | ✅ GO | Geen actie |
| 2 | Hreflang correct (Health: NL/EN) | ✅ GO | Geen actie |
| 3 | Sitemap correct (alle routes, geen 404s, blogartikelen aanwezig) | ✅ GO | Geen actie — live verificatie bevestigt 356 URLs incl. 4 blogartikelen |
| 4 | Robots.txt correct (disallow auth/api) | ✅ GO | Geen actie |
| 5 | Open Graph correct (title, desc, image, url) | ✅ GO | Geen actie |
| 6 | Twitter cards correct | ✅ GO | Geen actie |
| 7 | JSON-LD technisch correct (niet dubbel, niet misleidend) | ✅ GO | Geen actie |
| 8 | Geen verzonnen claims (telefoon, prijzen, reviews) | ✅ GO | Geen actie — site is honest |
| 9 | Contactformulier: validatie + honeypot + rate-limit + consent | ✅ GO | Geen actie |
| 10 | Geen PII in analytics | ✅ GO | Geen actie |
| 11 | Geen gezondheids-/juridische intake-inhoud in analytics | ✅ GO | Geen actie |
| 12 | Analytics consent-banner | ⚠️ NO-GO | Voeg consent-banner toe vóór productie |
| 13 | CTA-event tracking | ⚠️ NO-GO | Implementeer event-taxonomie (§4) |
| 14 | LegalService / HealthClub JSON-LD | ⚠️ NO-GO | Implementeer na aanlevering adres/telefoon/openingstijden |
| 15 | Telefoonnummer / adres / openingstijden | ⚠️ NO-GO | Aanleveren door Roberto vereist |
| 16 | WhatsApp CTA | ⚠️ NO-GO | Implementeren na aanlevering telefoonnummer |
| 17 | "24/7" claims | ✅ GO | Correct afwezig — geen misleidende claims |
| 18 | "5 sterren" review claims | ✅ GO | Correct afwezig — geen nep-reviews |
| 19 | "Amersfoort" vestigingsplaats | ✅ GO | Correct afwezig — geen verzonnen locatie |
| 20 | "bloedwaarden" medische claims | ✅ GO | Correct afwezig — geen medische claims |
| 21 | "€ 495" / "€€€" prijsclaims | ✅ GO | Correct afwezig — geen verzonnen prijzen |
| 22 | "Gratis" / "vast tarief" claims | ✅ GO | "In Principe Gratis" is aangetroffen maar is een Quickscan-label, geen prijsclaim |
| 23 | "Private studio" claims | ✅ GO | Correct afwezig — "1-op-1 of 1-op-2" is de honeste formulering |
| 24 | Intake-privacy (geen PII in analytics) | ✅ GO | Geen PII in analytics |
| 25 | Formulier succesmelding zonder verzending | ✅ GO | `MailerNotConfiguredError` wordt correct afgehandeld; gebruiker krijgt foutmelding |

**Samenvatting:** 18 GO, 7 NO-GO. De NO-GO's zijn allemaal verbeterpunten (consent, events, structured data, contactgegevens) — geen blokkerende issues. De site is **honest** en **niet misleidend**.

---

## 6. Herclassificatie van NO-GO-punten

De volgende NO-GO's (14-16) betreffen **optionele, onbewezen gegevens** die bewust afwezig zijn. Dit zijn geen blockers:

| # | Criterium | Herclassificatie | Toelichting |
|---|-----------|------------------|-------------|
| 14 | LegalService / HealthClub JSON-LD | **OPTIONEEL** | Ontbrekend omdat adres/telefoon/openingstijden niet zijn aangeleverd. Geen blocker — implementeer na aanlevering. |
| 15 | Telefoonnummer / adres / openingstijden | **OPTIONEEL** | Bewust afwezig — geen verzonnen gegevens. Geen blocker. |
| 16 | WhatsApp CTA | **OPTIONEEL** | Ontbrekend omdat telefoonnummer niet is aangeleverd. Geen blocker. |

**Echte blockers (2):**
1. **Consent-banner** (#12) — vereist voor AVG-compliance, zelfs met privacy-friendly analytics.
2. **CTA-event tracking** (#13) — vereist voor meetbare conversie, geen PII.

Beide zijn geen coderegel, maar configuratie.

---

## 7. Aanbevelingen

### 7.1 Prioriteit 1 — Vóór productie
1. **Consent-banner** toevoegen voor analytics (zelfs Vercel Analytics is privacy-friendly, AVG-compliance vereist wettelijke grondslag).
2. **Event-taxonomie** implementeren (§4) — custom events via `@vercel/analytics/events`.

### 7.2 Prioriteit 2 — Na productie
3. **Telefoonnummer / adres / openingstijden** aanleveren → implementeren in contactpagina, footer, JSON-LD.
4. **LegalService / HealthClub JSON-LD** implementeren zodra contactgegevens beschikbaar.
5. **WhatsApp CTA** toevoegen (vereist telefoonnummer).
6. **FAQPage JSON-LD** bij FAQ-sectie.
7. **SearchAction JSON-LD** bij on-site zoekfunctie.

### 7.3 Prioriteit 3 — Optimalisatie
8. **Review-widget** (Google Reviews) — alleen als echte reviews bestaan.
9. **Prijsinformatie** — alleen als Roberto productized services wil aanbieden.
10. **Vestigingsplaats** (Amersfoort/Baarn) — alleen als bezoekadres bestaat.

---

## 8. Branch & Commit Informatie

- **Repository:** `reza-website`
- **Branch:** `docs/qa-seo-tracking-verification`
- **Commit:** `310f8ca`
- **Push-status:** ✅ Gepusht naar `origin/docs/qa-seo-tracking-verification`
- **Base:** `origin/main` (commit `97ddb43`)
- **Ongepushed lokaal:** `scripts/knowledge-hub/` (ongerelateerd, ongemoeid gelaten)
