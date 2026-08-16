/**
 * Neon/Postgres-implementatie van `Repository<HealthUpdateRecord>`
 * (architectuurbesluit 15-08-2026, punt 1). Swap-in voor
 * `InMemoryRecordRepository` — niets in state-machine.ts of een
 * toekomstige beheer-UI hoeft te weten welke implementatie actief is.
 *
 * Enige noemenswaardige vertaalstap: `HealthUpdateRecord.reviewerId` is
 * in de domeinlaag een leesbaar actor-label (`"user:<id>"`, zie
 * `actorLabel()` in ../types.ts), terwijl de database een echte FK naar
 * `user.id` heeft (`healthRecords.reviewerId`) — zie `toDomainReviewerId`/
 * `toDbReviewerId` hieronder.
 */
import { and, eq, lte } from "drizzle-orm";
import { getDb } from "../../db/client";
import { healthRecords } from "../../db/schema/actuality";
import type { Repository, RecordFilter } from "../repository";
import type { HealthUpdateRecord } from "../types";

type HealthRecordRow = typeof healthRecords.$inferSelect;

function toDomainReviewerId(dbUserId: string | null): string | null {
  return dbUserId ? `user:${dbUserId}` : null;
}

/** Alleen een `"user:<id>"`-label heeft een DB-tegenhanger — een system-actor kan nooit reviewerId zetten (zie state-machine.ts, `publish:execute` zit niet in SYSTEM_PERMISSIONS), dus dit pad is defensief, geen verwacht geval. */
function toDbReviewerId(domainReviewerId: string | null): string | null {
  if (!domainReviewerId) return null;
  return domainReviewerId.startsWith("user:") ? domainReviewerId.slice("user:".length) : null;
}

function rowToRecord(row: HealthRecordRow): HealthUpdateRecord {
  return {
    id: row.id,
    domain: "health",
    title: row.title,
    type: row.type,
    topic: row.topic,
    sourceName: row.sourceName,
    sourceUrl: row.sourceUrl,
    sourcePublicationDate: row.sourcePublicationDate,
    discoveredAt: row.discoveredAt.toISOString(),
    sourceVerificationStatus: row.sourceVerificationStatus,
    evidenceClass: row.evidenceClass,
    evidenceScore: row.evidenceScore,
    evidenceSubcriteria: row.evidenceSubcriteria ?? {},
    relevanceScore: row.relevanceScore,
    summary: row.summary,
    practicalMeaning: row.practicalMeaning,
    targetAudience: row.targetAudience,
    practicalConsequence: row.practicalConsequence,
    rezaAnalysis: row.rezaAnalysis,
    limitations: row.limitations,
    conflictOfInterest: row.conflictOfInterest,
    status: row.status,
    reviewerId: toDomainReviewerId(row.reviewerId),
    reviewedAt: row.reviewedAt?.toISOString() ?? null,
    publishedAt: row.publishedAt?.toISOString() ?? null,
    lastCheckedAt: row.lastCheckedAt?.toISOString() ?? null,
    nextReviewAt: row.nextReviewAt,
    newUntil: row.newUntil,
    // correctionHistory leeft in een eigen tabel (content_correction, zie schema/actuality.ts)
    // — deze adapter levert hem hier bewust leeg; een aparte
    // `listCorrectionsForRecord()`-query (nog te schrijven bij de
    // beheer-UI, fase 3) vult 'm voor wie de volledige historie nodig
    // heeft. Voorkomt een N+1-query bij elke gewone `get()`/`list()`.
    correctionHistory: [],
    version: row.version,
    supersedesId: row.supersedesId,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function recordToRow(record: HealthUpdateRecord): typeof healthRecords.$inferInsert {
  return {
    id: record.id,
    domain: record.domain,
    title: record.title,
    type: record.type,
    topic: record.topic,
    sourceName: record.sourceName,
    sourceUrl: record.sourceUrl,
    sourcePublicationDate: record.sourcePublicationDate,
    discoveredAt: new Date(record.discoveredAt),
    sourceVerificationStatus: record.sourceVerificationStatus,
    evidenceClass: record.evidenceClass,
    evidenceScore: record.evidenceScore,
    evidenceSubcriteria: record.evidenceSubcriteria,
    relevanceScore: record.relevanceScore,
    summary: record.summary,
    practicalMeaning: record.practicalMeaning,
    targetAudience: record.targetAudience,
    practicalConsequence: record.practicalConsequence,
    rezaAnalysis: record.rezaAnalysis,
    limitations: record.limitations,
    conflictOfInterest: record.conflictOfInterest,
    status: record.status,
    reviewerId: toDbReviewerId(record.reviewerId),
    reviewedAt: record.reviewedAt ? new Date(record.reviewedAt) : null,
    publishedAt: record.publishedAt ? new Date(record.publishedAt) : null,
    lastCheckedAt: record.lastCheckedAt ? new Date(record.lastCheckedAt) : null,
    nextReviewAt: record.nextReviewAt,
    newUntil: record.newUntil,
    version: record.version,
    supersedesId: record.supersedesId,
    createdAt: new Date(record.createdAt),
    updatedAt: new Date(record.updatedAt),
  };
}

export class PostgresRecordRepository implements Repository<HealthUpdateRecord> {
  async get(id: string): Promise<HealthUpdateRecord | null> {
    const db = getDb();
    const rows = await db.select().from(healthRecords).where(eq(healthRecords.id, id)).limit(1);
    return rows[0] ? rowToRecord(rows[0]) : null;
  }

  /** Upsert op `id` — `save()` dekt zowel "nieuw record" (na `record:create`) als "bijgewerkt record" (na elke transitie), zie state-machine.ts. */
  async save(record: HealthUpdateRecord): Promise<void> {
    const db = getDb();
    const row = recordToRow(record);
    await db
      .insert(healthRecords)
      .values(row)
      .onConflictDoUpdate({ target: healthRecords.id, set: row });
  }

  async list(filter?: RecordFilter): Promise<HealthUpdateRecord[]> {
    const db = getDb();

    // Beide filters moeten AND-gecombineerd worden, niet elkaar overschrijven
    // — vandaar één `and(...)` i.p.v. `.where()` twee keer aanroepen (dat
    // laatste vervangt de voorwaarde in Drizzle, het combineert niet).
    const conditions = [];
    if (filter?.status) conditions.push(eq(healthRecords.status, filter.status));
    if (filter?.recheckDue) conditions.push(lte(healthRecords.nextReviewAt, filter.recheckDue.referenceDate));

    const rows = conditions.length > 0 ? await db.select().from(healthRecords).where(and(...conditions)) : await db.select().from(healthRecords);
    return rows.map(rowToRecord);
  }
}
