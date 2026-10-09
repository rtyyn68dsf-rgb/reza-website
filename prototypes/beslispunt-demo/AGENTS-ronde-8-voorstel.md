# Voorstel: blok "Ronde 8" voor AGENTS.md (reza_ai_solutions)

Besloten door Roberto op 2026-10-09: Antigravity, OpenCode en Hermes zijn niet actief. Claude Code en Codex hebben volledige autonomie. Beslissen kan ook via het web, door dezelfde poort als Telegram. Discord wordt uitgefaseerd.

```
## Ronde 8 — bezetting en pad-eigendom (9 oktober 2026)

Actief: Claude Code en Codex. Antigravity, OpenCode en Hermes zijn niet actief; hun eigendom in de tabel
hierboven vervalt en gaat over zoals hieronder. Dit blok gaat voor bij strijdigheid.

Claude Code (UI, demo, product):
  apps/desk/**                 gedeelde interface "Beslispunt" (packs, schermen, fixtures)
  apps/*/ui/                   legacy dashboards: alleen vervangen door een doorverwijzing, daarna verwijderen
  apps/cockpit/public/**       tijdelijk, tot de Discord-cockpit is uitgefaseerd
  docs/product/**, docs/demo/**

Codex (backend, contract, n8n, CI):
  apps/desk-api/**             BFF: auth, aggregatie, nooit webhook-sleutels naar de browser
  apps/{clientflow,commerceflow,schedulerflow,serviceflow}/ (behalve ui/)
  src/**                       inclusief src/foundation/, src/products/, src/scheduler-flow/, src/channels/
  docs/contracts/**, docs/n8n/**, .github/**, deploy/**, scripts/**, package.json, AGENTS.md

Gedeelde poort: de beslissing via Telegram en via het web gaat door dezelfde controle
(ld_authorize_reviewer, voorstel-hash, één beslissing per voorstel, tweede klik 409).
Discord (apps/cockpit, src/channels/discord, workflows 16 en 22) wordt uitgefaseerd; geen nieuwe features.

Contract eerst: Codex publiceert docs/contracts/desk-api-v1.md met fixtures in docs/contracts/fixtures/;
Claude Code bouwt de UI daartegen. Wijzigingen via CONTRACT-VERZOEKEN.md.
Branches: claude/desk-<datum> en codex/desk-api-<datum>; eigen worktrees; niets naar main zonder Roberto.
```
