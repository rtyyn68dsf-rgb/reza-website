# REZA Health Actuality Infrastructure — kernlogica + persistence (fase 2)

Implementatie van `ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md` §3-10:
datamodel (`types.ts`), permission-based statusmachine
(`state-machine.ts`, zie `src/lib/auth/roles.ts` voor het RBAC-model),
append-only auditlog (`audit-log.ts`), review-/verouderingslaag
(`review-schedule.ts`), een repository-abstractie
(`repository.ts`) — elk met zowel een in-memory referentie-
implementatie als een Neon/Postgres-implementatie
(`adapters/postgres-repository.ts`, `adapters/postgres-audit-log.ts`).

## Waarom dit (nog) niet aan de site hangt

Deze module is **bewust niet gekoppeld** aan een route, pagina of API
in `src/app/`. Twee redenen — beide nu *uitvoeringsvragen*, geen
ontwerpvragen meer (zie architectuurdocument §15):

1. **Geen live database.** Neon/Postgres is gekozen (§10) en het
   schema/de migratie/de adapters bestaan (`src/lib/db/`,
   `drizzle/0000_cute_klaw.sql`), maar er is nog geen echt Neon-project
   en dus geen `DATABASE_URL`. `getDb()` (`src/lib/db/client.ts`) gooit
   pas een fout bij daadwerkelijk gebruik, nooit bij de build — zie de
   gated integratietests in `adapters/__tests__/`.
2. **Geen live identity/auth.** Auth.js is gekozen (§10a, individuele
   accounts + RBAC) met een concreet stappenplan, maar nog niet
   geïnstalleerd/bedraad — er is geen `AUTH_SECRET`, geen werkende
   sessie om end-to-end te testen. Zonder dat kan niets een
   `Actor { kind: "user", ... }` betrouwbaar vaststellen. Een UI die
   deze module aanroept zonder echte authenticatie zou het "geen
   record zonder menselijke approval naar PUBLISHED"-contract in naam
   handhaven maar niet in werkelijkheid — dat is erger dan de
   functionaliteit nog niet aanbieden.

Zodra beide zijn ingevuld (concrete stappen: §10a in het
architectuurdocument), is deze module de basis voor de beheerworkflow —
niet iets dat dan opnieuw ontworpen hoeft te worden.

## Gebruik (voorbeeld — in-memory, voor tests/lokale ontwikkeling)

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
// geslaagde transitie zowel await repo.save(next.record) als
// await auditLog.append({...}) aanroepen — de twee zijn bewust losse
// aanroepen, geen impliciete side effect van transition() zelf, zodat
// een aanroeper nooit kan "vergeten" dat auditing verplicht is.
```

Met een echte database: vervang `InMemoryRecordRepository`/
`InMemoryAuditLog` door `PostgresRecordRepository`/`PostgresAuditLog`
(`./adapters/`) — verder identieke code, dezelfde interfaces.

## Wat hier expliciet niet in zit

- Geen live Neon-verbinding (geen `DATABASE_URL` in deze sessie) — zie
  architectuurdocument §15.
- Geen Auth.js-installatie/-bedrading — zie §10a voor het stappenplan.
- Geen jobs/scheduler-koppeling — §9 (wel de bouwstenen:
  `calculateNextReviewAt`, `isRecheckRequired`).
- Geen Notion-sync — §12.
- Geen migratie van de bestaande 160 studies uit `src/data/studies.ts`
  — dat is een eenmalige, door Roberto te autoriseren beleidsbeslissing
  (welke `reviewerId`/`reviewedAt` met terugwerkende kracht), zie §15.
- Geen AI-provider-implementatie — alleen het scheidingscontract
  (`src/lib/ai/evidence-assist.ts`).
