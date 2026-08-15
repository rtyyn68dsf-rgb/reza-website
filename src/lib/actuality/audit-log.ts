/**
 * Append-only auditlog — architectuurdocument §6. Nooit UPDATE/DELETE:
 * de interface biedt bewust geen enkele mutatie- of verwijdermethode aan.
 */
import type { AuditEvent, AuditEventType, HealthRecordId } from "./types";

export interface AuditLog {
  append(event: Omit<AuditEvent, "id" | "occurredAt"> & { occurredAt?: string }): AuditEvent;
  listForRecord(recordId: HealthRecordId): readonly AuditEvent[];
  listByType(eventType: AuditEventType): readonly AuditEvent[];
  all(): readonly AuditEvent[];
}

let counter = 0;
/** Simpele, herkenbare ID-generator voor deze in-memory referentie-implementatie — bij een echte database vervangen door ULID/UUID (zie architectuurdocument §3). */
function nextId(): string {
  counter += 1;
  return `audit_${Date.now()}_${counter}`;
}

/**
 * In-memory referentie-implementatie. Bedoeld als swap-bare adapter:
 * een database-backed implementatie van dezelfde `AuditLog`-interface
 * (bv. een append-only Postgres-tabel) vervangt dit 1-op-1 zonder dat
 * state-machine.ts of enige aanroeper hoeft te wijzigen.
 */
export class InMemoryAuditLog implements AuditLog {
  private events: AuditEvent[] = [];

  append(event: Omit<AuditEvent, "id" | "occurredAt"> & { occurredAt?: string }): AuditEvent {
    const full: AuditEvent = {
      ...event,
      id: nextId(),
      occurredAt: event.occurredAt ?? new Date().toISOString(),
    };
    // Bevriezen i.p.v. alleen niet-exposen van een update-methode: voorkomt
    // ook per ongeluk direct muteren van een teruggegeven event-object.
    this.events.push(Object.freeze(full));
    return full;
  }

  listForRecord(recordId: HealthRecordId): readonly AuditEvent[] {
    return this.events.filter((e) => e.recordId === recordId);
  }

  listByType(eventType: AuditEventType): readonly AuditEvent[] {
    return this.events.filter((e) => e.eventType === eventType);
  }

  all(): readonly AuditEvent[] {
    return [...this.events];
  }
}
