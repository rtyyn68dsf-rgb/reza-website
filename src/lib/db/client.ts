/**
 * Neon/Postgres-verbinding — architectuurbesluit 15-08-2026, punt 1.
 * Lazy: `getDb()` gooit pas een fout bij daadwerkelijk gebruik zonder
 * `DATABASE_URL`, nooit bij module-import. Dat is bewust: Next.js
 * importeert modules tijdens `next build` voor statische analyse, en
 * dit project bouwt op dit moment zonder database (zie
 * ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md §10) — een import-time throw
 * zou de bestaande, groene `next build` breken voor de rest van de
 * (puur statische) site.
 */
import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cached: NeonHttpDatabase<typeof schema> | null = null;

export function getDb(): NeonHttpDatabase<typeof schema> {
  if (cached) return cached;

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL ontbreekt. Zie .env.example en ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md §10 (Neon/Postgres) — " +
        "dit is dezelfde 'functioneel klaar, wacht op configuratie'-situatie als eerder bij ZOHO_SMTP_* (zie REZA-website-productieklaar-audit.md).",
    );
  }

  const sql = neon(url);
  cached = drizzle(sql, { schema });
  return cached;
}
