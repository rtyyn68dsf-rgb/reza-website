/**
 * Health Actuality Infrastructure-schema — relationele vertaling van
 * ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md §3-6 en
 * src/lib/actuality/types.ts. Losstaand van het identity-schema
 * (auth.ts) op FK-niveau alleen (health_records/audit_events verwijzen
 * naar `user.id`), zodat de Health-tabellen zelf ontkoppeld blijven van
 * hóe identiteit precies is ingericht — een toekomstige
 * uitbreiding van de REZA Health App raakt dit schema niet.
 *
 * AI-scheiding (architectuurbesluit 15-08-2026, punt 1): geen enkele
 * kolom hier verwijst naar een AI-provider/model. Een AI-laag levert
 * hooguit een *suggestie* aan die via de normale reviewer-flow
 * (dezelfde kolommen, dezelfde audit_events-rij) verwerkt wordt — zie
 * src/lib/ai/evidence-assist.ts.
 */
import { date, doublePrecision, integer, jsonb, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { Role } from "../../auth/roles";
import type { EvidenceSubcriteria } from "../../actuality/types";
import { users } from "./auth";

export const recordStatusEnum = pgEnum("record_status", [
  "FOUND",
  "VERIFICATION_REQUIRED",
  "UNDER_REVIEW",
  "APPROVED",
  "PUBLISH_QUEUED",
  "PUBLISHED",
  "MONITORING",
  "RECHECK_REQUIRED",
  "REJECTED",
  "CORRECTED",
  "SUPERSEDED",
]);

export const evidenceGradeEnum = pgEnum("evidence_grade", ["A", "B", "C", "D"]);
export const sourceVerificationStatusEnum = pgEnum("source_verification_status", ["unverified", "verified", "disputed"]);

export const healthRecords = pgTable("health_record", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  /** Vast op "health" op applicatieniveau (types.ts); hier géén enum-met-één-waarde, gewoon een not-null tekstkolom — een tweede domein (bv. Legal) krijgt zijn eigen tabel, nooit een waarde in deze kolom (opdracht: "Legal-data en Legal-logica zijn afwezig"). */
  domain: text("domain").notNull().default("health"),
  title: text("title").notNull(),
  type: text("type").notNull(),
  topic: text("topic").notNull(),

  sourceName: text("sourceName").notNull(),
  sourceUrl: text("sourceUrl").notNull(),
  sourcePublicationDate: date("sourcePublicationDate", { mode: "string" }).notNull(),
  discoveredAt: timestamp("discoveredAt", { mode: "date" }).notNull().defaultNow(),
  sourceVerificationStatus: sourceVerificationStatusEnum("sourceVerificationStatus").notNull().default("unverified"),

  evidenceClass: evidenceGradeEnum("evidenceClass"),
  evidenceScore: doublePrecision("evidenceScore"),
  /**
   * JSONB i.p.v. een aparte, genormaliseerde tabel per subcriterium
   * (architectuurdocument §4, twaalf vaste subcriteria). Bewuste,
   * pragmatische keuze — geen over-engineering nu (architectuurprincipe,
   * besluit 15-08-2026 punt 4): de subcriteria worden vrijwel altijd als
   * geheel gelezen/geschreven (nooit los per subcriterium gequeried), en
   * de sleutelset is vast (zie `EvidenceSubcriterionKey` in types.ts).
   * Mocht per-subcriterium-rapportage ooit nodig worden, is dat een
   * additieve migratie naar een `evidence_subcriterion`-tabel — geen
   * wijziging aan bestaande rijen/kolommen hier.
   */
  evidenceSubcriteria: jsonb("evidenceSubcriteria").$type<EvidenceSubcriteria>().notNull().default({}),
  relevanceScore: doublePrecision("relevanceScore"),

  summary: text("summary").notNull().default(""),
  practicalMeaning: text("practicalMeaning").notNull().default(""),
  targetAudience: text("targetAudience").notNull().default(""),
  practicalConsequence: text("practicalConsequence").notNull().default(""),
  rezaAnalysis: text("rezaAnalysis").notNull().default(""),
  limitations: text("limitations").notNull().default(""),
  conflictOfInterest: text("conflictOfInterest"),

  status: recordStatusEnum("status").notNull().default("FOUND"),
  /** FK naar user.id — de daadwerkelijke reviewer/publisher-account, niet een tekstlabel (dat wordt pas bij het lezen samengesteld, zie postgres-repository.ts). */
  reviewerId: text("reviewerId").references(() => users.id),
  reviewedAt: timestamp("reviewedAt", { mode: "date" }),
  publishedAt: timestamp("publishedAt", { mode: "date" }),
  lastCheckedAt: timestamp("lastCheckedAt", { mode: "date" }),
  nextReviewAt: date("nextReviewAt", { mode: "string" }),
  newUntil: date("newUntil", { mode: "string" }),

  version: integer("version").notNull().default(1),
  supersedesId: text("supersedesId"),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { mode: "date" }).notNull().defaultNow(),
});

