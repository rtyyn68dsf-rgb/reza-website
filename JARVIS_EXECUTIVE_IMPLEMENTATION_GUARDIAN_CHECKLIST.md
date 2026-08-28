# JARVIS EXECUTIVE IMPLEMENTATION GUARDIAN CHECKLIST

## CONTEXT
Claude implementeert de JARVIS Executive Intelligence Layer. Deze checklist definieert wat Claude moet aantonen VOORDAT production-ready.

## ARCHITECTUUR CHECKS

### 4-Layer Compliance
- [ ] **L1 (Data Access)**: Nieuwe executive queries via `data-access.ts` of bestaande `studies` imports
- [ ] **L2 (Intelligence)**: Executive scoring logic in `intelligence.ts` — pure functions, geen side-effects
- [ ] **L3 (Orchestration)**: Executive prompt rendering als aparte functie `renderExecutivePrompt()` — NAAST `renderPrompt()`, niet replacement
- [ ] **L4 (API)**: Executive endpoint `/api/jarvis/executive` — nieuw route-bestand, geen wijziging aan bestaande `/api/jarvis/route.ts`

### Backward Compatibility
- [ ] `generateJarvisResponse()` signature ongewijzigd
- [ ] `IntelligenceOptions` interface extended met optionele `executiveOpts?: ExecutiveOptions`
- [ ] `JarvisResponse` type extended met optionele `executiveSummary?: ExecutiveSummary | null`
- [ ] Contract version blijft backward compatible via discriminated union

### Type Safety
- [ ] Executive types geïsoleerd in eigen file (`executive-types.ts`)
- [ ] Geen `@ts-any`, `@ts-nocheck`, `as any` in executive code
- [ ] Discriminated unions voor executive result types
- [ ] Exhaustive switch statements voor executive status handling

## SECURITY CHECKS

### PII & Data Exposure
- [ ] Executive output validate via `isJarvisProgressContext` type guard
- [ ] Alle executive fields door `serializeJarvisContext()` PII scrubbing (piiKeys extended)
- [ ] `exerciseNamen` opt-in — executive context mag deze NIET automatisch consumeren
- [ ] Coach ID mag executive context niet direct kwoteren — gebruik hash of anonymized identifier
- [ ] User ID, session tokens, Supabase service role keys NOOIT in executive output

### Prompt Injection Prevention
- [ ] Executive samenvattingen als STRUCTURED DATA in prompt — nooit raw string injection
- [ ] Confidence scores zijn NUMERIC — geen text fields die manipuleerbaar zijn
- [ ] Provenance data (source, timestamp) server-generated — niet client-controllable
- [ ] AI-generated executive insights flagged met `source: "ai"` + model identifier

### Authorization
- [ ] Executive endpoints auth-gated via `getCurrentCoach()` (website) of `requireSupabaseAuth` (app)
- [ ] Coach-scoped data filtering — geen cross-coach data leakage
- [ ] Executive context mag alleen zijn eigen user's data bevatten

## PERFORMANCE CHECKS

### Database Queries
- [ ] Executive fetch gebruikt `Promise.all` batching — niet sequentiële queries
- [ ] Max 2 Supabase round-trips voor executive context generation
- [ ] Database queries gescoped met `.eq("user_id", userId)` — RLS compliance

### Caching
- [ ] Executive summary gecacht 60+ seconds (`revalidate: 60`)
- [ ] Cache invalidation via `gegenereerdOp` timestamp — stale-after policy
- [ ] No-store voor user-sensitive executive responses

### On-demand Fetching
- [ ] Executive data wordt op-verzoek opgehaald — geen polling
- [ ] Geen `setInterval`/`setTimeout` polling in executive logic
- [ ] Executive fetch gebeurt via `useEffect` → `useQuery` pattern (geen directe calls)

## MAINTAINABILITY CHECKS

### Type Safety
- [ ] Executive types via `zod.object()` of equivalent compile-time validation
- [ ] `ExecutiveSummary` schema version (`v1.0-ex`) gedefinieerd
- [ ] Type guard `isExecutiveSummary()` aanwezig + getest

### Tests
- [ ] Executive contract tests: `executive.test.ts` — 15+ test cases
- [ ] Privacy tests: executive output bevat geen PII
- [ ] Cache validation: duplicate executive calls return cached result
- [ ] Backward compatibility: executive fields optional, geen breaking changes
- [ ] AI fallback coverage: executive summary werkt zonder AI provider

### Code Quality
- [ ] Executive logic in max 3 bestanden (`executive-types.ts`, `executive.ts`, route)
- [ ] Alle public functies gedocumenteerd met JSDoc
- [ ] Geen code duplication tussen executive en bestaande JARVIS logica

## CLAUDE DELIVERABLES (Pre-Merge)

1. **Implementation Review** — Claude toont: types → data → logic → API → tests (volgorde 1-6)
2. **Contract Backward Compatibility** — aantonen via diff + test output
3. **Security Review Output** — PII scrubbed executive context example
4. **Performance Benchmark** — executief fetch < 500ms met 160 studies + user data
5. **Test Results** — `vitest run` output + coverage > 80% voor executive code
6. **Typecheck + Lint** — `tsc --noEmit` + `eslint .` → 0 errors

## GREENLIGHT CRITERIA

VOOR release approval:
✅ Alle checklist items checked en aangetoond
✅ Alle bestaande tests (184 reza-app, 44 reza-website) blijven groen
✅ Typecheck 0 errors, lint 0 errors, build succesvol
✅ Security scan: geen PII, geen innerHTML, geen auth bypass
✅ Executive output validated met type guard

STATUS: ⏳ WACHTEND OP CLAUDE IMPLEMENTATIE
