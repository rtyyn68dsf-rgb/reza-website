# JARVIS Executive Intelligence Layer — Technical Review

## 1. Architecture Compatibility Review

### Huidige JARVIS Datastructuren

**reza-app** (`src/lib/jarvis-contract.ts`):
- Contract: `JarvisProgressContext` (v1.0)
  - `contractVersie: "1.0"` — versioning via literal type, NOT runtime-checkable
  - `metadata: JarvisMetadata` — dataset metadata (dataStartDatum, dataEindDatum, aantalSessies, aantalSets, aantalOefeningen, gegenereerdOp)
  - `trainingSummary: JarvisTrainingSummary` — totaalVolume, sessiesPerWeek, consistentieScore, volumeTrend, volumeWeken
  - `performanceInsights: JarvisPerformanceInsight` — volume trend, per-exercise insights (keyed by exercise ID), algemeneTrends, stagnatie summary
  - `recommendations: JarvisAanbeveling[]` — type/priority/titel/uitleg/actie
  - `exerciseNamen: Record<string, string> | null` — optional, user-generated names
  - `betrouwbaarheid` — dataKwaliteit ("excellent"|"good"|"fair"|"poor"), confidence indicators

**Data flow**: `progress.ts` (internal) → `buildJarvisContext()` (transform) → `serializeJarvisContext()` (JSON, PII scrubbed) → endpoint

### Huidige API Endpoints

**reza-app** (`src/lib/jarvis/server-fn.ts`):
- `getJarvisProgress` — server function, auth-required (`requireSupabaseAuth`)
- Returns `JSON.parse(safeJson)` — parsed JARVIS context
- NO SSE — single request/response

**reza-website** (`src/app/api/jarvis/route.ts`):
- `POST /api/jarvis` — AI orchestration (query → evidence match → AI response)
- `GET /api/jarvis/faqs` — static FAQ presets
- `GET /api/jarvis/health-data` — coach-scoped health proxy (auth-gated, currently stub)
- NO streaming/SSE — synchronous fetch to AI provider

### Bestaande Command Center Flow
1. User submits query via ChatWidget (client)
2. ChatWidget POSTs to `/api/jarvis` with `{query, locale}`
3. Route validates query (max 500 chars), rate-limits (10 req/min/IP)
4. `generateJarvisResponse()` runs:
   - `getCurrentCoach()` → coach context (null in MVP)
   - `matchAndRank()` → L2 intelligence, 5 best studies
   - `buildCitationsContext()` → formatted prompt citations
   - `readProviderConfig()` → AI config from env
   - If no config: `generateFallbackAnswer()` (static FAQ)
   - If config: `fetch()` to AI provider (non-streaming)
5. Response: `{answer, citedStudies, source, generatedAt, warnings}`

### Bestaande SSE Architectuur
**NONE.** Geen EventSource, geen streaming, geen polling. Alle JARVIS communicatie is request/response.

### Compatibility Assessment

CAN THE EXECUTIVE INTELLIGENCE LAYER SAFELY CONNECT?

**YES** — met voorbehouden. De huidige architectuur is voldoende opgezet voor executive features, MAAR er zijn compatibility concerns:

#### Mogelijke Conflicts

| Conflict | Risico | Oplossing |
|----------|--------|-----------|
| `contractVersie` is `"1.0"` literal — geen runtime backward-compat | MEDIUM | Executive layer maakt `contractVersie: "2.0-ex"`, consumer vereist type-guard update |
| `serializeJarvisContext()` hardcodes PII keys (`name`, `email`, etc.) | MEDIUM | Executive layer toevoegt nieuwe PII-types → update scrubbing list |
| `route.ts` rate-limiter is in-memory (`new Map()`) | LOW | Per-Vercel-instance. Bij multi-instance scaling: rate-limit bypass. Niet executive-critical. |
| `route.ts` body parsing destructureert specifiek velden | LOW | `contextId` field added to body → backward compat (optional) |
| `generateJarvisResponse()` signature is vaste arity | MEDIUM | Executive context injection via `IntelligenceOptions` extenden |

#### Dubbele Datastructuren

1. **`exerciseNamen`** in jarvis-contract.ts DUBUPT met potentiële user-ID in db.ts queries
   - RISK: executive layer die cross-user comparisons wilt, heeft indirecte user-identification nodig via exerciseNamen
   - MITIGATION: exerciseNamen blijft user-generated, niet system PII — acceptable

2. **`betrouwbaarheid`** field in contract DUBUPT met `confidence` in personalization.ts
   - RISK: twee confidence-modellen die niet gecorreerd zijn
   - MITIGATION: executive layer moet expliciet kiezen welke confidence metric gebruiken

