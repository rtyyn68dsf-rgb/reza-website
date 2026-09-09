# Technisch Plan — SEO Structured Data voor REZA Evidence Library

**Taak:** TASK-HEALTH-004 — SEO Structured Data REZA Health
**Status:** Concept / geen implementatie
**Scope:** `reza-website` (Next.js 16.3.0, App Router, Tailwind CSS 4)
**Live site:** https://rezahealthandperformance.nl

---

## 1. Inventarisatie — bestaande SEO-stand

### 1.1 Bestaande SEO helpers

| Bestand | Rol | Status |
|---|---|---|
| `src/lib/seo.ts` | Centrale helper `buildAlternates(locale, path)` — genereert `canonical` + `languages` (hreflang) per pagina. Wordt door alle pagina's via `generateMetadata` aangeroepen. | ✅ Aanwezig, goed gestructureerd |
| `src/app/sitemap.ts` | Dynamic sitemap generator. 334 URLs: 7 core routes × 2 talen + 160 studies × 2 talen. Inclusief `<xhtml:link>` hreflang-annotaties. | ✅ Aanwezig, volledig |
| `src/app/robots.ts` | Dynamic robots.txt generator. `Allow: /`, verwijst naar sitemap.xml. | ✅ Aanwezig, maagder |
| `src/app/[locale]/layout.tsx` | Root metadata via `generateMetadata`: `metadataBase`, titel-template, `openGraph` (type `website`). | ✅ Aanwezig |
| `src/components/layout/Footer.tsx` | Statische footer met logo + copyright. | ✅ Aanwezig |

### 1.2 Wat mist

| Element | Status |
|---|---|
| **JSON-LD structured data** (Organization, ScholarlyArticle, BreadcrumbList) | ❌ **Volledig afwezig** — geen `application/ld+json` script tags in de volledige codebase |
| **Organization schema** | ❌ Momenteel geen site-brede Organization markup |
| **ScholarlyArticle schema** | ❌ Geen per-studie schema markup op detailpagina's |
| **BreadcrumbList schema** | ❌ Geen broodkruimennavigatie structuur in HTML of JSON-LD |
| **Open Graph per pagina** | ⚠ Alleen globale `type: "website"` in layout; geen pagina-specifieke OG tags (image, url) |

### 1.3 Canonical + hreflang + sitemap — beoordeling

**Canonical:** ✅ Correct gegenereerd door `buildAlternates()`. Live site bevestigt:
```html
<link rel="canonical" href="https://rezahealthandperformance.nl/nl/onderzoeken/acsm-position-stand-krachttraining"/>
```

**Hreflang:** ✅ Alle pagina's hebben `alternates.languages` met NL/EN varianten. Sitemap bevat `<xhtml:link rel="alternate" hreflang="...">` annotaties.

**Sitemap:** ✅ 334 URLs, correct gegenereerd, inclusief `lastModified` timestamps. Structureel goed.

**Robots.txt:** ✅ Eenvoudig en correct (`Allow: /`, sitemap-verwijzing).

> ✅ **Conclusie:** canonical, sitemap, robots zijn operationeel en correct. Het ontbreken is **uitsluitend** aan JSON-LD structured data.

---

## 2. Data-analyse — beschikbare velden voor schema markup

### 2.1 Study interface (`src/data/studies.ts`)

Elke studie heeft de volgende velden die relevant zijn voor ScholarlyArticle markup:

| Studie-veld | Beschikbaarheid | Schema-equivalent |
|---|---|---|
| `slug` | Altijd | — (bepaalt URL) |
| `authors` | Altijd (string, comma-gescheiden) | `author` (via `Person`) |
| `year` | Altijd (number) | `datePublished` / `datePublished` (jaar → YYYY-01-01 of alleen jaartal) |
| `journal` | Altijd (string) | `isPartOf` / `publication` → `Periodical.title` |
| `doi` | Altijd (string) | `identifier` / `sameAs` (DOI-URL) |
| `pmid` | Optioneel (string) | `identifier` (PubMed ID) |
| `url` | Altijd (string) | `mainEntityOfPage` / `url` |
| `topic[locale]` | Altijd (LocalizedText) | `@type` headline via `headline` |
| `summary[locale]` | Altijd (LocalizedText) | `description` |
| `studyType[locale]` | Altijd (LocalizedText) | Helpt `articleSection` of research subtype |
| `pillar` | Altijd (enum) | Kan als ` keywords` / categorisering dienen |
| `rating` | Altijd (A/B/C/D) | `alternativeHeadline` of `creativeWorkStatus` (REZA-specifiek) |
| `practice[locale]` | Deels (ontbreekt bij studies 46-47 + alle 100) | `publishingPrinciples` |

