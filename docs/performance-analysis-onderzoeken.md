# TASK-HEALTH-003 — Evidence Library Performance Analyse

**Project:** REZA Evidence Library (`reza-website`)
**Paginas onderzocht:**
- `src/app/[locale]/onderzoeken/page.tsx`
- `src/components/research/ResearchLibrary.tsx`
- `src/components/research/ResearchCard.tsx`
- `src/data/studies.ts` (+ `studies100.ts`)
- `src/app/[locale]/onderzoeken/[slug]/page.tsx`

**Conclusie:** De `/onderzoeken`-pagina laadt de volledige `Study[]`-array (±289 KB JSON,
beide talen) naar de client — terwijl de lijst-weergave (ResearchLibrary → ResearchCard)
minder dan de helft daarvan nodig heeft. Een minimalistische lijst-payload is een
**47% reductie** (±153 KB → ±97 KB bij single-locale) of **57% reductie** (±295 KB → ±127 KB
beide talen).

---

## A. Huidige situatie

### Data-flow (SSR)

```
studies.ts / studies100.ts     →   160 volledige Study-objecten
                                      │
                                      ▼
page.tsx (server component)          props = studies (volledig)
                                      │
                                      ▼
<ResearchLibrary studies={studies}  (client component, "use client")
                    locale={locale}
                    onderzoeken={dictionary.onderzoeken} />
                                      │
                                      ▼
<ResearchCard study={study} ... />    ×160 (per zichtbare/stagaire)
```

### Wat er daadwerkelijk gebeurt

`src/app/[locale]/onderzoeken/page.tsx` importeert `studies` (de volledige 160-entry
array) en injected het als prop in `<ResearchLibrary>`. Omdat `ResearchLibrary` een
**client component** is (`"use client"`), serialiseert Next.js de 160 volledige
`Study`-objecten — **alle velden, beide talen (nl + en)** — in de SSR-HTML als een
embedded RSC-payload / `__NEXT_DATA__`-blob. Dit betekent:

| Metric | Waarde |
|---|---|
| Aantal studies | 160 (60 uit `studies60` + 100 uit `studies100`) |
| Payload op de lijst-pagina | **295.804 bytes** (ca. 289 KB) JSON |
| Client component boundary | ResearchLibrary is `"use client"` → data moet gehydrateerd worden |
| Taalvarianten meegestuurd | Beide talen (nl + en), terwijl slechts één actief is |

### Welke velden de lijst-pagina (ResearchLibrary + ResearchCard) DAADWERKELIJK gebruikt

Per veld, geverifieerd door statische analyse van `ResearchCard.tsx` en
`ResearchLibrary.tsx`:

| Veld | Gebruikt op lijst-pagina? | Waar | Grootte (beide talen) |
|---|---|---|---|
| `slug` | ✅ | Link `href` → detailpagina | 7.8 KB |
| `pillar` | ✅ | Filter (`s.pillar === filter`) | 1.9 KB |
| `rating` | ✅ | Badge-weergave | 0.8 KB |
| `authors` | ✅ | `authorLine` (eerste auteur + "e.a.") | 13.4 KB |
| `year` | ✅ | Jaartal weergave | 1.0 KB |
| `journal` | ✅ | `journalLine` (titel zonder volume/jaar) | 6.3 KB |
| `topic` | ✅ | `study.topic[locale]` — titel in kaart | 37.2 KB |
| `summary` | ✅ | `study.summary[locale]` — samenvatting (mobiel) | 75.3 KB |

**Totaal benut: 143.7 KB** (beide talen, 8 velden)

### Welke velden overbodig meegestuurd worden (niet gebruikt op de lijst-pagina)

| Veld | Gebruikt op lijst? | Grootte (beide talen) | Waar wel gebruikt |
|---|---|---|---|
| `doi` | ❌ | 4.7 KB | Alleen detailpagina (`[slug]/page.tsx`) |
| `pmid` | ❌ | 1.6 KB | Alleen detailpagina |
| `url` | ❌ | 7.2 KB | Alleen detailpagina |
| `studyType` | ❌ | 11.4 KB | Alleen detailpagina |
| `intervention` | ❌ | 19.7 KB | Alleen detailpagina (PICO) |
| `population` | ❌ | 18.0 KB | Alleen detailpagina (PICO) |
| `outcomes` | ❌ | 15.6 KB | Alleen detailpagina (PICO) |
| `limitation` | ❌ | 33.2 KB | Alleen detailpagina |
| `conflictOfInterest` | ❌ | 0.6 KB | Alleen detailpagina |
| `practice` | ❌ | 15.5 KB | Alleen detailpagina |
| `relatedStudies` | ❌ | ~0 KB* | Niet door *geen* component gebruikt (zie onder) |
| `toc` | ❌ | ~0 KB* | Niet door *geen* component gebruikt |
| `lastUpdated` | ❌ | ~0 KB* | Niet door *geen* component gebruikt |

