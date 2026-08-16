/**
 * Integratietests tegen een echte Neon/Postgres-database — bewust
 * `describe.skipIf` op het ontbreken van `DATABASE_URL` i.p.v.
 * verplicht: dit project heeft nog geen Neon-project (zie
 * ACTUALITY-INFRASTRUCTURE-ARCHITECTUUR.md §10), dus `npm test` moet
 * hier en nu groen blijven zonder live database. Zodra `DATABASE_URL`
 * gezet is (lokaal of in CI) en de migratie is toegepast
 * (`npm run db:migrate`), lopen deze tests automatisch mee.
 */
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { PostgresRecordRepository } from "../postgres-repository";
import { PostgresAuditLog } from "../postgres-audit-log";
import { makeRecord } from "../../__tests__/test-helpers";

describe.skipIf(!process.env.DATABASE_URL)("PostgresRecordRepository (integratie)", () => {
  const repo = new PostgresRecordRepository();
  const testId = `itest_${randomUUID()}`;

  afterAll(async () => {
    // Geen delete-helper in de Repository-interface (bewust minimaal, zie
    // repository.ts) — opruimen via een losse query is hier acceptabel
    // omdat het test-only code is, geen productiepad.
    const { getDb } = await import("../../../db/client");
    const { healthRecords } = await import("../../../db/schema/actuality");
    const { eq } = await import("drizzle-orm");
    await getDb().delete(healthRecords).where(eq(healthRecords.id, testId));
  });

  it("slaat een record op en haalt het weer op (roundtrip)", async () => {
    const record = makeRecord({ id: testId, title: "Integratietest-record" });
    await repo.save(record);

    const fetched = await repo.get(testId);
    expect(fetched?.title).toBe("Integratietest-record");
    expect(fetched?.status).toBe("FOUND");
  });

  it("filtert list() op status tegen de echte database", async () => {
    const results = await repo.list({ status: "FOUND" });
    expect(results.some((r) => r.id === testId)).toBe(true);
  });
});

describe.skipIf(!process.env.DATABASE_URL)("PostgresAuditLog (integratie)", () => {
  it("append-only: schrijft een event weg en leest het terug met recordVersion/actorRoles intact", async () => {
    const log = new PostgresAuditLog();
    const recordId = `itest_${randomUUID()}`;
    const event = await log.append({
      recordId,
      eventType: "created",
      actor: "system:daily-scan",
      actorRoles: [],
      recordVersion: 1,
      oldValue: null,
      newValue: "FOUND",
      reason: null,
    });

    const stored = await log.listForRecord(recordId);
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({ id: event.id, actor: "system:daily-scan", recordVersion: 1 });
  });
});