### 2.2 Organization data

Organisatie-informatie is **niet** als constante gedefinieerd in de codebase. De volgende gegevens zijn bekend/gebruikt:
- **Naam:** "REZA Health & Performance" (uit `dictionary.meta.siteName`)
- **URL:** `https://rezahealthandperformance.nl` (uit `seo.ts` `BASE_URL`)
- **Logo:** `/brand/reza-logo-64.png`, `reza-logo-hero.png`, `reza-logo-nav.png` (in `public/brand/`)
- **Locale:** `nl-NL` en `en-US` (uit layout.tsx `openGraph.locale`)

**Ontbrekend (placeholder in content-pack):**
- Vestigingsplaats: `[[vestigingsplaats]]` (= Baarn, per content-pack/07 E1, maar als placeholder gemarkeerd)
- Adres, telefoon, e-mail: `[[adres]]` / `[[e-mailadres]]` (content-pack/07 E1)

Dit is relevant voor de **Organization schema** — deze mag pas volledig geïmplementeerd worden als de zeven placeholders vervuld zijn.

---

## 3. Voorstel — structured data implementatie

### 3.1 Organization schema (site-breed)

**Doel:** Eén site-brede Organization markup in de root layout, zichtbaar voor alle pagina's.

**Implementatie locatie:** `src/app/[locale]/layout.tsx` — toevoegen als `structuredData`/`otherHead` in de `generateMetadata` return.

