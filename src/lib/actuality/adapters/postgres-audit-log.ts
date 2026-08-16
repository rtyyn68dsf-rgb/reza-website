/**
 * Neon/Postgres-implementatie van `AuditLog` (architectuurbesluit
 * 15-08-2026, punt 1 en 3). Alleen INSERT/SELECT — geen update/delete-
 * methode, dezelfde garantie als `InMemoryAuditLog`, nu ook aan de
 * database-kant afgedwongen (zie drizzle/README.md voor de eenmalige
 * `REVOKE UPDATE, DELETE`-deploystap die dit ook op databaserol-niveau
 * technisch onmogelijk maakt, niet alleen "de code roept het toevallig
 * niet aan").
 *
 * `actor: string` (bv. `"user:<id>"`/`"system:<job>"`, zie
 * `actorLabel()` in ../types.ts) wordt hier uitgesplitst naar
 * `actorUserId`/`actorSystemJob` — twee kolommen i.p.v. één tekstveld,
 * zodat "wie deed dit" een echte FK-join naar `user` kan zijn i.p.v.
 * string-parsen bij elke rapportage/KPI-query (architectuurdocument
 * §11).
 */
import { desc, eq } from "drizzle-orm";
import { getDb } from "../../db/client";
import { auditEvents } from "../../db/schema/actuality";
import type { AuditLog } from "../audit-log";
import type { AuditEvent, AuditEventType, HealthRecordId } from "../types";

type AuditEventRow = typeof auditEvents.$inferSelect;

function splitActorLabel(actor: string): { actorUserId: string | null; actorSystemJob: string | null } {
  if (actor.startsWith("user:")) return { actorUserId: actor.slice("user:".length), actorSystemJob: null };
  if (actor.startsWith("system:")) return { actorUserId: null, actorSystemJob: actor.slice("system:".length) };
  // Onbekend formaat: nooit stilzwijgend negeren — liever een herkenbaar
  // "onbekend"-label in de auditlog dan een NULL/NULL-rij die niet te
  // herleiden is naar een actor.
  return { actorUserId: null, actorSystemJob: `unrecognized:${actor}` };
}

function joinActorLabel(row: Pick<AuditEventRow, "actorUserId" | "actorSystemJob">): string {
  if (row.actorUserId) return `user:${row.actorUserId}`;
  if (row.actorSystemJob) return `system:${row.actorSystemJob}`;
  return "unknown";
}

function rowToEvent(row: AuditEventRow): AuditEvent {
  return {
    id: row.id,
    recordId: row.recordId,
    eventType: row.eventType,
    actor: joinActorLabel(row),
    actorRoles: row.actorRolesSnapshot ?? [],
    occurredAt: row.occurredAt.toISOString(),
    recordVersion: row.recordVersion,
    oldValue: row.oldValue,
    newValue: row.newValue,
    reason: row.reason,
  };
}

export class PostgresAuditLog implements AuditLog {
  async append(event: Omit<AuditEvent, "id" | "occurredAt"> & { occurredAt?: string }): Promise<AuditEvent> {
    const db = getDb();
    const { actorUserId, actorSystemJob } = splitActorLabel(event.actor);

    const [row] = await db
      .insert(auditEvents)
      .values({
        recordId: event.recordId,
        eventType: event.eventType,
        actorUserId,
        actorSystemJob,
        actorRolesSnapshot: event.actorRoles,
        occurredAt: event.occurredAt ? new Date(event.occurredAt) : new Date(),
        recordVersion: event.recordVersion,
        oldValue: event.oldValue,
        newValue: event.newValue,
        reason: event.reason,
      })
      .returning();

    return rowToEvent(row);
  }

  async listForRecord(recordId: HealthRecordId): Promise<readonly AuditEvent[]> {
    const db = getDb();
    const rows = await db.select().from(auditEvents).where(eq(auditEvents.recordId, recordId)).orderBy(desc(auditEvents.occurredAt));
    return rows.map(rowToEvent);
  }

  async listByType(eventType: AuditEventType): Promise<readonly AuditEvent[]> {
    const db = getDb();
    const rows = await db.select().from(auditEvents).where(eq(auditEvents.eventType, eventType)).orderBy(desc(auditEvents.occurredAt));
    return rows.map(rowToEvent);
  }

  async all(): Promise<readonly AuditEvent[]> {
    const db = getDb();
    const rows = await db.select().from(auditEvents).orderBy(desc(auditEvents.occurredAt));
    return rows.map(rowToEvent);
  }
}
