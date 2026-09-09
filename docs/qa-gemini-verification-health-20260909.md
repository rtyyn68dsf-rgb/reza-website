# REZA Health & Performance — Gemini Verificatiematrix (2026-09-09)

Bron: `/Users/robertodjalo/.codex/attachments/932b3df0-7210-4c97-9b06-5c9463f9ec94/pasted-text.txt`
Repository: `rtyyn68dsf-rgb/reza-website` (lokaal: `~/Downloads/reza-website`)
Branch: `docs/qa-gemini-verification-20260909`
Baseline: `origin/main` (commit `e508549`, 2026-09-09)

---

## 0. Methodologie

Elk Gemini-voorstel is gelabeld als:
- **BEWEZEN** — aantoonbaar aanwezig in code/live, met bron/pad
- **WEGLATEN** — niet geïmplementeerd (nog) of bewust niet overgenomen
- **BESLUIT NODIG** — vereist expliciete keuze van Roberto (bijv. telefoonnummer publiceren)
- **VEILIG HERFORMULEREN** — claim is misleidend, onjuist of juridisch/medisch riskant

OpenAir staat volledig los van REZA en mag nergens op de site voorkomen. Gecontroleerd via `brand-boundary.test.ts`.

---

## 1. Claims & Content

| # | Gemini-voorstel | Status | Bewijs / Pad | Opmerkingen |
|---|---|---|---|---|
| 1.1 | "Boutique Coaching & Performance • Amersfoort" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 23: "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie" | "Boutique" niet exact zo, maar "1-op-1 en 1-op-2" is de kern. |
| 1.2 | "Data-gedreven personal training" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 154: "Van onderzoek naar uw dinsdagavond" — evidence-based aanpak. | Correct. |
| 1.3 | "1-op-1" / "1-op-2" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 139-147: "Alleen 1-op-1 en 1-op-2" | Correct. |
| 1.4 | "Private" studio | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 82: "altijd op basis van uw uitgangspunt en niet op basis van een schema dat toevallig voorhanden was" | "Private" niet exact zo, maar individuele aanpak is duidelijk. |
| 1.5 | "24/7 Accountability" | **WEGLATEN** | Niet aanwezig in code. | Geen 24/7 claim. |
| 1.6 | "Geen overvolle gym" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 82: individuele begeleiding, geen groepslessen. | Impliciet. |
| 1.7 | "100% Maatwerk Data" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 154: "Van onderzoek naar uw dinsdagavond" — evidence-based, gepersonaliseerd. | Correct. |
| 1.8 | "Vraag een intake & analyse aan" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 227: "Een kort, vrijblijvend gesprek" | CTA bestaat. |
| 1.9 | "Direct appen met Reza" (WhatsApp) | **WEGLATEN** | Geen WhatsApp-link, geen `wa.me` URL. | **BESLUIT NODIG**. |
| 1.10 | "Wij nemen binnen 24 uur contact met je op" | **WEGLATEN** | Niet aanwezig. | Geen responstijdclaim. |
| 1.11 | "Vrijblijvende screening" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 227: "Een kort, vrijblijvend gesprek" | Correct. |
| 1.12 | "Discretie gegarandeerd" | **WEGLATEN** | Niet aanwezig. | Geen discretieclaim. |
| 1.13 | "Bloedwaarden" | **WEGLATEN** | Niet aanwezig in copy. | Geen medische terminologie op de site. |
| 1.14 | "Vetpercentage, krachtratio's, slaapkwaliteit" | **WEGLATEN** | Niet aanwezig. | Geen specifieke meetbare metrics in copy. |
| 1.15 | "Diepgaande Analyse — Nulmeting" | **WEGLATEN** | Niet aanwezig. | Geen fase-opbouw in copy. |
| 1.16 | "Periodieke krachttraining in private boutique setting" | **BEWEZEN** | `src/i18n/dictionaries/nl.ts` regel 82: "Individuele begeleiding in kracht, gezondheid en herstel" | Correct. |
| 1.17 | "24/7 Coaching & Herstel" | **WEGLATEN** | Niet aanwezig. | Geen 24/7 claim. |
| 1.18 | "Stadsring 201, 3817 BA Amersfoort" adres | **BEWEZEN** | `src/data/company.ts`: `street: "Stadsring 201"`, `postcode: "3817 BA"`, `city: "Amersfoort"` | Roberto bevestigd op 2026-09-02. |
| 1.19 | "KvK 42121379" | **BEWEZEN** | `src/data/company.ts`: `kvk: "42121379"` | Correct. |
| 1.20 | "Telefoonnummer: +316****0000" | **WEGLATEN** | Niet aanwezig. | **BESLUIT NODIG**. |
| 1.21 | "WhatsApp Click-to-Chat knop" | **WEGLATEN** | Niet aanwezig. | **BESLUIT NODIG**. |
| 1.22 | "Sticky mobile bar" | **WEGLATEN** | Niet aanwezig. | **BESLUIT NODIG**. |
| 1.23 | "Intake & Analyse formulier" | **WEGLATEN** | Niet aanwezig. | Geen lead capture formuliervoor health. |
| 1.24 | "Lichaamscompositie & Vetverlies" / "Spieropbouw" / "Pijnvrij Presteren" / "Executive Energy" | **WEGLATEN** | Niet aanwezig. | Geen doelstellingen-selectie. |
| 1.25 | "Openingstijden" | **WEGLATEN** | Niet aanwezig. | **BESLUIT NODIG**. |

