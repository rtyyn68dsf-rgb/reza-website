/**
 * Statusmachine — architectuurdocument §5. Handhaaft het "hard contract"
 * uit de opdracht: geen enkele transitie naar PUBLISHED is bereikbaar
 * zonder een UNDER_REVIEW -> APPROVED-stap door een reviewer-rol, en
 * automatische jobs (`actorRole: "system"`) kunnen nooit verder dan
 * VERIFICATION_REQUIRED/RECHECK_REQUIRED.
 */
import type { ActorRole, HealthUpdateRecord, RecordStatus } from "./types";

export interface TransitionContext {
  actorId: string;
  actorRole: ActorRole;
  /** Verplicht bij REJECTED/CORRECTED/SUPERSEDED (architectuurdocument §5.1/§6: reden altijd vastgelegd). */
  reason?: string;
  /** Alleen bij RECHECK_REQUIRED -> CORRECTED. */
  correction?: { diffSummary: string };
  now?: string; // ISO-timestamp, override voor tests — anders Date.now()
}

interface TransitionRule {
  to: RecordStatus;
  allowedRoles: ActorRole[];
  requiresReason?: boolean;
  /** Extra veld-validatie bovenop de rol-check; geeft foutmeldingen terug, leeg array = geldig. */
  validate?: (record: HealthUpdateRecord) => string[];
}

const REQUIRE_REASON_ERROR = "Een reden is verplicht voor deze transitie (auditlog-eis, architectuurdocument §5.1/§6).";

/** Transitietabel — architectuurdocument §5.1, letterlijk overgenomen. */
const TRANSITIONS: Record<RecordStatus, TransitionRule[]> = {
  FOUND: [{ to: "VERIFICATION_REQUIRED", allowedRoles: ["system", "reviewer"] }],
  VERIFICATION_REQUIRED: [
    {
      to: "UNDER_REVIEW",
      allowedRoles: ["reviewer"],
      validate: (r) =>
        r.sourceVerificationStatus === "verified" ? [] : ["sourceVerificationStatus moet 'verified' zijn vóór UNDER_REVIEW."],
    },
  ],
  UNDER_REVIEW: [
    {
      to: "APPROVED",
      allowedRoles: ["reviewer"],
      validate: (r) => {
        const errors: string[] = [];
        if (!r.evidenceClass) errors.push("evidenceClass ontbreekt.");
        if (Object.keys(r.evidenceSubcriteria).length === 0) errors.push("evidenceSubcriteria ontbreekt (architectuurdocument §4: classificatie mag nooit los van onderbouwing staan).");
        if (!r.summary) errors.push("summary ontbreekt.");
        if (!r.limitations) errors.push("limitations ontbreekt (verplicht veld, ook bij 'geen beperkingen').");
        return errors;
      },
    },
    { to: "REJECTED", allowedRoles: ["reviewer"], requiresReason: true },
    // Terugstap bij onvoldoende bron (architectuurdocument §5-diagram, dotted note).
    { to: "VERIFICATION_REQUIRED", allowedRoles: ["reviewer"], requiresReason: true },
  ],
  APPROVED: [{ to: "PUBLISH_QUEUED", allowedRoles: ["reviewer", "publisher"] }],
  PUBLISH_QUEUED: [
    // "Expliciete menselijke approval-actie" — uitsluitend publisher-rol, nooit system.
    { to: "PUBLISHED", allowedRoles: ["publisher"] },
  ],
  PUBLISHED: [{ to: "MONITORING", allowedRoles: ["system", "publisher"] }],
  MONITORING: [{ to: "RECHECK_REQUIRED", allowedRoles: ["system"] }],
  RECHECK_REQUIRED: [
    { to: "UNDER_REVIEW", allowedRoles: ["reviewer"] },
    { to: "CORRECTED", allowedRoles: ["reviewer"], requiresReason: true },
    { to: "SUPERSEDED", allowedRoles: ["reviewer"], requiresReason: true },
  ],
  /**
   * Niet expliciet in de PDF-statusmachine getekend: wat er ná CORRECTED
   * gebeurt. Aanname (te bevestigen door Roberto/team, geen vastgesteld
   * feit): een gecorrigeerd record hervat de normale monitoringcyclus
   * i.p.v. permanent "gecorrigeerd" te blijven — anders heeft CORRECTED
   * geen weg terug naar actieve hercontrole.
   */
  CORRECTED: [{ to: "MONITORING", allowedRoles: ["reviewer", "system"] }],
  REJECTED: [],
  SUPERSEDED: [],
};

export interface TransitionResult {
  ok: boolean;
  errors: string[];
}

/** Puur controleren zonder te muteren — voor UI/validatie vóór een daadwerkelijke transitie-aanroep. */
export function canTransition(record: HealthUpdateRecord, to: RecordStatus, context: TransitionContext): TransitionResult {
  const rule = TRANSITIONS[record.status]?.find((r) => r.to === to);
  if (!rule) {
    return { ok: false, errors: [`Transitie ${record.status} -> ${to} bestaat niet in de statusmachine.`] };
  }
  const errors: string[] = [];
  if (!rule.allowedRoles.includes(context.actorRole)) {
    errors.push(`Rol '${context.actorRole}' mag deze transitie niet uitvoeren (toegestaan: ${rule.allowedRoles.join(", ")}).`);
  }
  if (rule.requiresReason && !context.reason?.trim()) {
    errors.push(REQUIRE_REASON_ERROR);
  }
  if (rule.validate) {
    errors.push(...rule.validate(record));
  }
  return { ok: errors.length === 0, errors };
}

/**
 * Voert de transitie uit en geeft een NIEUW record terug (immutable —
 * de aanroeper is verantwoordelijk voor het opslaan via een Repository
 * én het appenden van het corresponderende AuditEvent, zie audit-log.ts).
 * Gooit nooit stilzwijgend een ongeldige transitie door: bij een fout
 * blijft het originele record ongewijzigd en komt de reden in `errors`.
 */
export function transition(
  record: HealthUpdateRecord,
  to: RecordStatus,
  context: TransitionContext,
): { record: HealthUpdateRecord; errors: [] } | { record: null; errors: string[] } {
  const check = canTransition(record, to, context);
  if (!check.ok) return { record: null, errors: check.errors };

  const now = context.now ?? new Date().toISOString();
  const next: HealthUpdateRecord = { ...record, status: to, updatedAt: now };

  if (to === "PUBLISHED") {
    next.publishedAt = now;
    next.reviewerId = context.actorId;
    next.reviewedAt = now;
  }
  if (to === "CORRECTED" && context.correction) {
    next.version = record.version + 1;
    next.correctionHistory = [
      ...record.correctionHistory,
      {
        atVersion: next.version,
        correctedAt: now,
        correctedBy: context.actorId,
        reason: context.reason ?? "",
        diffSummary: context.correction.diffSummary,
      },
    ];
  }

  return { record: next, errors: [] };
}
