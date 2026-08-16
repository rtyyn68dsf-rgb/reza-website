# Migraties — Neon/Postgres (architectuurbesluit 15-08-2026)

`0000_cute_klaw.sql` is gegenereerd door `npm run db:generate` op basis
van `src/lib/db/schema/`. Nog niet toegepast op een live database — dat
gebeurt in een vervolgstap (zie `ACTUALITY-INFRASTRUCTURE-ARCHITECTUUR.md`
§10) zodra er een Neon-project + `DATABASE_URL` is.

## Toepassen (zodra `DATABASE_URL` gezet is)

```
npm run db:migrate
```

## Handmatige, eenmalige deploystap: append-only afdwingen op `audit_event`

Drizzle/Postgres kunnen "geen UPDATE/DELETE" niet als kolom-/tabel-
constraint uitdrukken (zie `src/lib/db/schema/actuality.ts`,
commentaar bij `auditEvents`). Voer dit **één keer**, na de eerste
migratie, rechtstreeks op de Neon-database uit — vervang
`<app_role>` door de daadwerkelijke Postgres-rol waarmee de
applicatie (niet een migratietool) verbinding maakt:

```sql
REVOKE UPDATE, DELETE ON TABLE audit_event FROM <app_role>;
```

Dit is bewust geen automatisch toegepaste migratie: de rolnaam is
omgevingsspecifiek (verschilt per Neon-project/connection-string), en
een migratie die een niet-bestaande rol probeert te revoken faalt
hard. Zie ook `src/lib/actuality/audit-log.ts`: de applicatiecode zelf
biedt sowieso al geen update/delete-methode aan — dit is de
database-laag-versie van dezelfde garantie, niet de enige laag ervan.

## Wat hier bewust niet in zit

Geen seed-data, geen migratie die de bestaande 160 studies uit
`src/data/studies.ts` overzet naar `health_record`-rijen — dat is een
eenmalige, door Roberto te autoriseren beleidsbeslissing (welke
`reviewerId`/`reviewedAt` met terugwerkende kracht), zie
`ACTUALITY-INFRASTRUCTURE-ARCHITECTUUR.md` §15.
