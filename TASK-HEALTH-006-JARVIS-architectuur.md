# TASK-HEALTH-006 — REZA JARVIS Integratie — Architectuurfase  
**Status**: Architectuurvoorbereiding (geen implementatie)  
**Scope**: REZA Health & Performance website + JARVIS AI-assistent  
**Laatst bijgewerkt**: 2026-08-20

---

## 1. Huidige Infrastructuur — Inventarisatie

### 1.1 Tech-Stack

| Component | Versie | Rol |
|---|---|---|
| Next.js | 16.3.0 (App Router) | Frontend + server-rendered routes |
| React | 19.2.8 | UI rendering |
| Tailwind CSS | v4 | Styling / design tokens |
| TypeScript | v5 | Type-safe data layer |
| ESLint | v9 | Linting |
| `server-only` | 0.0.1 | Server-side isolation |
| `nodemailer` | ^9.0.5 | Contactformulier e-mail (Zoho-pending) |
| Deploy-target | Vercel | (niet geëxporteerd, geen push) |
| Git-remote | `rtyyn68dsf-rgb/reza-website` (GitHub) | Source control |

### 1.2 Data-Architectuur

```
src/data/
├── studies.ts         — 60 studies (primary evidence library)
├── studies100.ts      — 100 aanvullende studies (combined = 160 total)
└── exports:
    • Study (interface, PICO-achtig)
    • StudySummary (lightweight, list-view)
    • Pillar, Rating, LocalizedText
    • toStudySummary / toStudySummaries (server-side transforms)
    • getRelatedStudies (cross-linking)
    • generateTOC (sticky TOC helper)
    • LIBRARY_LAST_UPDATED constant
```

**Geen database** — studies zijn statische TypeScript-exporten, gecombineerd via SSG (`generateStaticParams`). 155 studies total (60 primaire + 95 aanvullend na 5 duplicate-removals) → 334 + sitemap/robots = 339 gepubliceerde routes.

### 1.3 I18n-Architectuur

- **Talen**: `nl` (default), `en`
- **Dictionaries**: `src/i18n/dictionaries/{nl,en}.ts` — volledig client-side cachebaar
- **Routing**: `/[locale]/...` prefix met proxy-voorkeur-detectie (NL default)

### 1.4 API- en Integration Layer

| File | Functie |
|---|---|
| `src/app/[locale]/contact/actions.ts` | Server Action — contactformulier (Origin-check, honeypot, rate-limit) |
| `src/lib/rate-limit.ts` | In-memory rate limiting (per-instance; bekend tekort: geen shared KV store) |
| `src/lib/mailer.ts` | Zoho SMTP (pending config — fallback: console.warn logging) |
| `src/proxy.ts` | Locale-redirect proxy (Next.js 16 migratie van middleware.ts) |
| `src/lib/seo.ts` | JSON-LD generators: Organization, BreadcrumbList, ScholarlyArticle |

### 1.5 Domein-Scheiding (huidige)

| Domein | Locatie | Status |
|---|---|---|
| **Health Data** | Niet aanwezig in website-code | Alleen in REZA Health & Performance app (extern) |
| **Evidence Library** | `src/data/studies*.ts` + `onderzoeken/` routes | Actief, statisch, 160 studies |
| **Training Intelligence** | Niet aanwezig → verwijst naar strength-log pagina | Statische landingspagina, geen data-integratie |
| **User Interaction** | Contactformulier (Server Actions) | Minimale, email-based, geen auth |

### 1.6 JARVIS Knowledge Sources — Kandidaten

| Bron | Type | JARVIS-Geschikt? | Toegangsmodus |
|---|---|---|---|
| `studies.ts` + `studies100.ts` | 155 studies, PICO-structuur | ✅ Zeer geschikt | Directe TS-import |
| `StudySummary` | List-view data | ✅ Lichtgewicht voor matching | Directe TS-import |
| `getRelatedStudies()` | Cross-referencing | ✅ Context-engineering | Functie-aanroep |
| `generateTOC()` | Structuur-hulp | ✅ Voor navigatie | Functie-aanroep |
| `LIBRARY_LAST_UPDATED` | Metadata-timestamp | ✅ Freshness-signaal | Constante |
| `i18n/dictionaries/*.ts` | Lokalisatie | ✅ Taalcontext voor prompts | Directe import |
| `seo.ts` (JSON-LD) | Semantische structuur | ✅ Schema.org alignment | Functie-aanroep |