**Voorgestelde structuur (JSON-LD):**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://rezahealthandperformance.nl/#organization",
  "name": "REZA Health & Performance",
  "url": "https://rezahealthandperformance.nl",
  "logo": "https://rezahealthandperformance.nl/brand/reza-logo-64.png",
  "sameAs": [],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Baarn",
    "addressCountry": "NL"
  },
  "contactPoint": [{
    "@type": "ContactPoint",
    "url": "https://rezahealthandperformance.nl/nl/contact",
    "contactType": "customer service"
  }]
}
```

**Placeholder-afhankelijkheid:**
- `addressLocality`, `sameAs` (social), volledig postcode/huisnummer, telefoon → blijven `[[...]]` placeholders tot aanlevering door gebruiker (content-pack/07, sectie E1).
- Voorstel: implementeren met beschikbare velden; ontbrekende velden als `undefined` laten weggeven (schema.org accepteert gedeeltelijke objecten).

**Bestand om aan te passen:**
- `src/lib/seo.ts` — nieuwe helper `buildOrganizationSchema()` (constante, taalonafhankelijk)
- `src/app/[locale]/layout.tsx` — schema injecteren via `generateMetadata` return

---

### 3.2 ScholarlyArticle schema (per studie-detailpagina)

**Doel:** Elke van de 160 studies (320 URL's) krijgt een `ScholarlyArticle` schema.

**Implementatie locatie:** `src/app/[locale]/onderzoeken/[slug]/page.tsx` — `generateMetadata` return.

**Voorgestelde structuur (JSON-LD):**
```json
{
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "headline": "<study.topic[locale]>",
  "description": "<study.summary[locale]>",
  "author": [
    { "@type": "Person", "name": "Currier BS" },
    { "@type": "Person", "name": "D'Souza AC" },
    ...
  ],
  "datePublished": "<study.year>-01-01",
  "isPartOf": {
    "@type": "Periodical",
    "name": "<study.journal>"
  },
  "identifier": [
    {
      "@type": "PropertyValue",
      "propertyID": "DOI",
      "value": "<study.doi>"
    },
    {
      "@type": "PropertyValue",
      "propertyID": "PMID",
      "value": "<study.pmid>"
    }
  ],
  "url": "https://rezahealthandperformance.nl/<locale>/onderzoeken/<slug>",
  "mainEntityOfPage": "https://rezahealthandperformance.nl/<locale>/onderzoeken/<slug>",
  "inLanguage": "<locale == 'nl' ? 'nl-NL' : 'en-US'>",
  "articleSection": "<pillarLabel>",
  "keywords": "<comma-gescheiden: topic, studyType, pillar, rating>"
}
```

**Key design decisions:**
1. **Author parsing:** `study.authors` is een comma-gescheiden string. Implementatie splitst op `, ` en maakt er `Person[]`-objecten van.
2. **datePublished:** Alleen jaartal beschikbaar (`study.year`). Voorstel: `<year>-01-01` (January 1st van dat jaar) — acceptabel voor zoekmachines wanneer geen precieze datum bekend is. Alternatief: alleen `<year>`.
3. **Rating (REZA-specific):** Wordt niet als schema.org property gemarkeerd (geen gestandaardiseerd veld). Optie: `creativeWorkStatus` of `alternativeHeadline` met de rating (bijv. "REZA evidence rating: A").
4. **PMID:** Optioneel veld (`pmid?`). Als aanwezig, extra `PropertyValue` in `identifier[]`.
5. **publisher:** `Organization` referentie naar de site-brede `@id`.

**Bestand om aan te passen:**
- `src/lib/seo.ts` — nieuwe helper `buildScholarlyArticleSchema(study, locale)` 
- `src/app/[locale]/onderzoeken/[slug]/page.tsx` — schema injecteren via `generateMetadata`

---

### 3.3 BreadcrumbList schema (per pagina)

**Doel:** Structurele broodkruimennavigatie in JSON-LD voor alle pagina's (of ten minste de onderzoeken sectie).

**Implementatie locatie:** Per-pagina `generateMetadata`, of centraal in layout.

**Voorgestelde structuur (JSON-LD):**
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://rezahealthandperformance.nl/<locale>"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Onderzoeken",
      "item": "https://rezahealthandperformance.nl/<locale>/onderzoeken"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "<study.topic[locale]>",
      "item": "https://rezahealthandperformance.nl/<locale>/onderzoeken/<slug>"
    }
  ]
}
```

**Bestand om aan te passen:**
- `src/lib/seo.ts` — nieuwe helper `buildBreadcrumbSchema(items)`
- `src/app/[locale]/onderzoeken/[slug]/page.tsx` — breadcrumb voor studie-detail
- `src/app/[locale]/onderzoeken/page.tsx` — breadcrumb voor library-index
- Eventueel `src/app/[locale]/layout.tsx` — centrale breadcrumb met fallback

---

## 4. Technische architectuur — implementatie-aanpak

### 4.1 Bestandsinventarisatie

Alle SEO helpers zijn geconcentreerd in één bestand:

```
src/lib/seo.ts          ← CENTRALE SEO HELPERS (uitbreiden)
├── buildAlternates()  ← bestaand: canonical + hreflang
├── buildOrganization() ← NIEUW: Organization schema
├── buildScholarlyArticle() ← NIEUW: ScholarlyArticle per study
└── buildBreadcrumb()  ← NIEUW: BreadcrumbList per pagina
```

Pagina's die metadata genereren via `generateMetadata`:

```
src/app/[locale]/layout.tsx           ← site-breed: Organization + root OG
src/app/[locale]/page.tsx             ← homepage: Breadcrumb
src/app/[locale]/over-reza/page.tsx   ← Breadcrumb
src/app/[locale]/begeleding/page.tsx  ← Breadcrumb
src/app/[locale]/werkwijze/page.tsx   ← Breadcrumb
src/app/[locale]/onderzoeken/page.tsx ← Breadcrumb (library index)
src/app/[locale]/onderzoeken/[slug]/page.tsx ← ScholarlyArticle + Breadcrumb
src/app/[locale]/strength-log/page.tsx ← Breadcrumb
src/app/[locale]/contact/page.tsx    ← Breadcrumb
```