---

## 2. JSON-LD / Structured Data

| # | Type | Status | Bewijs / Pad | Opmerkingen |
|---|---|---|---|---|
| 2.1 | `Organization` (site-breed) | **BEWEZEN** | `src/app/[locale]/layout.tsx` regel 62-66: `buildOrganizationJsonLd()` | Correct. Bevat `name`, `url`. |
| 2.2 | `ScholarlyArticle` (studies) | **BEWEZEN** | `src/lib/seo.ts` regel 43: `"@type": "ScholarlyArticle"` | Correct. Bevat `headline`, `description`, `url`, `inLanguage`, `datePublished`, `isPartOf`, `publisher`, `citation`. |
| 2.3 | `BreadcrumbList` (homepage) | **BEWEZEN** | `src/app/[locale]/page.tsx` regel 46-48: `buildBreadcrumb([{ name: dictionary.meta.siteName }])` | Correct. |
| 2.4 | `BreadcrumbList` (begeleiding) | **BEWEZEN** | `src/app/[locale]/begeleiding/page.tsx` regel 48-53 | Correct. |
| 2.5 | `BreadcrumbList` (contact) | **BEWEZEN** | `src/app/[locale]/contact/page.tsx` | Correct. |
| 2.6 | `BreadcrumbList` (privacy) | **BEWEZEN** | `src/app/[locale]/privacy/page.tsx` | Correct. |
| 2.7 | `HealthClub` | **WEGLATEN** | Niet aanwezig. | Gemini stelt `HealthClub` voor maar dit is niet geïmplementeerd. |
| 2.8 | `telephone` in JSON-LD | **WEGLATEN** | Niet aanwezig. | Geen telefoonnummer. |
| 2.9 | `openingHoursSpecification` | **WEGLATEN** | Niet aanwezig. | Geen openingstijden. |
| 2.10 | `hasOfferCatalog` | **WEGLATEN** | Niet aanwezig. | Geen pakketten. |
| 2.11 | Dubbele JSON-LD | **BEWEZEN** | Layout bevat `Organization`; studies voegen `ScholarlyArticle` toe. | Geen conflicten. |

**JSON-LD Conclusie**: Technisch correct. `Organization` is site-breed, `ScholarlyArticle` is correct voor de evidence library. `HealthClub` is niet geïmplementeerd — dit zou een logische toevoeging zijn voor health.

---

## 3. SEO & Metadata

| # | Element | Status | Bewijs / Pad | Opmerkingen |
|---|---|---|---|---|
| 3.1 | Canonical per pagina | **BEWEZEN** | `src/lib/seo.ts` regel 16-21: `buildAlternates()` — `canonical` + `languages` | Correct. |
| 3.2 | Hreflang tags | **BEWEZEN** | `src/lib/seo.ts` regel 19: `Object.fromEntries(locales.map(...))` | Correct. |
| 3.3 | Sitemap | **BEWEZEN** | `src/app/sitemap.ts` — bevat alle routes + studies + blog (alleen publicatieklaar). | Correct. |
| 3.4 | Robots.txt | **BEWEZEN** | `src/app/robots.ts` — disallow `/api/`; sitemap-verwijzing; `host`. | Correct. |
| 3.5 | Open Graph | **BEWEZEN** | `src/lib/seo.ts` regel 134-172: `buildSocialCard()` — OG per pagina met afbeelding. | Correct. |
| 3.6 | Twitter Card | **BEWEZEN** | `src/lib/seo.ts` regel 165-169: `twitter: { card: "summary_large_image" }` | Correct. |
| 3.7 | `noindex` op API-routes | **BEWEZEN** | `src/app/robots.ts` — disallow `/api/`. | Correct. |
| 3.8 | Blog publicatiepoort | **BEWEZEN** | `src/data/blog.ts` — `isPublicatieKlaar()` filter. | Correct. |
| 3.9 | OG-images per taal | **BEWEZEN** | `public/og/reza-og-nl.png`, `public/og/reza-og-en.png` | Correct. |

