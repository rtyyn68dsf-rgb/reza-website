/**
 * RBAC-kernmodule — architectuurbesluit 15-08-2026 (individuele accounts,
 * geen gedeelde admin/reviewer/publisher-accounts; review en publicatie
 * zijn aparte bevoegdheden).
 *
 * Permission-based, niet role-based, op het aanroeppunt: alle checks in
 * de rest van de codebase (state-machine.ts voorop) toetsen op een
 * `Permission`, nooit rechtstreeks op een `Role`-naam. Een nieuwe rol
 * (Legal Reviewer, Content Manager, …) is dus een nieuwe regel in
 * `ROLE_PERMISSIONS` hieronder — geen enkele aanroeper elders in de
 * codebase hoeft te wijzigen. Dat is de concrete invulling van "later
 * eenvoudig uit te breiden zonder fundamentele herbouw".
 */

/**
 * Eerste architectuur (besluit 15-08-2026): Admin, Reviewer, Publisher.
 * Uitbreidingen (Legal Reviewer, Content Manager, …) komen hier als
 * extra union-leden bij; bestaande rollen/permissies blijven ongewijzigd.
 * Automatische jobs zijn bewust GEEN `Role` — zie `SYSTEM_PERMISSIONS`
 * hieronder en `Actor` in `src/lib/actuality/types.ts`: een systeemjob
 * is nooit "ingelogd als" een menselijke rol.
 */
export type Role = "admin" | "reviewer" | "publisher";

export const ALL_ROLES: readonly Role[] = ["admin", "reviewer", "publisher"];

/**
 * Fijnmazig genoeg om review en publicatie als aparte bevoegdheden te
 * scheiden (besluit 15-08-2026, punt 3), grof genoeg om niet meteen
 * over-engineered te raken (architectuurprincipe, punt 4). Namen volgen
 * de statusmachine-transities 1-op-1 (zie state-machine.ts) zodat een
 * audit-lezer een permissienaam direct kan herleiden naar wat er
 * gebeurde.
 */
export type Permission =
  | "record:create" // FOUND -> VERIFICATION_REQUIRED
  | "review:start" // VERIFICATION_REQUIRED -> UNDER_REVIEW, en RECHECK_REQUIRED -> UNDER_REVIEW
  | "review:approve" // UNDER_REVIEW -> APPROVED
  | "review:reject" // UNDER_REVIEW -> REJECTED
  | "review:request-recheck" // UNDER_REVIEW -> VERIFICATION_REQUIRED (terugstap, onvoldoende bron)
  | "publish:queue" // APPROVED -> PUBLISH_QUEUED
  | "publish:execute" // PUBLISH_QUEUED -> PUBLISHED — de "expliciete menselijke approval-actie"
  | "record:activate-monitoring" // PUBLISHED -> MONITORING
  | "record:flag-recheck" // MONITORING -> RECHECK_REQUIRED
  | "content:correct" // RECHECK_REQUIRED -> CORRECTED, CORRECTED -> MONITORING
  | "content:supersede" // RECHECK_REQUIRED -> SUPERSEDED
  | "admin:manage-users"
  | "admin:manage-roles";

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  admin: [
    "record:create",
    "review:start",
    "review:approve",
    "review:reject",
    "review:request-recheck",
    "publish:queue",
    "publish:execute",
    "record:activate-monitoring",
    "record:flag-recheck",
    "content:correct",
    "content:supersede",
    "admin:manage-users",
    "admin:manage-roles",
  ],
  reviewer: ["record:create", "review:start", "review:approve", "review:reject", "review:request-recheck", "publish:queue", "content:correct", "content:supersede"],
  publisher: ["publish:queue", "publish:execute", "record:activate-monitoring"],
};

/**
 * Permissies van een automatische job — géén `Role`, dus géén regel in
 * `ROLE_PERMISSIONS`. Bewust een losse, kleine lijst: een job mag
 * signaleren (record:create) en de monitoringcyclus laten lopen
 * (activate-monitoring/flag-recheck), nooit review- of publish-
 * permissies — dat is het "hard contract" uit het architectuurdocument
 * §5.1 in RBAC-vorm.
 */
export const SYSTEM_PERMISSIONS: readonly Permission[] = ["record:create", "record:activate-monitoring", "record:flag-recheck"];

/** Eén gebruiker kan meerdere rollen hebben (bv. reviewer + publisher) — vandaar overal een `Role[]`, nooit een losse `Role`. */
export function permissionsFor(roles: readonly Role[]): Set<Permission> {
  const result = new Set<Permission>();
  for (const role of roles) {
    for (const permission of ROLE_PERMISSIONS[role]) {
      result.add(permission);
    }
  }
  return result;
}

export function hasPermission(roles: readonly Role[], permission: Permission): boolean {
  return permissionsFor(roles).has(permission);
}

export function hasAnyPermission(roles: readonly Role[], permissions: readonly Permission[]): boolean {
  const granted = permissionsFor(roles);
  return permissions.some((p) => granted.has(p));
}
