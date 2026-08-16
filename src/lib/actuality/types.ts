/**
 * REZA Health Actuality Infrastructure — kerntypen.
 *
 * Ontwerp-implementatie van ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md
 * §3-6. Puur framework-agnostische TypeScript, geen Next.js-imports,
 * geen koppeling aan een database of route — zie de module-README
 * (`src/lib/actuality/README.md`) voor waarom dit bewust nog niet aan
 * de publieke site hangt.
 */
import type { Role } from "../auth/roles";

export type HealthRecordId = string;

export type EvidenceGrade = "A" | "B" | "C" | "D";

export type RecordStatus =
  | "FOUND"
  | "VERIFICATION_REQUIRED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "PUBLISH_QUEUED"
  | "PUBLISHED"
  | "MONITORING"
  | "RECHECK_REQUIRED"
  | "REJECTED"
  | "CORRECTED"
  | "SUPERSEDED";

/** Architectuurdocument §4 — twaalf subcriteria, elk met een waarde en optionele toelichting. */
export type EvidenceSubcriterionKey =
  | "studyDesign"
  | "peerReview"
  | "population"
  | "sampleSize"
  | "methodologicalQuality"
  | "effectSize"
  | "limitations"
  | "reproducibility"
  | "consensus"
  | "recency"
  | "targetAudienceRelevance"
  | "practicalApplicability";

export interface EvidenceSubcriterionAssessment {
  value: string;
  note?: string;
}

export type EvidenceSubcriteria = Partial<Record<EvidenceSubcriterionKey, EvidenceSubcriterionAssessment>>;

export interface CorrectionEntry {
  atVersion: number;
  correctedAt: string;
  correctedBy: string;
  reason: string;
  diffSummary: string;
}

export interface HealthUpdateRecord {
  id: HealthRecordId;
  /** Vast op "health" — bewaakt de Legal/Health-scheiding op recordniveau (opdracht: "Legal-data en Legal-logica zijn afwezig"). */
  domain: "health";
  title: string;
  type: string;
  topic: string;

  sourceName: string;
  sourceUrl: string;
  /** ISO-datum (YYYY-MM-DD) — enige basis voor de NIEUW-berekening, nooit `discoveredAt`. */
  sourcePublicationDate: string;
  discoveredAt: string;
  sourceVerificationStatus: "unverified" | "verified" | "disputed";

  evidenceClass: EvidenceGrade | null;
  evidenceScore: number | null;
  evidenceSubcriteria: EvidenceSubcriteria;
  relevanceScore: number | null;

  summary: string;
  practicalMeaning: string;
  targetAudience: string;
  practicalConsequence: string;
  rezaAnalysis: string;
  limitations: string;
  conflictOfInterest: string | null;

  status: RecordStatus;
  reviewerId: string | null;
  reviewedAt: string | null;
  publishedAt: string | null;
  lastCheckedAt: string | null;
  nextReviewAt: string | null;
  /** = sourcePublicationDate + 6 kalendermaanden, éénmalig berekend bij PUBLISH_QUEUED -> PUBLISHED. Nooit herberekenen. */
  newUntil: string | null;

  correctionHistory: CorrectionEntry[];
  version: number;
  supersedesId: HealthRecordId | null;
  createdAt: string;
  updatedAt: string;
}

export type AuditEventType =
  | "created"
  | "source_changed"
  | "score_changed"
  | "status_changed"
  | "review_decision"
  | "published"
  | "unpublished"
  | "corrected"
  | "superseded"
  | "review_date_changed";

export interface AuditEvent {
  id: string;
  recordId: HealthRecordId;
  eventType: AuditEventType;
  /** "user:<id>" of "system:<job-name>" (zie `actorLabel()` hieronder) — nooit een echte reviewer-actie simuleren voor een systeemjob. */
  actor: string;
  /**
   * Rol(len) van de actor op het moment van handelen (besluit
   * 15-08-2026, punt 3: "welke rol die persoon had"). Bewust een
   * snapshot, geen verwijzing naar de huidige rollen van de gebruiker —
   * die kunnen later wijzigen zonder dat de auditlog met terugwerkende
   * kracht mag "meeveranderen". Leeg array bij een system-actor.
   */
  actorRoles: Role[];
  occurredAt: string;
  /** Welke recordversie beoordeeld/gepubliceerd werd (besluit 15-08-2026, punt 3: "welke versie werd beoordeeld" / "welke versie uiteindelijk gepubliceerd werd"). */
  recordVersion: number;
  oldValue: unknown;
  newValue: unknown;
  reason: string | null;
}

/**
 * Wie een transitie/mutatie uitvoert — architectuurbesluit 15-08-2026
 * (individuele accounts + RBAC, geen gedeelde rol-accounts). Een
 * automatische job is bewust nooit "ingelogd als" een menselijke rol
 * (`kind: "system"`, met een vaste, kleine permissieset —
 * `SYSTEM_PERMISSIONS` in `src/lib/auth/roles.ts`); een echte gebruiker
 * heeft een eigen `userId` en één of meer toegekende `Role`s
 * (multi-role, bv. tegelijk reviewer én publisher).
 */
export type Actor = { kind: "system"; jobName: string } | { kind: "user"; userId: string; roles: Role[] };

/** Herleidbare, voor mensen leesbare actor-string voor `AuditEvent.actor` (§6: "actor" is een tekstveld, geen foreign key naar user-tabellen — de auditlog moet leesbaar blijven ook als een user-record ooit verdwijnt). */
export function actorLabel(actor: Actor): string {
  return actor.kind === "system" ? `system:${actor.jobName}` : `user:${actor.userId}`;
}
