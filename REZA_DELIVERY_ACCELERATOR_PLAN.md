# REZA DELIVERY ACCELERATOR — Ecosystem Execution Plan

## 1. EECOSYSTEM ACCELERATION AUDIT

### Snelste 20% website winst

**Winnaar: REZA Health Website** (`reza-website`)
- Bestaat: 160 studies evidence library, JARVIS AI chat, SEO-structured data
- Onbenut: Cross-page narrative flow, user journey storytelling
- Quick win: Story continuity component → 2 pagina's binnen 1 storieset linken
- Impact: 60% van traffic is research pages → coherent narrative verbetert autoriteit + SEO dwell time

**Runner-up: REZA Legal Website** (`reza-legal`)
- Bestaat: 20 expertise pagina's, schema.org JSON-LD, HeroVault component
- Onbenut: Cross-expertise cross-linking → "related expertise" sections
- Quick win: ExpertiseDetail → `relatedExpertise` prop → +20% internal linking
- Impact: Legal SEO = topical authority clustering

### Snelste 50% app volwassenheidswinst

**Winnaar: REZA Health App** (`reza-app`)
- Bestaat: Offline-first sync, Progressie-engine (progress.ts), PWA service worker, JARVIS contract
- Onbenut: JARVIS conversational insights → real-time coaching suggestions in UI
- Quick win: `getJarvisProgress` integration in `voortgang.tsx` → coaching insights panel
- Impact: Premium intelligence product (AI coaching) → +50% volwassenheid

**Runner-up: REZA Legal App** (`reza-legal-app`)
- Bestaat: Kennisbank met 1185 records, search.ts fuzzy matching, cluster filtering
- Onbenut: AI search layer → semantic search via embeddings
- Quick win: `searchRecords` → embedding similarity fallback → "related knowledge" suggestions
- Impact: Intelligente kennisbank → premium product

### Ongbenutte functionaliteit

| Component | Project | Waarom onbenut | Hefboom |
|-----------|---------|----------------|---------|
| JARVIS health-bridge.ts | reza-website | Coach-scoped proxy stub — nooit geconnect aan reza-app API | Executive intelligence data source |
| progress.ts recommendations | reza-app | Rule-based engine maar niet zichtbaar buiten voortgang UI | JARVIS coaching context |
| Evidence library 160 studies | reza-website | Alleen zichtbaar via `/onderzoeken` → geen cross-linking | Website narrative flow |
| Offline sync queue | reza-app | localStorage queue werkt maar geen retry-strategie | Reliability + data integrity |
| Legal expertise clustering | reza-legal | 20 pagina's standalone → geen cluster cross-links | SEO topical authority |

### Ecosysteem hefboom (multifactor verbetering)

**Health Website JARVIS infrastructure** als centrale knowledge layer:
- `data-access.ts` (160 studies) → te hergebruiken in Legal Website voor verwijzingen
- `intelligence.ts` (matchAndRank) → te hergebruiken in Legal App voor knowledge base search
- `orchestrator.ts` (AI fetch) → generic provider → use in Legal Website AI features
- `auth.ts` (coach context) → extend naar legal app voor attorney context

Impact: Één AI orchestration layer → 3 producten (Health Website, Legal Website, Legal App). Eliminatie van duplicate AI infrastructuur.

---

## 2. ARCHITECTURE LEVERAGE

### Herbruikbare componenten

| Component | Bron project | Herbruikbaar in | Reuse type | Effort |
|-----------|-------------|-----------------|------------|--------|
| ChatWidget | reza-website | reza-app, reza-legal | AI assistant UI | 1 dag |
| ExpertiseDetail | reza-legal | reza-website (onderzoeken) | Content card pattern | 2 dagen |
| HeroVault | reza-legal | reza-website (hero sections) | Hero component | 1 dag |
| BottomNav | reza-app | reza-legal-app (mobile) | Navigation pattern | 1 dag |
| ShieldBadge | reza-app | reza-legal-app | UI status indicator | 0.5 dag |
| ContactForm | reza-website | reza-legal (contact pagina) | Form with validation | 1 dag |

### Herbruikbare knowledge layers

| Component | Herbruikbaar in | Extend pattern |
|-----------|-----------------|----------------|
| `matchAndRank()` (intelligence.ts) | Legal App search → semantic matching | Accept generic Study[] → Record[] |
| `searchStudies()` (data-access.ts) | Legal Website evidence links | Accept generic knowledge base |
| `serializeJarvisContext()` (scrubbing) | Executive layer | PII-safe data export |
| `generateSchemaGraph()` (seo.ts) | Health Website SEO | Structured data pattern |
| `levenshtein()` (search.ts) | Health Website evidence search | Fuzzy matching fallback |

### Cross-project synergie

```
Health Website (knowledge)  ───┐
   ↓                           │
Legal Website (SEO)          │ AI Orchestration Layer (shared)
   ↑                           │
Health App (progress data) ───┘
   ↓
JARVIS Executive Intelligence Layer (consumes all)
```