/**
 * Losstaande tabel i.p.v. een JSONB-array op `health_record`
 * (architectuurdocument §3, `correctionHistory`) — corrigeert-per-
 * kwartaal is een expliciete KPI (§11), en dat queryt prettiger tegen
 * eigen rijen dan tegen een JSONB-array in elke health_record-rij.
 */
export const contentCorrections = pgTable("content_correction", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  recordId: text("recordId")
    .notNull()
    .references(() => healthRecords.id, { onDelete: "cascade" }),
  atVersion: integer("atVersion").notNull(),
  correctedAt: timestamp("correctedAt", { mode: "date" }).notNull().defaultNow(),
  correctedByUserId: text("correctedByUserId")
    .notNull()
    .references(() => users.id),
  reason: text("reason").notNull(),
  diffSummary: text("diffSummary").notNull(),
});

export const auditEventTypeEnum = pgEnum("audit_event_type", [
  "created",
  "source_changed",
  "score_changed",
  "status_changed",
  "review_decision",
  "published",
  "unpublished",
  "corrected",
  "superseded",
  "review_date_changed",
]);

/**
 * Append-only auditlog (architectuurdocument §6). Drizzle/Postgres
 * kunnen "geen UPDATE/DELETE" niet als tabel-constraint uitdrukken —
 * dat wordt afgedwongen op databaserol-niveau (REVOKE UPDATE, DELETE
 * ON audit_event FROM <app_role>, zie de migratie-notitie in
 * drizzle/README.md) plus het feit dat `AuditLog` (audit-log.ts) uit
 * de applicatiecode bewust geen update/delete-methode aanbiedt.
 */
export const auditEvents = pgTable("audit_event", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  recordId: text("recordId")
    .notNull()
    .references(() => healthRecords.id, { onDelete: "cascade" }),
  eventType: auditEventTypeEnum("eventType").notNull(),

  /** Null bij een system-actor (job) — dan is `actorSystemJob` gevuld. Nooit allebei null. */
  actorUserId: text("actorUserId").references(() => users.id),
  actorSystemJob: text("actorSystemJob"),
  /**
   * Snapshot van de rol(len) van de actor op het moment van handelen
   * (besluit 15-08-2026, punt 3: "welke rol die persoon had"). Bewust
   * NIET afgeleid via een join naar `user_role` op leestijd — een
   * gebruiker kan later een rol verliezen/erbij krijgen, en de
   * auditlog moet de situatie van tóen blijven tonen, niet de huidige.
   */
  actorRolesSnapshot: jsonb("actorRolesSnapshot").$type<Role[]>().notNull().default([]),

  occurredAt: timestamp("occurredAt", { mode: "date" }).notNull().defaultNow(),
  /** Welke recordversie is beoordeeld/gepubliceerd (besluit 15-08-2026, punt 3). */
  recordVersion: integer("recordVersion").notNull(),
  oldValue: jsonb("oldValue"),
  newValue: jsonb("newValue"),
  reason: text("reason"),
});