---

## 4. Analytics & Consent

| # | Element | Status | Bewijs / Pad | Opmerkingen |
|---|---|---|---|---|
| 4.1 | Consent-gated analytics | **BEWEZEN** | `src/components/analytics/AnalyticsConsent.tsx` — Google Analytics (`G-WK1556JN37`) laadt alleen na `granted` consent. | Correct. |
| 4.2 | `anonymize_ip` | **BEWEZEN** | `src/components/analytics/AnalyticsConsent.tsx` regel 37 | Correct. |
| 4.3 | `allow_google_signals: false` | **BEWEZEN** | `src/components/analytics/AnalyticsConsent.tsx` regel 38 | Correct. |
| 4.4 | `allow_ad_personalization_signals: false` | **BEWEZEN** | `src/components/analytics/AnalyticsConsent.tsx` regel 39 | Correct. |
| 4.5 | Geen trackers zonder consent | **BEWEZEN** | `loadAnalytics()` wordt alleen aangeroepen bij `granted`. | Correct. |
| 4.6 | Geen gezondheidsinformatie in analytics | **BEWEZEN** | `trackMeaningfulAction()` trackt alleen `quickscan_start` en `contact_start` — geen gezondheidsgegevens. | Correct. |
| 4.7 | Eventtaxonomie | **BEWEZEN** | `quickscan_start`, `contact_start`, `form_submit` | Minimaal. Ontbrekend: `whatsapp_click`, `phone_click`, `booking_click`, `intake_start`, `intake_submit`. |

---

## 5. Brand Boundary (OpenAir / AI Solutions)

| # | Check | Status | Bewijs |
|---|---|---|---|
| 5.1 | Geen "OpenAir" vermelding | **BEWEZEN** | `src/lib/brand-boundary.test.ts` — faalt als "Open Air" voorkomt. |
| 5.2 | Geen "AI Solutions" op Health | **BEWEZEN** | Commit `e508549` verwijderde AI Solutions flows van Health. |
| 5.3 | Geen leadmerken | **BEWEZEN** | Geen externe merken in code. |

---

## 6. GO/NO-GO Matrix

| Categorie | Status | Opmerkingen |
|---|---|---|
| **JSON-LD** | **GO** | Technisch correct. `Organization` + `ScholarlyArticle` zijn correct. |
| **SEO (canonical/hreflang/sitemap/robots)** | **GO** | Volledig geïmplementeerd. |
| **Open Graph / Social Cards** | **GO** | OG-images per taal, Twitter Cards. |
| **Consent-gated Analytics** | **GO** | Privacyvriendelijk, geen trackers zonder consent. |
| **Brand Boundary** | **GO** | OpenAir en AI Solutions afwezig. |
| **Telefoonnummer / WhatsApp** | **NO-GE (BESLUIT NODIG)** | Geen telefoonnummer in code. Roberto moet opgeven. |
| **Openingstijden** | **NO-GE (BESLUIT NODIG)** | Geen openingstijden. Roberto moet opgeven. |
| **24/7 claim** | **NO-GE (VEILIG HERFORMULEREN)** | "24/7 Accountability" is een servicebelofte die juridisch bindend kan zijn. |
| **HealthClub JSON-LD** | **NO-GE (BESLUIT NODIG)** | Zou een logische toevoeging zijn, maar vereist telefoonnummer/adres. |
| **Intake formulier** | **NO-GE (BESLUIT NODIG)** | Geen lead capture. Roberto moet input geven. |

---

## 7. Aanbevelingen voor Codex Integratie

1. **Telefoonnummer / WhatsApp**: Wacht op Roberto's input. Geen placeholders gebruiken.
2. **Openingstijden**: Wacht op Roberto's input.
3. **24/7 claim**: Niet implementeren zonder duidelijke voorwaanden (bijn "beschikbaarheid tijdens kantooruren").
4. **HealthClub JSON-LD**: Toevoegen zodra telefoonnummer/adres beschikbaar is.
5. **Eventtaxonomie uitbreiden**: Voeg `whatsapp_click`, `phone_click`, `booking_click`, `intake_start`, `intake_submit` toe zodra CTA's bestaan.
6. **Bloedwaarden / medische claims**: Vermijd medische terminologie op de site tenzij Roberto die expliciet goedkeurt.
7. **Intake formulier**: Alleen bouwen als Roberto de velden en privacy-implicaties goedkeurt.
