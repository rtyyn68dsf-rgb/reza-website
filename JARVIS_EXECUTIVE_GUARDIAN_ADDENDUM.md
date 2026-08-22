# HERMES TECHNICAL EXECUTION GUARDRAILS

## 1. CRITICAL RULES — NIEUWBREKEN MAG NIET

### A. Bestaande architectuur per onderdeel

**JARVIS Executive Intelligence Layer**:
- Raakt: `reza-website/src/lib/jarvis/` (L1-L4) + `reza-app/src/lib/jarvis/` (contract)
- Magnen intact: `jarvis-contract.ts` contractVersie "1.0", `generateJarvisResponse()` signature, `matchAndRank()` output shape

**Legal Website Provenance**:
- Raakt: `reza-legal/src/lib/seo.ts`, `reza-legal/src/app/**/page.tsx`, `reza-legal/src/components/seo/JsonLd.tsx`
- Magnen intact: `REZA_LEGAL_SCHEMA` constants, `generateSchemaGraph()` @graph pattern

**Legal App Audit Trail**:
- Raakt: `reza-legal-app/src/lib/search.ts`, `reza-legal-app/src/data/kennisbank.ts`
- Magnen intact: `SearchResult` interface, `searchRecords()` function signature

**Health App Evidence Coaching**:
- Raakt: `reza-app/src/lib/progress.ts`, `reza-app/src/lib/jarvis-contract.ts`, `reza-app/src/lib/db.ts`
- Magnen intact: `AggregateProgress` type, `buildJarvisContext()` output shape, user_id scoping in db.ts

**Health Website Methodology**:
- Raakt: `reza-website/src/data/studies.ts`, `reza-website/src/lib/jarvis/intelligence.ts`, `reza-website/src/lib/seo.ts`
- Magnen intact: `Study` interface, `searchStudies()` ranking logic, `LIBRARY_LAST_UPDATED` timestamp

### B. Waarschijnlijk gewijzigde bestanden per feature

| Feature | Nieuwe/modified files | Critical files |
|---------|----------------------|----------------|
| Executive Intelligence | `executive-context.ts` (new), `orchestrator.ts` (extend), `route.ts` (extend) | `jarvis-contract.ts`, `client.ts`, `index.ts` |
| Legal Provenance | `seo.ts` (extend), per-page `page.tsx` | `REZA_LEGAL_SCHEMA`, `generateSchemaGraph()` |
| Legal Audit Trail | `search.ts` (extend), `kennisbank.ts` (audit fields) | `SearchResult` interface |
| Evidence Coaching | `progress.ts` (extend), `jarvis-contract.ts` (extend) | `AggregateProgress`, `isJarvisProgressContext` |
| Website Methodology | `studies.ts` (provenance fields), `seo.ts` (methodology schema) | `Study` interface, `LIBRARY_LAST_UPDATED` |

### C. Identificeerde risico's

**CRITICAL risico's:**
1. `isJarvisProgressContext` type guard breekt bij executive fields → contractVersie check moet blijven "1.0"
2. `serializeJarvisContext()` PII scrubbing list wordt niet extended → executive fields met UUID/email leak
3. `generateSchemaGraph()` JsonLd structure verandert → SEO ranking impact
4. `searchRecords()` interface breaht → legal-app frontpage broken
5. `AggregateProgress` type modificaties → progress.test.ts (61 tests) breken

**HIGH risico's:**
1. Executive context injection via AI-output → prompt injection risk
2. Provenance timestamps op client gegenereerd → spoofable
3. Confidence scores hardcoded in frontend → manipulated by AI-hallucinations

### D. Breaking change preventie

```typescript
// RULE 1: contractVersie blijft "1.0"
export interface JarvisProgressContext {
  contractVersie: "1.0"; // → NIEUW: executiveContext?: ExecutiveSummary | null
  metadata: JarvisMetadata;
  // ... existing fields unchanged
  executiveContext?: ExecutiveSummary | null; // NEW: optional extension
}

// RULE 2: Type guard blijft backward compatible
export function isJarvisProgressContext(obj: unknown): obj is JarvisProgressContext {
  // contractVersie check blijft "1.0"
  // executiveContext blijft optional
}

// RULE 3: serializeJarvisContext PII scrubbing extended
const piiKeys = ["name", "email", "geboortedatum", "medical", "diagnosis", "phone",
                 "coachId", "userId", "session_id", "created_at", // NEW executive fields
                 "confidenceBasis"]; // NEW confidence metadata
```

---

## 2. IMPLEMENTATIE VOLGORDE

### Stap 1: Pure types/interfaces
**Waarom eerst:** TypeScript compiler validateert de volledige dependency tree. Types definiëren is 0 runtime impact. Type check faalt als consumers niet kunnen builden.
**Niet tegelijkertijd mag:** Business logic, API changes. Types zijn pure declarations — geen imports van runtime code.