---

## 2. JARVIS Koppellaag — Ontwerpvoorstel

### 2.1 Laagstructuur (4-lagen model)

```
┌─────────────────────────────────────────────────────────┐
│  LAYER 4: UI Interaction Layer                          │
│  • Chat widget (embedded in website)                    │
│  • Coach dashboard (future: authenticated)              │
│  • CLI interface (Hermes Agent headlessly)              │
│  • Action buttons in study-detail pages (cross-link)    │
├─────────────────────────────────────────────────────────┤
│  LAYER 3: AI Orchestration Layer                        │
│  • Prompt-engine: evidence-library-aware prompts        │
│  • Tool-router: which data source for which query       │
│  • Context-window manager: studie-selectie + ranking    │
│  • Response formatter: markdown → localized UI          │
├─────────────────────────────────────────────────────────┤
│  LAYER 2: Intelligence Layer                            │
│  • Study-matching: keyword + pillar + PICO-semantiek   │
│  • Summarization: practice-conclusies per studie        │
│  • Recommendation engine: coach → study pairs           │
│  • Freshness-check: LIBRARY_LAST_UPDATED als trust-signaal│
├─────────────────────────────────────────────────────────┤
│  LAYER 1: Data Access Layer                             │
│  • studies.ts reader (import + type-guard)              │
│  • studies100.ts reader (extension combiner)            │
│  • getStudyBySlug / getRelatedStudies bridges           │
│  • toStudySummary transform (locale-aware)              │
│  • No DB — pure TS imports (SSG-compatible)             │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Data Access Layer (L1) — Implementatie

**Naam**: `src/lib/jarvis/data-access.ts`

| Functie | Beschrijving |
|---|---|
| `getAllStudies()` | Combineert `studies60` + `studies100` → 160 studies array |
| `getStudy(slug)` | Wrapper om `getStudyBySlug` met type-safe fallback |
| `searchStudies(query, locale?, pillar?)` | Keyword matching op topic, summary, authors, journal |
| `getStudiesByPillar(pillar)`. | Filter op training/voeding/mentaal/prestatie/herstel |
| `getStudyContext(study, locale)` | Retourneert {summary, practice, related, toc} als flat object |
| `getLibraryFreshness()` | Retourneert `LIBRARY_LAST_UPDATED` als vertrouwdensignaal |

**Gebruik**: Alle functies zijn pure TS-functies met `server-only` import. Geen externe dependencies.

### 2.3 Intelligence Layer (L2) — Ontwerp

**Naam**: `src/lib/jarvis/intelligence.ts`

| Component | Functie |
|---|---|
| `matchStudies(query: string, opts?: MatchOptions): Study[]` | Zoekt studies op basis van (1) keyword overlap in topic/summary, (2) pillar-match, (3) PICO-field matching (population/intervention/outcomes) |
| `rankStudies(studies: Study[], context: CoachContext): RankedStudy[]` | Ranking op basis van (1) rating (A>B>C>D), (2) year (recenter = relevanter), (3) related-studies chain |
| `buildStudySummary(study: Study, locale: Locale): string` | Genereert één-alinea praktijcrelevante samenvatting |
| `generateRecommendation(query: string, locale: Locale, opts?: {...}): Recommendation` | Combineert matchStudies + rankStudies + buildStudySummary → JARVIS response-object |

**Coach-Context interface** (voor toekomstige gebruiker-isolatie):
```typescript
interface CoachContext {
  locale: Locale;
  pillars?: Pillar[];    // specifieke interesses (bv. "training" + "herstel")
  minRating?: Rating;    // bv. "B" → alleen A/B studies
}
```

### 2.4 AI Orchestration Layer (L3) — Ontwerp

**Naam**: `src/lib/jarvis/orchestrator.ts`

| Component | Functie |
|---|---|
| `JARVIS_PROMPT_TEMPLATE` | Prompt-engine template: "Je bent JARVIS, de AI-assistent van REZA Health & Performance..." met evidence-library context-injectie |
| `formatForLLM(studies: Study[], context: CoachContext): string` | Serialiseert study-data naar JSON voor LLM-context (max 160 studies → truncated naar top-10) |
| `routeQuery(query: string): {layer: "data" | "intelligence" | "external", action: string}` | Bepaalt of een query binnen de evidence library opgelost kan worden |
| `generateResponse(query: string, locale: Locale): Promise<JARVISResponse>` | Hauptentry-point: match → rank → summarize → format |

**Gebruik van Hermes Agent** (headless, per `hermes-agent` skill):
```bash
~/.hermes/bin/uv run --project ~/.hermes/hermes-agent \
  python3 -c 'import run_agent' \
  --prompt "..."
