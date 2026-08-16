/**
 * Statusmachine — architectuurdocument §5, RBAC-versie (besluit
 * 15-08-2026). Handhaaft het "hard contract" uit de opdracht: geen
 * enkele transitie naar PUBLISHED is bereikbaar zonder een
 * UNDER_REVIEW -> APPROVED-stap door een reviewer, en automatische
 * jobs (`actor.kind === "system"`) kunnen nooit verder dan
 * VERIFICATION_REQUIRED/RECHECK_REQUIRED — nu uitgedrukt als
 * permission-checks (zie src/lib/auth/roles.ts) i.p.v. een losse
 * rol-lijst per transitie, zodat een nieuwe rol (Legal Reviewer,
 * Content Manager, …) hier nooit een wijziging vergt.
 */
import { permissionsFor, SYSTEM_PERMISSIONS, type Permission } from "../auth/roles";
import { actorLabel, type Actor, type HealthUpdateRecord, type RecordStatus } from "./types";

export interface TransitionContext {
  actor: Actor;
  /** Verplicht bij REJECTED/CORRECTED/SUPERSEDED/de terugstap naar VERIFICATION_REQUIRED (architectuurdocument §5.1/§6: reden altijd vastgelegd). */
  reason?: string;
  /** Alleen bij RECHECK_REQUIRED -> CORRECTED. */
  correction?: { diffSummary: string };
  now?: string; // ISO-timestamp, override voor tests — anders Date.now()
}

interface TransitionRule {
  to: RecordStatus;
  requiredPermission: Permission;
  requiresReason?: boolean;
  /** Extra veld-validatie bovenop de permission-check; geeft foutmeldingen terug, leeg array = geldig. */
  validate?: (record: HealthUpdateRecord) => string[];
}

const REQUIRE_REASON_ERROR = "Een reden is verplicht voor deze transitie (auditlog-eis, architectuurdocument §5.1/§6).";

/** Transitietabel — architectuurdocument §5.1, nu in permissienamen (zie src/lib/auth/roles.ts voor wie welke permissie heeft). */
const TRANSITIONS: Record<RecordStatus, TransitionRule[]> = {
  FOUND: [{ to: "VERIFICATION_REQUIRED", requiredPermission: "record:create" }],
  VERIFICATION_REQUIRED: [
    {
      to: "UNDER_REVIEW",
      requiredPermission: "review:start",
      validate: (r) =>
        r.sourceVerificationStatus === "verified" ? [] : ["sourceVerificationStatus moet 'verified' zijn vóór UNDER_REVIEW."],
    },
  ],
  UNDER_REVIEW: [
    {
      to: "APPROVED",
      requiredPermission: "review:approve",
      validate: (r) => {
        const errors: string[] = [];
        if (!r.evidenceClass) errors.push("evidenceClass ontbreekt.");
        if (Object.keys(r.evidenceSubcriteria).length === 0) errors.push("evidenceSubcriteria ontbreekt (architectuurdocument §4: classificatie mag nooit los van onderbouwing staan).");
        if (!r.summary) errors.push("summary ontbreekt.");
        if (!r.limitations) errors.push("limitations ontbreekt (verplicht veld, ook bij 'geen beperkingen').");
        return errors;
      },
    },
    { to: "REJECTED", requiredPermission: "review:reject", requiresReason: true },
    // Terugstap bij onvoldoende bron (architectuurdocument §5-diagram, dotted note).
    { to: "VERIFICATION_REQUIRED", requiredPermission: "review:request-recheck", requiresReason: true },
  ],
  APPROVED: [{ to: "PUBLISH_QUEUED", requiredPermission: "publish:queue" }],
  PUBLISH_QUEUED: [
    // "Expliciete menselijke approval-actie" — publish:execute is uitsluitend aan de publisher-rol toegekend, nooit aan SYSTEM_PERMISSIONS.
    { to: "PUBLISHED", requiredPermission: "publish:execute" },
  ],
  PUBLISHED: [{ to: "MONITORING", requiredPermission: "record:activate-monitoring" }],
  MONITORING: [{ to: "RECHECK_REQUIRED", requiredPermission: "record:flag-recheck" }],
  RECHECK_REQUIRED: [
    { to: "UNDER_REVIEW", requiredPermission: "review:start" },
    { to: "CORRECTED", requiredPermission: "content:correct", requiresReason: true },
    { to: "SUPERSEDED", requiredPermission: "content:supersede", requiresReason: true },
  ],
  /**
   * Niet expliciet in de PDF-statusmachine getekend: wat er ná CORRECTED
   * gebeurt. Aanname (te bevestigen door Roberto/team, geen vastgesteld
   * feit): een gecorrigeerd record hervat de normale monitoringcyclus
   * i.p.v. permanent "gecorrigeerd" te blijven — anders heeft CORRECTED
   * geen weg terug naar actieve hercontrole.
   */
  CORRECTED: [{ to: "MONITORING", requiredPermission: "content:correct" }],
  REJECTED: [],
  SUPERSEDED: [],
};

/** SYSTEM_PERMISSIONS is geen `Role`, dus niet via `permissionsFor()` op te vragen — vandaar deze losse resolver. */
function actorPermissions(actor: Actor): Set<Permission> {
  return actor.kind === "system" ? new Set(SYSTEM_PERMISSIONS) : permissionsFor(actor.roles);
}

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
  if (!actorPermissions(context.actor).has(rule.requiredPermission)) {
    errors.push(`Actor '${actorLabel(context.actor)}' mist de permissie '${rule.requiredPermission}' voor deze transitie.`);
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
 * én het appenden van het corresponderende AuditEvent, zie audit-log.ts,
 * met `actor`, `role` (bij een user-actor), `occurredAt`,
 * `oldValue`/`newValue` = de statusovergang — dat is de audit trail uit
 * besluit 15-08-2026, punt 3: wie/welke rol/wanneer/welke versie).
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
  const actorId = actorLabel(context.actor);
  const next: HealthUpdateRecord = { ...record, status: to, updatedAt: now };

  if (to === "PUBLISHED") {
    next.publishedAt = now;
    next.reviewerId = actorId;
    next.reviewedAt = now;
  }
  if (to === "CORRECTED" && context.correction) {
    next.version = record.version + 1;
    next.correctionHistory = [
      ...record.correctionHistory,
      {
        atVersion: next.version,
        correctedAt: now,
        correctedBy: actorId,
        reason: context.reason ?? "",
        diffSummary: context.correction.diffSummary,
      },
    ];
  }

  return { record: next, errors: [] };
}