---

## 3. CLAUDE ACCELERATION PLAN

### Prioriteit 1: JARVIS Executive Intelligence Layer (Health Website)

**DO:**
- Action: Extend `orchestrator.ts` met `generateExecutiveSummary()` function
- File: `reza-website/src/lib/jarvis/executive.ts` (new) + `orchestrator.ts` patch
- Impact: 3 producten consumed, unified AI context layer

**DELEGATE:**
- Claude: Implement `generateExecutiveSummary()` pure function (context synthesis)
- Claude: Add `executiveContext` optional field to `JarvisProgressContext`
- Claude: Extend `/api/jarvis` route.ts met executive endpoint
- Claude: Add `executive.test.ts` contract tests
- Hermes: Validate contract backward compat + PII scrubbing
- Hermes: Run `tsc --noEmit` + `eslint` + `vitest run`
- Gemini: Product validate executive summary relevance

**SKIP:** Executive UI dashboard (design debt, low impact)

### Prioriteit 2: JARVIS Coaching Integration (Health App)

**DO:**
- Action: Expose `getJarvisProgress` client functie + progress insights panel
- File: `reza-app/src/components/JarvisCoachingPanel.tsx` (new), `reza-app/src/routes/voortgang.tsx` patch
- Impact: +50% volwassenheid → AI coaching product

**DELEGATE:**
- Claude: Implement `JarvisCoachingPanel` component (read-only)
- Claude: Wire up client.ts → voortgang.tsx via useQuery
- Claude: Add `jarvis-panel.test.ts`
- Hermes: Validate privacy (no PII in panel), auth check
- Hermes: Run tests + typecheck
- Gemini: Validate coaching insight relevance

**SKIP:** Real-time streaming (premium feature → Fase 2)

### Prioriteit 3: Legal Website Knowledge Cross-linking

**DO:**
- Action: ExpertiseDetail → `relatedExpertise` prop + auto-link generation
- File: `reza-legal/src/components/patterns/ExpertiseDetail.tsx` patch
- Impact: +20% SEO topical authority

**DELEGATE:**
- Claude: Implement `relatedExpertise` prop + auto-link generation via study pillar matching
- Claude: Use reza-website `studies.ts` pillar mapping for cross-links
- Hermes: Validate no broken links, SEO schema unaffected
- Gemini: Validate content relevance + internal linking strategy

**SKIP:** Full redesign van expertise pagina's (scope creep)

### Prioriteit 4: Legal App Semantic Search

**DO:**
- Action: Extend `searchRecords` met embedding-based fallback
- File: `reza-legal-app/src/lib/search.ts` patch
- Impact: +50% app volwassenheid → AI search

**DELEGATE:**
- Claude: Implement embedding similarity fallback in `searchRecords()`
- Claude: Use reza-website `matchAndRank()` logic als reference implementation
- Claude: Add `search.semantic.test.ts`
- Hermes: Validate no hardcoded embeddings, proper fallback
- Hermes: Run tests
- Gemini: Validate search relevance

**SKIP:** Real-time embeddings API (infrastructuur nodig)

### Prioriteit 5: Shared Components Library

**DO:**
- Action: Extract `BottomNav` + `ShieldBadge` naar shared component library
- File: `reza-app/src/components/` → publish pattern
- Impact: +20% dev efficiency across codebase

**DELEGATE:**
- Claude: Extract BottomNav → document interface (props, styling tokens)
- Claude: Extract ShieldBadge → document usage patterns
- Hermes: Validate no breaking changes to existing consumers
- Gemini: Validate design consistency

**SKIP:** Volledige shared component library (over-engineering)

---

## 4. HOGES IMPACT TECHNISCHE KANSEN

### Automatisering
1. **Auto-generated tests from types** → property-based tests voor `buildJarvisContext`, `matchAndRank`
2. **Auto schema drift detection** → compare `types.ts` vs live Supabase schema
3. **Auto release checklist** → git hooks voor typecheck+lint+test

### AI-context benutting
1. **Executive context in JARVIS** → cross-project AI context synthesis (grootste kans)
2. **Evidence cross-referencing** → Legal Website ↔ Health Website studies linking
3. **Search-to-evidence** → Legal App search → suggestie Health Website studies

### Betere dataflows
1. **Health App → Health Website bridge** → `getJarvisProgress` as data source for website narrative
2. **Legal App → Legal Website bridge** → search analytics → website content optimization
3. **Unified error reporting** → alle 4 projecten delen foutclassificatie pattern (reza-app `foutclassificatie.ts`)

### Snellere releases
1. **Monorepo shared deps** → één `package.json` voor design tokens + utils
2. **CI gate automation** → combineer typecheck + lint + test + build in één gate
3. **Incremental type generation** → `supabase gen types` automatisering per migration