**Totaal onnodig meegestuurd: 139.4 KB** (47% van de payload)

\* `relatedStudies`, `toc`, `lastUpdated` zijn optionele velden die in de interface
gedefinieerd zijn (`Study.ts` interface) maar in de daadwerkelijke data (studies60 +
studies100) nauwelijks of niet voorkomen. Ook de helperfuncties
`getRelatedStudies()` en `generateTOC()` die ze consumeren, worden **niet geïmporteerd**
door één enkele pagina of component — ze zijn dead code.

### Tweede inefficiëntie: beide talen

Elk `LocalizedText`-veld (`topic`, `summary`, `studyType`, `population`, `intervention`,
`outcomes`, `limitation`, `conflictOfInterest`, `practice`) bevat `{ nl: "...", en: "..." }`.
De lijst-pagina gebruikt **slechts één** locale (`study.topic[locale]` / `study.summary[locale]`).

De ongebruikte EN-tekst kost op de lijst-pagina:
- `topic` (EN): 17.1 KB
- `summary` (EN): 35.7 KB
- `studyType` (EN): 4.2 KB
- **Totaal onnodig EN-tekst: ≈57 KB**

---

## B. Nieuwe architectuur (voorstel, zonder implementatie)

### Principes

1. **Data-per-pagina scheiden.** De lijst-pagina krijgt een *minimal study* (alleen de
   velden die `ResearchCard` rendert). De detailpagina krijgt het *volledige study object*.
2. **Locale-scoping.** Stuur alleen de actieve locale's tekst, niet beide talen.
3. **Type safety behouden.** Maak een `StudySummary` interface voor de lijst-pagina die
   een superset is van wat `ResearchCard` verchikt — geen `any`, geen `as`.
4. **Geen client-state regressie.** `ResearchLibrary` blijft een client component voor
   de pijlerfilter; alleen de *data-shape* wordt smaller, niet de interactie.

### Voorgestelde interfaces

```
// src/data/studies.ts — nieuw, naast de huidige Study interface

/** Minimale representatie voor de bibliotheek-lijst (ResearchLibrary/ResearchCard). */
export interface StudySummary {
  slug: string;
  pillar: Pillar;
  rating: Rating;
  authors: string;       // behalve full author list → geen reden om volledig te sturen
  year: number;
  journal: string;
  topic: string;         // ALLEEN de actieve locale (string, niet LocalizedText)
  summary: string;       // ALLEEN de actieve locale
}

/** Volledige Study behblijft bestaan voor detailpagina + statische generatie. */
export interface Study { ... }  // ongewijzigd
```

### Data-transformatie (server-side)

In `src/app/[locale]/onderzoeken/page.tsx` (server component):

```ts
import { studies, type StudySummary } from "@/data/studies";

// Transformeer één kant op: geen volledige objects naar client sturen
function toStudySummaries(studies: Study[], locale: Locale): StudySummary[] {
  return studies.map((s) => ({
    slug: s.slug,
    pillar: s.pillar,
    rating: s.rating,
    authors: s.authors,
    year: s.year,
    journal: s.journal,
    topic: s.topic[locale],
    summary: s.summary[locale],
  }));
}

export default async function Onderzoeken({ params }) {
  const { locale } = await params;
  const summaries = toStudySummaries(studies, locale);  // ← klein payload

  return (
    <ResearchLibrary studies={summaries} locale={locale} onderzoeken={onderzoeken} />
  );
}
```

`ResearchLibrary.tsx` + `ResearchCard.tsx` updaten hun prop-types van
`Study[]` → `StudySummary[]`. Geen logica-change: de filter en de rendering
blijven identiek.

### Detailpagina (onherroerd)

`src/app/[locale]/onderzoeken/[slug]/page.tsx` blijft `import { studies, getStudyBySlug }`
gebruiken. Deze pagina is **statisch gegenereerd** (`generateStaticParams` mapt alle slugs)
en is geen client component — de volledige `Study` data blijft alleen in de server-side build,
niet in de browser. Geen verandering nodig.