### Stap 2: Backend/data layer
**Waarom eerst:** Types extenden naar storage layer. Executive data fetchers hebben contract nodig. Auth/RLS policies moeten bestaan vóór frontend consumers.
**Niet tegelijkertijd mag:** Frontend components (geen consumers van nieuwe backend types), UI tests (geen data model).

### Stap 3: Business logic
**Waarom eerst:** Business rules (confidence scoring, provenance validation, audit trail generation) zijn pure functions — los van I/O. Business logic validateert de types uit stap 1.
**Niet tegelijkertijd mag:** API contract changes (business logic outputs consumer van API shape), client-side rendering (business logic not consumed).

### Stap 4: API contracten
**Waarom tegen:** API shape is de boundary tussen backend en frontend. Contracten definiëren wat de client kan expecten. Versioning (v1 → v2) gebeurt hier.
**Niet tegelijkertijd mag:** Frontend implementatie (geen API om tegen te compileren), fullstack tests (geen contract om te consumeren).

### Stap 5: Frontend
**Waarom tegen:** Frontend is de consumer van API contracten. Components zijn pure presentatie — geen business logic. Type-safe consumers of API response types.
**Niet tegelijkertijd mag:** Backend data fetch (geen frontend om response te consumeren), integration tests (geen UI).

### Stap 6: Tests/release
**Waarom vast:** Testen valideren de volledige chain — types → data → business → API → frontend. Release checklist is de finale validation gate.
**Niet tegelijkertijd mag:** Implementatie wijzigingen (breekt test invariants), production deploy (geen validation).

---

## 3. SECURITY GUARDRAILS

### VERBODEN ACTIES (Claude mag NIET):

**PII exposure:**
- ❌ Executive context mag gebruikersnamen, e-mails, UUIDs, of medical data bevatten
- ❌ Confidence scores mogen geen PII-implied data bevatten (bv. user-specific baselines)
- ❌ Provenance data mag user-identifiers direct kwoteren (gebruik `generatedAt` + `source` + `confidence` pattern)
- ❌ AI-output mogen geen user context strings direct injecteren in prompts

**Authentication:**
- ❌ Executive endpoints zonder `requireSupabaseAuth` of equivalent auth
- ❌ Client-side auth state voor executive context fetch (moet server-side zijn)
- ❌ Auth bypass via query params, headers injection, of URL paths

**AI output safety:**
- ❌ AI-generated content mag niet zonder sanitization gepost worden (markdown injection → XSS)
- ❌ Confidence scores mogen NIET door AI worden gegenereerd — alleen door berekeningen (rSquared, match scores)
- ❌ Provenance sources mag AI niet fabriceren — server-side enforced

**Audit trail integrity:**
- ❌ Audit entries mogen niet client-side worden gecomposeerd
- ❌ Timestamps mogen niet via `new Date()` op client worden gegenereerd
- ❌ Confidence basis mag niet overridebare string zijn

**MUST rules (Claude moet WEL):**
- ✅ Alle executive API endpoints auth-gated via `requireSupabaseAuth`
- ✅ Executive context door `serializeJarvisContext()` PII scrubbing (piiKeys extended)
- ✅ Provenance fields: `{source: "rule", timestamp: ISO, confidence: 0.X, basis: "rSquared"}`
- ✅ AI-output escaped via `markdownToHtml()` + DOMPurify equivalent
- ✅ Confidence scores afkomstig uit `progress.ts` berekeningen (rSquared > 0.5 = high confidence)
- ✅ Timestamp gegenereerd via server `new Date().toISOString()`
- ✅ Type guard `isJarvisProgressContext` validateert executive fields

---

## 4. RELEASE CHECKLIST

Per wijziging — ALLE checks moeten slagen:

### Critical Checks (blokkers)
- ✅ `npx tsc --noEmit` → 0 errors
- ✅ `npx eslint .` → 0 errors, 0 warnings
- ✅ `npx vitest run` → alle tests groen (bestaande + nieuwe)
- ✅ `npx vite build` / `npx next build` → succesvol
- ✅ `serializeJarvisContext()` PII scrubbing test → geen executive PII in output
- ✅ `isJarvisProgressContext` type guard → accepteert executive context, reject invalid

### Security Checks
- ✅ Geen `innerHTML` in nieuwe executive componenten
- ✅ Alle API endpoints auth-gated (geen public executive endpoints)
- ✅ Confidence scores: server-side calculated, niet AI-generated
- ✅ Provenance: source + timestamp + confidence mandatory in output

### Contract Checks
- ✅ `contractVersie` blijft "1.0"
- ✅ Bestaande `generateJarvisResponse()` consumeren zonder signature change
- ✅ Bestaande `matchAndRank()` output shape unchanged
- ✅ Bestaande `SearchResult` interface extended niet met breaking fields

### Backward Compatibility
- ✅ Bestaande tests (184+ reza-app, 44+ reza-website) blijven groen
- ✅ Bestaande API responses consumeren frontend zonder breaking change
- ✅ Executive fields optioneel (`?:` of `| null`)
