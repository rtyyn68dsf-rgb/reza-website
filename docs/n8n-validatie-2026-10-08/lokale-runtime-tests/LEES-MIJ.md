# Lokale runtime-tests (44)

Twee scripts die de echte backend-servers van `reza_ai_solutions` lokaal starten (NODE_ENV=production, eigen poorten, geen externe kanalen) en de negatieve paden testen: opstartguard, voorstel-hash, 409, zelfgoedkeuring, notificatiestatus (ook na herstart), case-match, ISO-consent, idempotentie, opruimroute, geen statusregressie.

Gebruik: kopieer naar `scripts/` in de backend-repo, dan `npm ci && npm run build && node scripts/verify-hardening-local-a.mjs && node scripts/verify-hardening-local-b.mjs`.

Resultaat op 2026-10-09: 44/44 geslaagd op `main` 6375d7c (PR 16-22). Op PR 16 zonder consent-fix faalde alleen L15 (ontbrekende consent gold als opt-in); die fix staat inmiddels op main (PR 21). Codex heeft op main een eigen script `scripts/test-hardening-local.mjs`.