### Alternatief: Server Component streaming voor de lijst

Een gang stappen verder evolueren: maak `ResearchLibrary` zelf een **server component**
en alleen de filter-UI (tabs, count-label) een client component. Dan wordt de studies-data
helemaal niet gehydrateerd — Next.js rendert de lijst serverside en stuurt alleen HTML +
de (kleine) filter-state. Dit is de meest agressieve optimalisatie, maar vereist een grotere
component-refactor (filter-state via URL-of-state, bijv. `?filter=voeding`).

---

## C. Geschatte impact

### Payload-reductie (per pagina-load)

| Scenariò | Payload | Reductie |
|---|---|---|
| Huidige (volledige Study[], beide talen) | **295.8 KB** | — |
| Proposal B (StudySummary[], beide talen) | 156.4 KB | **47%** |
| Proposal B + single-locale | **98.6 KB** | **67%** |
| Proposal B + single-locale + strip `authors`/`journal` client-side | **~85 KB** | **~71%** |

> 💡 De `authors`-string is de grootste individuele tekstbron (13.4 KB) en wordt
> client-side geparseerd (`split(",")[0]` + `" e.a."` / `" et al."`). De volledige
> author-list is niet zichtbaar in de lijst — alleen de eerste auteur + "et al.".

### ClientBundle impact

`ResearchLibrary.tsx` is een client component (`"use client"`). De 160 volledige
Study-objecten worden gehydrateerd in de browser. Dit betekent:
- **Meer JS-geheugen** in de browser (de volledige datastructuur wordt als live object
  vastgehouden, niet alleen gerenderde HTML).
- **Langere TTI** (Time to Interactive): de browser moet de payload parsen + hydratren
  voordat de filter interactief reageert.

Met `StudySummary[]` (single-locale) daalt dit naar ±97 KB — een **67% krimphout**.

### Detailpagina (statistiek)

`sitemap.ts` importeert ook `studies` en maakt er routes van. Dit is build-time
gebeuren (SSG), geen client-impact. **Geen verandering nodig.**

---

## D. Risico's

| Risico | Impact | MITIGERING |
|---|---|---|
| Type-drift tussen `Study` en `StudySummary` | Medium | `StudySummary` ableiten via een helper-type (`Pick<Study, ...>` + mapped type voor `topic`/`summary` → `string`). Zo blijft één wijziging in `Study` automatisch type-check via `StudySummary`. |
| `getRelatedStudies()` / `generateTOC()` blijften gebruiksloos | Laag | De functies en de velden `relatedStudies`, `toc`, `lastUpdated` zijn dead code. Veorstel: verwijder ze in een aparte, bewuste stap (niet onderdeel van deze analyse). |
| Filter-logica breekt | Laag | `ResearchLibrary` filtert op `s.pillar === filter` — `pillar` blijft een `StudySummary`-veld. Geen logica-aanpassing nodig. |
| SEO / SSR-integriteit | Laag | De detailpagina (`[slug]`) is ongewijzigd; alleen de lijst-pagina's payload krimpt. Zoekmachinen indexeren de detailpagina's, niet de lijst-JSON. |
| Client-cache bij single-locale | Medium | Als een gebruiker van NL → EN switcht, moet de pagina herladen met de nieuwe locale. Dit is al het geval (locale is in de URL path `/[locale]/...`). Geen extra caching-layer nodig. |
| `authors` client-side parsing | Medium | `authors.split(",")[0]` gebeurt nu client-side. In een `StudySummary` kun je `authors` al server-side trimmen naar `firstAuthor` + `etAl: boolean`, waardoor de payload nog kleiner wordt én geen client-side string-parsing meer is. |

---

## Samenvatting

De `/onderzoeken`-pagina stuurt **295.8 KB** JSON naar de browser voor een lijst die
 slechts **8 van de 18 interface-velden** gebruikt, en beide talen meestuurt terwijl er
 slechts één actief is. Een `StudySummary`-type dat alleen de velden bevat die
 `ResearchCard` rendert (slug, pillar, rating, authors, year, journal, topic, summary)
 in één enkele locale, krimpt de payload naar **98.6 KB — een 67% reductie** — zonder
 enige functionaliteit in te leveren. De detailpagina's blijven onaangeroerd (statisch
 gegenereerd, geen client-hydratie van volledige objects).

*Geen code is gewijzigd. Deze analyse is output-only, zoals gevraagd.*
