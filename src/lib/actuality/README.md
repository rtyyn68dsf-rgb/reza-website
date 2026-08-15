# REZA Health Actuality Infrastructure — kernlogica (fase 2, start)

Implementatie van `ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md` §3-10:
datamodel (`types.ts`), statusmachine (`state-machine.ts`), append-only
auditlog (`audit-log.ts`), review-/verouderingslaag
(`review-schedule.ts`) en een repository-abstractie met in-memory
referentie-implementatie (`repository.ts`).

## Waarom dit (nog) niet aan de site hangt

Deze module is **bewust niet gekoppeld** aan een route, pagina of API
in `src/app/`. Twee redenen, beide uit het architectuurdocument:

1. **§10 — persistence is nog niet gekozen.** De `InMemoryRecordRepository`
   hier is een referentie-implementatie voor tests/ontwikkeling, geen
   productieklare opslag (niets overleeft een process-restart).
2. **§15 — er bestaat nog geen rolmodel/auth in deze repository.** De
   statusmachine handhaaft `allowedRoles` per transitie
   (`state-machine.ts`), maar niets in de huidige codebase kan een
   `actorRole: "reviewer" | "publisher"` betrouwbaar vaststellen. Een
   UI die deze module aanroept zonder echte authenticatie zou het
   "geen record zonder menselijke approval naar PUBLISHED"-contract in
   naam handhaven maar niet in werkelijkheid — dat is erger dan de
   functionaliteit nog niet aanbieden.

Zodra beide randvoorwaarden zijn ingevuld (fase 2/3 van het
architectuurdocument), is deze module de basis voor de beheerworkflow —
niet iets dat dan opnieuw ontworpen hoeft te worden.

## Gebruik (voorbeeld, voor tests)

```ts
import {
  InMemoryAuditLog,
  InMemoryRecordRepository,
  transition,
  calculateNewUntil,
} from "@/lib/actuality";

const repo = new InMemoryRecordRepository();
const auditLog = new InMemoryAuditLog();

// ... record aanmaken, door de statusmachine leiden, bij elke
// geslaagde transitie zowel repo.save(next.record) als
// auditLog.append({...}) aanroepen — de twee zijn bewust losse
// aanroepen, geen impliciete side effect van transition() zelf, zodat
// een aanroeper nooit kan "vergeten" dat auditing verplicht is.
```

## Wat hier expliciet niet in zit

- Geen database-adapter (Postgres/Neon/Notion) — §10.
- Geen auth/rollen-implementatie — §15.
- Geen jobs/scheduler-koppeling — §9 (wel de bouwstenen:
  `calculateNextReviewAt`, `isRecheckRequired`).
- Geen Notion-sync — §12.
- Geen migratie van de bestaande 160 studies uit `src/data/studies.ts`
  — dat is een eenmalige, door Roberto te autoriseren beleidsbeslissing
  (welke `reviewerId`/`reviewedAt` met terugwerkende kracht), zie §15.
