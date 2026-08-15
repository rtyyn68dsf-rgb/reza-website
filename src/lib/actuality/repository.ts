/**
 * Repository-abstractie — architectuurdocument §10. De keuze tussen
 * serverless Postgres/Neon, een losstaande backend-service of een
 * tijdelijke Notion-bron is bewust nog niet gemaakt. Elke toekomstige
 * keuze implementeert deze zelfde `Repository<HealthUpdateRecord>`-
 * interface; niets in state-machine.ts of audit-log.ts hoeft dan te
 * wijzigen.
 */
import type { HealthRecordId, HealthUpdateRecord, RecordStatus } from "./types";

export interface RecordFilter {
  status?: RecordStatus;
  /** true = alleen records waarvan nextReviewAt <= referenceDate. */
  recheckDue?: { referenceDate: string };
}

export interface Repository<T> {
  get(id: HealthRecordId): T | null;
  save(record: T): void;
  list(filter?: RecordFilter): T[];
}

/** In-memory referentie-implementatie — voor tests en lokale ontwikkeling, niet voor productie (geen persistentie tussen processen). */
export class InMemoryRecordRepository implements Repository<HealthUpdateRecord> {
  private records = new Map<HealthRecordId, HealthUpdateRecord>();

  get(id: HealthRecordId): HealthUpdateRecord | null {
    return this.records.get(id) ?? null;
  }

  save(record: HealthUpdateRecord): void {
    this.records.set(record.id, record);
  }

  list(filter?: RecordFilter): HealthUpdateRecord[] {
    let results = [...this.records.values()];
    if (filter?.status) {
      results = results.filter((r) => r.status === filter.status);
    }
    if (filter?.recheckDue) {
      const { referenceDate } = filter.recheckDue;
      results = results.filter((r) => r.nextReviewAt !== null && r.nextReviewAt <= referenceDate);
    }
    return results;
  }
}

/**
 * Query-laag-regel uit architectuurdocument §7: alleen deze drie
 * statussen mogen ooit aan een publieke query blootgesteld worden. Dit
 * is bewust een losse, expliciet aan te roepen helper i.p.v. impliciet
 * gedrag van `list()` — een publieke pagina moet deze regel zichtbaar
 * toepassen, niet stilzwijgend op een default vertrouwen.
 */
const PUBLICLY_VISIBLE_STATUSES: RecordStatus[] = ["PUBLISHED", "MONITORING", "CORRECTED"];

export function isPubliclyVisible(record: HealthUpdateRecord): boolean {
  return PUBLICLY_VISIBLE_STATUSES.includes(record.status);
}