3. **In-memory rate limiter** in route.ts DUBUPT met auth-middleware rate limiting
   - RISK: dubbele rate limit logica
   - MITIGATION: executive API endpoints krijgen eigen rate limiter

#### Risico's

| Risico | Impact | Mitigatie |
|--------|--------|-----------|
| Executive layer vereist real-time data → polling zonder SSE | Performance impact op Supabase | Gebruik dezelfde `getJarvisProgress` pattern — fetch on-demand, cache 60s |
| Cross-project context (Health App + Website) → privacy leakage | CRITICAL | Executive context moet expliciet per-project zijn. Gebruik `source: "health" \| "website" \| "legal"` discrimination |
| New recommendation types in executive layer vs existing | Type mismatch | Extensible recommendation type via discriminated union, not string union |
| `dataStartDatum`/`dataEindDatum` in metadata is string, niet Date | Parsing risks in time-series | Executive layer: parse met `new Date()` + validity check before use |

---

## 2. Release Checklist voor Claude's Implementatie

### Security

- [ ] **XSS risico's**: Geen `innerHTML`, `dangerouslySetInnerHTML` in nieuwe executive componenten
- [ ] **data exposure**: Alle executive API responses moeten door `serializeJarvisContext()`-equivalent scrubbing gaan
- [ ] **auth grenzen**: Executive endpoints auth-gated via `requireSupabaseAuth` — geen public access
- [ ] **PII scrubbing**: Elk nieuw veld in jarvis-contract.ts → review of `piiKeys` list in `serializeJarvisContext()` bijgewerkt
- [ ] **rate limiting**: Executive API endpoints krijgen eigen rate limiter (niet delen met chat rate limiter)
- [ ] **input validation**: Executive context injection input → sanitize via type guard `isJarvisProgressContext`
- [ ] **secrets management**: Geen AI-provider keys in executive frontend code — env vars only

### Architectuur

- [ ] **backward compatibility**: Contract versioning via `contractVersie: "2.0-ex"` → bestaande consumers niet breken
- [ ] **API contracts**: Nieuwe executive endpoint volgt zelfde JSON schema pattern (`{answer, citedStudies, source, generatedAt, warnings}`)
- [ ] **database impact**: Executive queries gebruiken `haalAlleSetsVanGebruiker` pattern (niet per-exercise queries)
- [ ] **type safety**: `@ts-nocheck` / `as any` vermijden in executive code
- [ ] **server-only**: Executive server logic in `.server.ts` of `server-fn.ts` — niet in client bundle

### Performance

- [ ] **polling/SSE belasting**: Geen polling > 60s interval. Gebruik on-demand fetch met client-side cache
- [ ] **grote knowledge datasets**: Executive intelligence gebruikt subset van evidence (max 5 studies via `maxResults`)
- [ ] **bundle size**: Executive components lazy-loaded via dynamic import
- [ ] **cache invalidation**: Executive context cache gekoppeld aan `gegenereerdOp` timestamp → stale-after 60s

### Testing

- [ ] **nieuwe testcases noodzakelijk**: Executive endpoints testen met mocked Supabase + mocked AI responses
- [ ] **contract tests**: `isJarvisProgressContext` type guard testen met valid/invalid payloads
- [ ] **privacy tests**: `serializeJarvisContext()` testen met executive-added fields → zorg PII wordt geredacted
- [ ] **rate limiter tests**: Executive-specific rate limiter testen (separate counters)

---

## 3. Knowledge Layer Governance

### Data Flow Analyse
```
Research Agent → Evidence Library → JARVIS Intelligence Layer → Executive Briefing
```

### Welke data mag automatisch verschijnen (NO APPROVAL NEEDED):

| Data Type | Bron | Voorwaarde |
|-----------|------|------------|
| Study summaries | evidence library (160 studies) | Rating A/B only, automatisch |
| Recommendation rules | progress.ts engine | Rule-based output (volume, frequency, intensity, recovery) |
| Performance trends | jarvis-contract.ts trends | Trend direction (up/down/stable) + rSquared > 0.5 |
| PR historie | progress.ts PRs | Bestaande PRs (niet nieuwe claims) |
| Consistency scores | jarvis-contract.ts betrouwbaarheid | consistencyScore > 50 |

### Welke data vereist menselijke goedkeuring:

| Data Type | Reden | Approval level |
|-----------|-------|----------------|
| Custom AI-generated insights | LLM-halloerrapporten → hallucinaties | Roberto review |
| Cross-user benchmarking | Aggregated statistieken → privacy | Roberto + privacy officer |
| New recommendation types | Niet covered door regels → interpretairie | Roberto review |
| Health bridge data | Coach-scoped health data → medische implicaties | Roberto review |
| Executive summary synthesis | Op basis van meerdere data sources | Roberto review |