```
→ model/provider/base_url expliciet meegeven (niet default AIAgent(model='')).

### 2.5 UI Interaction Layer (L4) — Ontwerp

**Optie A: Embedded chat-widget (statisch)**
- Component: `src/components/jarvis/ChatWidget.tsx`
- Wordt getriggerd via een floating button op elke pagina
- Initiële MVP: FAQ-style buttons ("Wat zegt de wetenschap over...?") die queries naar L3 sturen

**Optie B: Context-sensitive action buttons**
- In `onderzoeken/[slug]/page.tsx`: "🤖 Vraag JARVIS" knop die de studie-context stuurt
- In `onderzoeken/page.tsx`: "🤖 Vergelijk studies" filter die meerdere studies selekteert

---

## 3. Security — Uitgangspunten

### 3.1 User Isolation
- **Huidige website**: Geen gebruikersaccounts, geen sessies. Contactformulier is publiek → email.
- **JARVIS MVP (fase 1)**: Geen user-isolation vereist — statische, publieke evidence library.
- **Toekomstige coach-functionaliteit**: Vereist auth-layer. Voorstel: Next.js Auth (`next-auth`) met Supabase of Clerk. User-ID → RLS-policy in DB.

### 3.2 Coach Permissions
- **Principe**: Coaches hebben toegang tot hun eigen client-data, niet van andere coaches.
- **RLS-model**: `coach_id = auth.uid()` in Supabase → row-level security per tabel.
- **Website-huidige scope**: Geen coach-data in website-code. Health data blijft in externe app.

### 3.3 Health Data Isolation
- **Scheiding**: Website = publieke evidence library. Health data = gesloten REZA Health app.
- **JARVIS brug**: Website-JARVIS krijgt GEEN toegang tot health data zonder expliciete scope-uitbreiding + auth.
- **Principe**: Geen health data lekken tussen gebruikers → out-of-scope voor fase 1.

### 3.4 Secrets & Environment
- **Huidige pattern**: `.env.local` → `process.env.ZOHO_SMTP_*` in `mailer.ts`
- **JARVIS pattern**: AI-provider keys (OpenRouter/OpenAI/Anthropic) in `.env.local` → `process.env.JARVIS_AI_KEY`
- **Hard rule**: Geen keys hardcoded. Geen commits met secrets.

---

## 4. MVP-Voorstel — JARVIS Phase 1

### 4.1 Eerste Concrete Use-Case
**"Studie-lookup via natuurlijk taal"**  
Een bezoeker typt een vraag in het chat-widget → JARVIS doorzoekt de 160-studies evidence library → retourneert de 3 meest relevante studies met praktijcrelevante samenvatting + link.

**Voorbeeld-interactie:**
```
User: "Wat zegt de wetenschap over krachttraining en ultiede herstel?"
JARVIS: "Ik vond 3 studies (rating A-B) die relevant zijn:
  1. ACSM Position Stand (2009) — Rating A — Focus: herstel tussen trainingssessies
     → Praktijk: 48-72h herstel per muscle group...
  2. ..."
