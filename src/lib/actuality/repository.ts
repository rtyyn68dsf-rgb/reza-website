/**
 * Repository-abstractie — architectuurdocument §10 (besluit 15-08-2026:
 * Neon/Postgres). Async: een echte database-adapter is per definitie
 * I/O, dus de interface belooft dat nu expliciet i.p.v. een synchrone
 * vorm die alleen een in-memory implementatie eerlijk kan waarmaken.
 * Niets buiten deze module riep de synchrone vorm ooit aan (state-
 * machine.ts blijft bewust pure/sync, zie transition() aldaar), dus
 * deze wijziging heeft geen blast radius buiten repository.ts/de
 * adapters/de tests.
 */
import type { HealthRecordId, HealthUpdateRecord, RecordStatus } from "./types";

export interface RecordFilter {
  status?: RecordStatus;
  /** true = alleen records waarvan nextReviewAt <= referenceDate. */
  recheckDue?: { referenceDate: string };
}

export interface Repository<T> {
  get(id: HealthRecordId): Promise<T | null>;
  save(record: T): Promise<void>;
  list(filter?: RecordFilter): Promise<T[]>;
}

/** In-memory referentie-implementatie — voor tests en lokale ontwikkeling, niet voor productie (geen persistentie tussen processen). */
export class InMemoryRecordRepository implements Repository<HealthUpdateRecord> {
  private records = new Map<HealthRecordId, HealthUpdateRecord>();

  async get(id: HealthRecordId): Promise<HealthUpdateRecord | null> {
    return this.records.get(id) ?? null;
  }

  async save(record: HealthUpdateRecord): Promise<void> {
    this.records.set(record.id, record);
  }

  async list(filter?: RecordFilter): Promise<HealthUpdateRecord[]> {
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
