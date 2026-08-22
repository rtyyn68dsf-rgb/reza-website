# REZA Technical Maturity Roadmap — Executive Intelligence Guardian

## 1. P0/P1 RISICOS

### Security Risks

**P0 — Database Operation zonder user_id scoping** (`reza-app/src/lib/db.ts`):
- Line 327: `verwijderSet(id)` → `delete().eq("id", id)` zonder `user_id` check. RLS is safety net, maar application-level scoping missing.
- Line 319-323: `raakSessieAan(sessionId)` → `update().eq("id", sessionId)` zonder user_id
- Line 331-337: `rondSessieAf(id)` → `update().eq("id", id)` zonder user_id
- **Impact**: Cross-user data mutation via IDOR. Coach policy (migration 20260813130000) is fallback only.
- **Fix**: Add `.eq("user_id", userId)` to delete/update operations — require userId parameter

**P0 — Coach ID in prompt injection vector** (`reza-website/src/lib/jarvis/`):
- Line 69-71 `orchestrator.ts`: `coachContextLine` injecteert `coachId` direct in prompt string
- **Impact**: Prompt injection via auth header spoof (next-auth/x-coach-id headers)
- **Fix**: Sanitize coachId via regex (`^[a-f0-9-]{36}$` UUID pattern) before injection

**P1 — PII scrubbing incompleteness** (`reza-app/src/lib/jarvis-contract.ts`):
- Line 299 `piiKeys`: `["name", "email", "geboortedatum", "medical", "diagnosis", "phone"]`
- **Missing**: `"coachId"`, `"userId"`, `"session_id"`, `"created_at"` → executive context mag deze contain
- **Fix**: Extend piiKeys list in `serializeJarvisContext()`

**P1 — Unsanitized AI provider responses** (`reza-website/src/app/api/jarvis/route.ts`):
- Line 295: `const answer = data.choices?.[0]?.message?.content ?? ""` → directly returned to client
- **Impact**: Potential prompt injection from compromised AI provider → XSS via markdown
- **Fix**: Sanitize AI output before including in response

### Data Exposure Risks
**P1 — Cross-project data leakage**:
- `reza-website` and `reza-app` shared user ID format (UUIDs) → executive context cross-reference risk
- **Mitigation**: Explicit per-project context isolation in executive layer

---

## 2. TECHNICAL SCHULD BLOKKEREND VOOR 50% APP VOLWAARENDOM

### Health App (reza-app) — Blockers

| Debt | Impact | Volwassenheid |
|------|--------|---------------|
| `db.ts` delete/update zonder user_id | Security P0 → blokkeert production certificering | -15% security score |
| `import.server.ts` 296 lines | Complexe business logic → hard te testen | -10% maintainability |
| `progress.ts` 765 lines | Monolith engine → single points of failure | -8% code quality |
| Geen integration tests voor offline sync | PWA offline-first → reliability | -10% reliability |
| `jarvis-contract.ts` exerciseNamen opt-in | Cross-user data exposure risk | -5% privacy |

### Legal App (reza-legal-app) — Coverage Gaps
- `search.ts` + `kennisbank.ts`: 0 tests → knowledge base critical path → security risk

### Health Website (reza-website) — Performance
- `studies.ts` (83KB) + `studies100.ts` (211KB): Full static import → bundle bloat
- **Impact**: Slow initial page load → poor SEO/lighthouse → conversion impact

---

## 3. SECURITY/COMPLIANCE VERBETERINGEN — MAX IMPACT

### Top 5 Security Fixes (ranked by impact/speed)

1. **user_id scoping in db.ts mutations** (P0)
   - Files: `reza-app/src/lib/db.ts` lines 319, 327, 331
   - Impact: Eliminates IDOR → production certificering unlocked
   - Time: 2 hours

2. **AI output sanitization in route.ts** (P1)
   - Files: `reza-website/src/app/api/jarvis/route.ts` line 295
   - Impact: Prevents XSS from compromised provider → auth bypass prevention
   - Time: 1 hour

3. **PII scrubbing list extension** (P1)
   - Files: `reza-app/src/lib/jarvis-contract.ts` piiKeys
   - Impact: Executive context privacy compliance
   - Time: 30 minutes

4. **CoachId prompt injection sanitization** (P1)
   - Files: `reza-website/src/lib/jarvis/orchestrator.ts` line 69
   - Impact: Prevents prompt injection via auth headers
   - Time: 1 hour

5. **Test coverage for legal-app search** (P1)
   - Files: `reza-legal-app/src/lib/search.test.ts`
   - Impact: Knowledge base reliability → trust scoring
   - Time: 3 hours

---

## 4. ARCHITECTUURKEUZEN DIE NU VASTGELEGD MOETEN WOREN

### Critical Decisions Before Growth

1. **Executive context data flow pattern**
   ```
   Choice A: Server-side synthesis → single API call returns executive summary
   Choice B: Client-side composition → client fetches component parts + assembles
   DECISION: A (server-side) — eliminates client-side PII risk
   ```

2. **Cross-project identity model**
   ```
   Choice A: Shared UUID across all projects (user_id consistent)
   Choice B: Project-scoped identifiers (UUID per project)
   DECISION: B — prevents accidental cross-project correlation in executive context
   ```

3. **Agent capability expression model**
   ```
   Choice A: Explicit capabilities array (skills-based)
   Choice B: Implicit via task queue behavior
   DECISION: A — deterministic capability matching in executive router
   ```

4. **Executive confidence propagation**
   ```
   Choice A: Confidence calculated in intelligence layer → propagated to executive
   Choice B: Executive layer re-calculates confidence independently
   DECISION: A — single source of truth, avoids conflicting confidence scores
   ```

5. **Knowledge layer versioning**
   ```
   Choice A: Library version via LIBRARY_LAST_UPDATED timestamp
   Choice B: Git commit hash + content hash
   DECISION: B — deterministic, auditable via provenance chain
   ```

---

## 5. CLAUDE RELEASE CHECKLIST

Per feature implementatie:

### ✓ Critical Validation
- [ ] `tsc --noEmit` — 0 errors
- [ ] `eslint .` — 0 errors
- [ ] `vitest run` — 100% pass (bestaande + nieuwe tests)
- [ ] Build: `next build` / `vite build` — succesvol

### ✓ Security Gate
- [ ] Geen `innerHTML`, `dangerouslySetInnerHTML`, `eval()` in executive code
- [ ] Alle db mutations hebben `user_id` scoping (geen raw `.eq("id")`)
- [ ] AI provider responses sanitized before client response
- [ ] PII scrubbing: piiKeys list extended met executive context fields
- [ ] CoachId prompt injection prevention (UUID validation)

### ✓ Architecture Compliance
- [ ] contractVersie blijft `"1.0"` — executive fields optioneel
- [ ] Nieuwe types in eigen files (`executive-types.ts`)
- [ ] 4-layer structuur getoond: Data → Intelligence → Orchestration → API
- [ ] Geen breaking changes aan `generateJarvisResponse` signature

### ✓ Privacy & Provenance
- [ ] Executive output heeft `provenance: {source, basis, confidence, timestamp}`
- [ ] Confidence scores: 0-1 numeric, calculation-derived, niet AI-generated
- [ ] Geen raw user data in prompts (all via buildCitationsContext pattern)

### ✓ Design Compliance
- [ ] Executive layer is API-only — geen nieuwe UI dashboards
- [ ] Alle executive data via bestaande ChatWidget of server components
- [ ] Geen scope creep — executive layer consumeert bestaande JARVIS data
