import { defineConfig } from "drizzle-kit";

/**
 * Neon/Postgres-migratieconfig — architectuurbesluit 15-08-2026, punt 1.
 * `DATABASE_URL` is alleen nodig voor `drizzle-kit push`/`studio` (live
 * verbinding); `drizzle-kit generate` (SQL-migraties genereren uit het
 * schema) werkt zonder — vandaar geen `dbCredentials`-throw hier.
 */
export default defineConfig({
  schema: "./src/lib/db/schema/index.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