```

### 4.2 Benodigde Data
| Data | Bron | JARVIS-Gebruik |
|---|---|---|
| 160 studies (volledig) | `studies.ts` + `studies100.ts` | Match-engine + context |
| `LIBRARY_LAST_UPDATED` | `studies.ts` | Trust-indicator in response |
| Locale-dictionaries | `i18n/dictionaries/*.ts` | Taal van response |
| Pillar-labels | dictionaries | Filter UI labels |

**Geen health data, geen user-data, geen database.**

### 4.3 Gebruikersflow (MVP)

```
1. Bezoeker op onderzoeken pagina → ziet "🤖 Stel een vraag" floating button
2. Klik → chat-widget opent met FAQ-buttons:
   • "Krachttraining en herstel?"
   • "Eiwit vs casein?"
   • "Stress en prestatie?"
3. Klik op een FAQ → query wordt verzonden naar JARVIS orchestrator
4. Orchestrator → matchStudies() → rankStudies() → buildStudySummary()
5. Resultaat: 3 studies met titel, rating, praktijk-conclusie, link → /[locale]/onderzoeken/[slug]
6. Response wordt gerenderd in de widget (streaming markdown)
```

### 4.4 Technische Componenten (MVP)

| Component | Pad (voorstel) | Status |
|---|---|---|
| Data Access Layer | `src/lib/jarvis/data-access.ts` | Te bouwen |
| Intelligence Layer | `src/lib/jarvis/intelligence.ts` | Te bouwen |
| Orchestrator | `src/lib/jarvis/orchestrator.ts` | Te bouwen |
| Chat Widget | `src/components/jarvis/ChatWidget.tsx` | Te bouwen |
| FAQ-config | `src/lib/jarvis/faq.ts` | Te bouwen |
| `.env.local` variabele | `JARVIS_AI_PROVIDER`, `JARVIS_AI_KEY` | Te configureren |

**Dependencies**: GEEN nieuwe npm-packages in fase 1. JARVIS AI-provider via HTTP API (OpenRouter/Anthropic) → `fetch()` in server-side functies. Geen client-side AI calls. Evidence library: 155 studies (60 primaire + 95 aanvullend).

---

## 5. Risico's

| Rang | Risico | Impact | Mitigatie |
|---|---|---|---|
| ⚠️ Hoog | LLM-context-overflow bij 160 studies | Relevantie-dump, hoge token-kosten | Truncate naar top-10 gematchte studies + gebruik `StudySummary` (lichte versie) |
| ⚠️ Hoog | Ingesteekte feiten / hallucinaties | Vertrouwen in JARVIS antwoorden daalt | Evidence library als ground-truth → LLM moet citeren → `study.url` + `study.doi` in elke response |
| Middel | Rate-limiting van AI-provider | JARVIS down → fallback | Fallback: statische FAQ-responder (keyword → fixed answer) |
| Middel | In-memory rate-limit (contact) | Bot misbruik via JARVIS | JARVIS heeft eigen rate-limit (`src/lib/jarvis/rate-limit.ts`) |
| Laag | Privacy van chat-log | Gesprekken kunnen herbruikt worden | Log NIET chat-inhoud server-side (alleen: timestamp, query-type, success/fail) |
| Laag | i18n mismatch | NL-query → EN-response | Locale-detectie + dictionary lookup voor prompt-fragmenten |

---

## 6. Implementatiefasen

| Fase | Scope | Deliverables | Safety |
|---|---|---|---|
| **Fase 1** | JARVIS MVP (statisch) | Chat widget, 4-laag architectuur, 3 FAQ-use-cases, geen auth | Build + lint groen, main onaangeroerd |
| **Fase 2** | User context | Auth via next-auth, coach_id binding, RLS-schema voor health data | Scope health data nog uitgesloten |
| **Fase 3** | Health data brug | JARVIS → REZA Health app API-access (geïnjecteerd via coach context) — ALLEEN met expliciete scope-uitbreiding | User isolation verplicht |
| **Fase 4** | Personalization | Training-history aware recommendations, JARVIS → strength-log integratie | Privacy-first, opt-in |

---

## 7. Aanvullende Notities

- **`TECHNISCH-PLAN-SEO-STRUCTURED-DATA.md`** (root, 14.164 bytes) — on-official tech plan, recent aangemaakt. Inhoud niet bekeken (geen scope). Aanbevolen: reviewen als onderdeel van TASK-HEALTH-004 (SEO structuur).
- **`docs/` directory** — untracked, aanwezig. Inhoud niet gescand. Aanbevolen: inventoriseren als onderdeel van architectuur-fase.
- **Feature-branch `feature/claude/website-app-review-rd58bx`** — remote aanwezig. Mogelijke parallele review-door-claude. Niet gecheckt.