### Provenance Eisen

1. **Mandatory provenance fields**: `source` ("ai"|"fallback"|"rule-based"), `generatedAt` (ISO timestamp), `confidence` (0-1)
2. **Evidence attribution**: Elke claim → citeerbare study slug + rating
3. **Chain of custody**: Research Agent output → evidence library → JARVIS → executive. Elke stap moet `provenance: {step, timestamp, agent}` hebben
4. **Version pinning**: Evidence library snapshot `LIBRARY_LAST_UPDATED` moet meereizen in executive context
5. **Audit trail**: Alle executive outputs → `src/lib/__tests__/executive.test.ts` met golden-file comparison

---

## 4. Agent Management Model Review

### Gemini's voorgestelde Agent Capacity Model velden

**Geadviseerd velden voor:**

#### Capaciteit
| Veld | Noodzakelijk | Reden |
|------|-------------|-------|
| `maxConcurrentTasks` | YES | Voorkomt overbelading → prevent resource starvation |
| `memoryPerTask` | YES | LLM context window management — voorkomt OOM |
| `cpuWeight` | OPTIONAL | Voor load balancing tussen agents |

#### Beschikbaarheid
| Veld | Noodzakelijk | Reden |
|------|-------------|-------|
| `status: "idle" | "busy" | "error"` | YES | Basis routing — niet toewijzen als busy |
| `lastHeartbeat` | YES | Staleness detection (> 30s = offline) |
| `currentTaskId` | YES | Debugging + recovery |
| `availableAt` | OPTIONAL | Schedule-aware routing |

#### Expertise
| Veld | Noodzakelijk | Reden |
|------|-------------|-------|
| `skills: string[]` | YES | Task-router matching (bv. "security-audit", "frontend-fix") |
| `pillars: string[]` | YES | Domain expertise mapping (bv. "training", "voeding", "legal") |
| `confidenceBoost` | OPTIONAL | Per-skill confidence modifier |

#### Betrouwbaarheid
| Veld | Noodzakelijk | Reden |
|------|-------------|-------|
| `successRate: number` | YES | (0-1) — historical success rate |
| `avgCompletionTime: number` | YES | ms — voor SLA tracking |
| `lastError` | YES | Debugging + automatic de blacklisting |
| `consecutiveFailures: number` | YES | Auto-circuit-breaker (disable after 3 failures) |

#### Laatste activiteit
| Veld | Noodzakelijk | Reden |
|------|-------------|-------|
| `lastCompletedTaskId` | YES | Audit trail |
| `lastCompletedAt` | YES | SLA + staleness |
| `recentTasks: TaskSummary[]` | OPTIONAL | 5-item rolling window voor pattern detection |

### Executive Context Integration
```typescript
interface AgentStatus {
  agentId: string;
  status: "idle" | "busy" | "error";
  capacity: { maxConcurrent: number; currentLoad: number };
  expertise: { skills: string[]; pillars: string[] };
  reliability: { successRate: number; avgTimeMs: number };
  activity: { lastCompleted: string; lastHeartbeat: string };
}
```
→ Executive briefing moet deze structuur consumeren als `agentStatuses: AgentStatus[]`

---

## 5. Executive Layer Implementation Recommendations

### Niet-breakende integratie punten:

1. **`/api/jarvis` route.ts**: Voeg optioneel `contextId` veld toe aan body parsing — backward compat
2. **`generateJarvisResponse()`**: Voeg optionele `agentContext?: AgentStatus[]` parameter toe aan `IntelligenceOptions`
3. **`jarvis-contract.ts`**: Breid `JarvisProgressContext` met `executive?: ExecutiveSummary` blok (version 2.0)
4. **`orchestrator.ts`**: Executive prompt injection als nieuwe functie `renderExecutivePrompt()` — niet de bestaande `renderPrompt()` wijzigen
5. **ChatWidget**: Nieuwe `ExecutiveWidget` component — geen wijzigingen aan bestaande widget

### Safe ordering for Claude:
1. types.ts first (AgentStatus, ExecutiveSummary)
2. validation.ts (type guards, sanitization)
3. executive-prompt.ts (pure function, no side-effects)
4. /api/jarvis/route.ts patch (backward compat body parsing)
5. server-fn.ts patch (executive context generation)
6. ExecutiveWidget.tsx (client, lazy-loaded)
7. Tests (contract, privacy, integration)