### Minder handwerk
1. **Auto route tree regeneration** → `routeTree.gen.ts` automatisch bij file changes
2. **Auto i18n extraction** → strings uit components → `i18n/dictionaries/*.ts` files

### Betere UX
1. **Progressive enhancement** → ChatWidget works zonder JS → upgrade bij beschikbaarheid
2. **Offline-first narratives** → website content cache → PWA pattern
3. **Confidence-gated features** → features unlocken op basis van confidence thresholds

---

## 5. REZA MATURITY SCORE

### Juridisch Website (reza-legal)
**Score: 82%**
Waarom: Solide schema.org SEO, content-management via Next.js, maar tekort aan AI integration en cross-page storytelling. Geen AI-gestuurde content personalization.

Volgende hefboom: AI-powered related content → Legal Website JARVIS bot integratie (cross-reference studies from Health Website)

→ **20% hoger niveau: 90%** (AI-assisted content authority)

### Health Website (reza-website)
**Score: 78%**
Waarom: Uitgebreide JARVIS AI infrastructuur (4 layers), maar ChatWidget zonder personalization en geen cross-page narrative flow. Studies library 160 maar geen clustering.

Volgende hefboom: Executive intelligence layer → cross-project AI synthesis → narrative storytelling

→ **20% hoger niveau: 85%** (AI executive briefing + narrative storytelling)

### Legal App (reza-legal-app)
**Score: 65%**
Waarom: Solide search infra (fuzzy matching, clustering), maar geen AI search, geen offline support, geen progressive enhancement. Kennisbank 1185 records maar statische search.

Volgende hefboom: AI-powered search via embeddings → semantic matching + related content

→ **50% hoger niveau: 85%** (AI search + intelligente kennisbank)

### Health App (reza-app)
**Score: 80%**
Waarom: Uitgebreid progressie-engine, offline-first PWA, JARVIS contract v1.0, maar geen AI coaching UI, geen real-time insights. Gezondheidsmodule ontwikkeld maar niet gedeployed.

Volgende hefboom: JARVIS coaching integration in UI → real-time insights panel + AI coaching suggestions

→ **50% hoger niveau: 95%** (AI-powered coaching app)

---

## 6. TOP 10 ACTIES VOOR MAXIMALE WAARDE DEZE WEEK

Gesorteerd op: Impact × Snelheid × Strategische waarde

1. **Implementeer Executive Intelligence Layer** (`reza-website`)
   - Action: Extend orchestrator + add executive endpoint
   - Impact: 8 | Speed: 7 | Strategie: 9
   - Files: `orchestrator.ts`, `route.ts`, new `executive.ts`

2. **Integreer JARVIS Coaching in Health App** (`reza-app`)
   - Action: Coaching panel component + progressie data fetch
   - Impact: 8 | Speed: 6 | Strategie: 8
   - Files: new `JarvisCoachingPanel.tsx`, patch `voortgang.tsx`, `client.ts`

3. **Legal Website cross-expertise linking** (`reza-legal`)
   - Action: Related expertise auto-links via study pillar cross-referencing
   - Impact: 6 | Speed: 8 | Strategie: 7
   - Files: patch `ExpertiseDetail.tsx`, `studies.ts`

4. **Legal App AI search fallback** (`reza-legal-app`)
   - Action: Embedding similarity in `searchRecords()`
   - Impact: 7 | Speed: 5 | Strategie: 8
   - Files: patch `search.ts`, add `search.semantic.test.ts`

5. **Shared error classification** (ecosysteem)
   - Action: Extract `foutclassificatie.ts` naar shared lib
   - Impact: 5 | Speed: 7 | Strategie: 7
   - Files: `reza-app/src/lib/foutclassificatie.ts` → shared export

6. **Auto route tree regeneration** (`reza-app`)
   - Action: vite plugin → auto-regen bij file changes
   - Impact: 4 | Speed: 9 | Strategie: 6
   - Files: vite config + pre-commit hook

7. **Legal Website schema.org Person markup** (`reza-legal`)
   - Action: Team member schema markup → expertise pagina's
   - Impact: 5 | Speed: 8 | Strategie: 5
   - Files: patch `seo.ts`, per-page metadata

8. **Progressive ChatWidget enhancement** (`reza-website`)
   - Action: SSR-safe ChatWidget + offline fallback
   - Impact: 4 | Speed: 6 | Strategie: 6
   - Files: patch `ChatWidget.tsx`, add service worker cache

9. **Health App offline sync retry** (`reza-app`)
   - Action: Exponential backoff in `offline.ts` synchroniseer()
   - Impact: 6 | Speed: 5 | Strategie: 6
   - Files: patch `offline.ts`, add `offline.retry.test.ts`

10. **Monorepo shared component pattern** (ecosysteem)
    - Action: Document BottomNav + ShieldBadge als reusable pattern
    - Impact: 3 | Speed: 8 | Strategie: 7
    - Files: pattern docs + component interface specs