Geen externe SEO-bibliotheek geïnstalleerd (`next-seo`, `next-seo` etc. ontbreken in `package.json`). Dit is een **standaard Next.js App Router pattern** — `generateMetadata` retourneert een object met een `other` of directe `script`-tag support. Voor JSON-LD injectie in Next 16 App Router wordt `other` gebruikt:

```typescript
// Voorbeeld patroon in generateMetadata:
return {
  title: ...,
  description: ...,
  alternates: buildAlternates(locale, path),
  other: {
    'application/ld+json': JSON.stringify(schemaObject),
  },
};
```

> **Let op:** Next.js App Router serialiseert `other` keys als `<meta>` tags of `<script>` tags. Een `application/ld+json` key-result value paar wordt gerenderd als `<script type="application/ld+json">{value}</script>`.

### 4.2 Implementatie volgorde (niet-uitgevoerd)

| Fase | Werkpakket | Bestanden | Afhankelijk |
|---|---|---|---|
| 1 | **SEO helper extensie** | `src/lib/seo.ts` | Content-pack E1 (adres/telefoon) |
| 2 | **Organization schema** | `src/lib/seo.ts`, `src/app/[locale]/layout.tsx` | Phase 1 |
| 3 | **ScholarlyArticle schema** | `src/lib/seo.ts`, `src/app/[locale]/onderzoeken/[slug]/page.tsx` | Phase 1, studies.ts |
| 4 | **BreadcrumbList schema** | `src/lib/seo.ts` + 9 pagina bestanden | Phase 1 |
| 5 | **Open Graph per pagina** (optioneel) | 7 pagina's + `layout.tsx` | — |
| 6 | **Validatie** | Lokale build + Rich Results Test | Alle fases |

### 4.3 Data-flow schets

```
studies.ts (Study[]) ──► [buildScholarlyArticle(study, locale)]
                                    │
                                    ▼
                     generateMetadata (study-detail page)
                                    │
                                    ▼
                         Next.js Head injection
                                    │
                                    ▼
                   <script type="application/ld+json">
```

---

## 5. Openstaande beslissingen (voor gebruiker)

1. **Vestigingsplaats / adres:** De `[[vestigingsplaats]]`, `[[adres]]`, `[[telefoon]]`, `[[e-mailadres]]` placeholders (content-pack/07 E1) moeten verstrekt worden voordat de Organization schema volledig kan zijn. Laatste bekende waarde is "Baarn" (meta-titel voorstel in content-pack/02 blz. 129), maar als placeholder gemarkeerd.
2. **datePublished precisie:** Alleen jaartal beschikbaar. Voorstel: `study.year`-01-01. Akkoord?
3. **Rating veld in schema:** Geen gestandaardiseerd schema.org veld. Optie A: weglaten. Optie B: `creativeWorkStatus` als string gebruiken ("REZA evidence rating: A — High confidence"). Voorstel: Optie B.
4. **Open Graph afbeeldingen:** Momenteel geen per-pagina OG afbeeldingen. Voorstel: een generieke hero-URL of study-gerelateerde afbeelding. Scope voor later.

---

## 6. Samenvatting

| Item | Status | Actie |
|---|---|---|
| Canonical | ✅ | Geen actie |
| Hreflang | ✅ | Geen actie |
| Sitemap | ✅ | Geen actie |
| Robots | ✅ | Geen actie |
| Organization schema | ❌ | **Implementeren** in `seo.ts` + `layout.tsx` |
| ScholarlyArticle schema | ❌ | **Implementeren** in `seo.ts` + study-detail pagina |
| BreadcrumbList schema | ❌ | **Implementeren** in `seo.ts` + 9 pagina's |
| Open Graph per pagina | ⚠ | Optioneel / later |

**Geen implementatie verricht.** Dit is een technisch plan op basis van codebase-inspectie (`/Users/robertodjalo/Downloads/reza-website/`) en live-site verificatie (sitemap, robots, canonical bevestigd).
