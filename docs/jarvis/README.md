# JARVIS Integration — Developer Guide

**Status**: Fase 1 MVP voltooid · Build groen · Tests sluipen  
**Branch**: `feature/evidence-library-integrity-repair`  
**Repo**: `~/Downloads/reza-website`

---

## 1. Overzicht

JARVIS is de AI-assistent van REZA Health & Performance. Hij antwoordt op
natuurlijke-taalvragen over krachttraining, voeding, stress en herstel —
altijd gegrond in de REZA Evidence Library (155 studies, rating A-D).

### Architectuur (4 lagen)

```
src/lib/jarvis/
├── data-access.ts    → L1: Data (studies, search, getStudyContext)
├── intelligence.ts   → L2: Intelligence (matchAndRank, summarizePractice)
├── orchestrator.ts   → L3: Orchestration (prompt-engine, fetch→LLM)
├── faq.ts            → FAQ presets + locale helpers
├── index.ts          → barrel export

src/app/api/jarvis/route.ts   → POST /api/jarvis + GET /api/jarvis/faqs
src/components/jarvis/          → L4: ChatWidget (floating UI)
src/lib/jarvis/__tests__/jarvis.intelligence.test.ts → 13 tests
```

---

## 2. Fase 1 — MVP (actief)

### Hoe het werkt

1. Bezoeker klikt op floating button (✓ in every `/[locale]/*` page)
2. FAQ-buttons laden via `GET /api/jarvis/faqs?locale=nl`
3. Bezoeker typt/klikt een vraag → `POST /api/jarvis`
4. Orchestrator:
   - L2.matchAndRank() zoekt studies in de 155-study library
   - buildCitationsContext() formatteert top-10 als prompt-citations
   - Prompt template injecteert JARVIS-identity + locale
   - **Zonder AI-provider**: fallback naar statische FAQ-responder
   - **Met AI-provider** (`JARVIS_AI_*` env vars): `fetch()` naar OpenAI-compatibel endpoint

### Environment Variables (`.env.local`)

Alle variabelen zijn optioneel. Zonder deze → fallback mode (geen AI).

```env
JARVIS_AI_PROVIDER=openrouter          # of "openai", "anthropic", "local"
JARVIS_AI_BASE_URL=https://openrouter.ai/api/v1
JARVIS_AI_MODEL=meta-llama/llama-4.7b
JARVIS_AI_KEY=sk-or-v1-...
JARVIS_AI_MAX_TOKENS=1000
JARVIS_AI_TEMPERATURE=0.3
```

Zie `.env.example` voor volledige templates (OpenRouter, OpenAI, lokale proxy).

### Testen

```bash
npx vitest run src/lib/jarvis/__tests__/jarvis.intelligence.test.ts
```

### Veiligheid

Alle API-routes zijn **rate-limited** (in-memory, 10 req/min per IP).
Geen chat-log wordt opgeslagen. Geen gebruikersdata wordt verzameld.

---

## 3. Fase 2 — Auth (te bouwen)

### Scope

- next-auth of Supabase Auth integreren
- Coach credentials → coach_id binding
- User-isolation: geen health data lekken tussen coaches

### Technische componenten

| File | Functie |
|---|---|
| `src/lib/jarvis/auth.ts` | `getCurrentCoach()` → coach_id of null |
| `src/app/api/jarvis/route.ts` | Auth middleware: coach_id injecteren in context |
| `src/lib/jarvis/intelligence.ts` | `CoachContext` interface uitbreiden met coach_id |

### RLS-principes

```sql
-- Supabase (voorbeeld, fase 3+)
create policy "coaches can only see their own health data"
  on health_data for select
  using (
    coach_id = auth.uid()::text
    AND coach_id IN (
      select id from coaches where id = auth.uid()::text
    )
  );
```

---

## 4. Fase 3 — Health Data Bridge (te bouwen)

### Principe

JARVIS krijgt **alleen** toegang tot health data van de ingelogde coach's clients.
De bridge is een server-side proxy:

```
JARVIS (website) → /api/jarvis/health-data → REZA Health App API
                                              ↑ authenticated
                                              ↑ coach-scoped
```

### Data Flow

1. Coach logt in (Fase 2)
2. JARVIS vraagt: "Wie van mijn clients heeft verbeterde HRV na intervallen?"
3. `/api/jarvis/health-data` roept REZA Health App API via:
   - Coach OAuth token
   - Client lijst scoped aan coach
4. Resultaat → L2 intelligence layer → L3 prompt context
5. Response → L4 UI

### Security

- Health data blijft buiten de static build — runtime fetch only
- Geen health data in JARVIS chat history (alleen in-memory per request)
- ALS het REZA Health App geen API heeft: headless Hermes Agent polling via cronjob

---

## 5. Fase 4 — Personalization

### Scope

- Training-history aware recommendations
- JARVIS → strength-log integratie (workout feedback loop)
- Context-aware prompt-engineering ("Je trainde vanochtend — hier's studies over post-workout herstel")

---

## 6. Debuggen

### Fallback mode activeert als:

- Geen `JARVIS_AI_KEY` in `.env.local`
- AI-provider unreachable (timeout, 4xx/5xx)
- Fetch fout in orchestrator

In fallback mode krijgt de gebruiker de statische FAQ + geen AI-generatie.

### Logs

Server-side logs (Vercel Functions):
```
[REZA jarvis] Request received: "krachttraining herstel" locale=nl
[REZA jarvis] Match: 5 studies (scores: 85, 72, 61, 58, 42)
[REZA jarvis] Source: ai | tokens: 247
```

Fallback logs:
```
[REZA jarvis] Fallback: no AI provider configured → FAQ responder
```
