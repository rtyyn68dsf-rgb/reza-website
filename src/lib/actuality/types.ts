/**
 * REZA Health Actuality Infrastructure — kerntypen.
 *
 * Ontwerp-implementatie van ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md
 * §3-6. Puur framework-agnostische TypeScript, geen Next.js-imports,
 * geen koppeling aan een database of route — zie de module-README
 * (`src/lib/actuality/README.md`) voor waarom dit bewust nog niet aan
 * de publieke site hangt.
 */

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
  /** reviewerId, of "system:<job-name>" voor automatische jobs (nooit een echte reviewer-actie simuleren). */
  actor: string;
  occurredAt: string;
  oldValue: unknown;
  newValue: unknown;
  reason: string | null;
}

/** Rollen uit architectuurdocument §5.1 — er bestaat nog geen auth-systeem in de repo; dit type bereidt de aansluiting voor, het handhaaft niets vanzelf. */
export type ActorRole = "system" | "reviewer" | "publisher";
