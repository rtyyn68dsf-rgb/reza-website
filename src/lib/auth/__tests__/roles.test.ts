import { describe, expect, it } from "vitest";
import { hasAnyPermission, hasPermission, permissionsFor, ROLE_PERMISSIONS, SYSTEM_PERMISSIONS } from "../roles";

describe("RBAC — review en publicatie zijn aparte bevoegdheden (besluit 15-08-2026, punt 3)", () => {
  it("reviewer krijgt review:approve maar niet publish:execute", () => {
    expect(hasPermission(["reviewer"], "review:approve")).toBe(true);
    expect(hasPermission(["reviewer"], "publish:execute")).toBe(false);
  });

  it("publisher krijgt publish:execute maar niet review:approve", () => {
    expect(hasPermission(["publisher"], "publish:execute")).toBe(true);
    expect(hasPermission(["publisher"], "review:approve")).toBe(false);
  });

  it("reviewer mag wel publish:queue (APPROVED -> PUBLISH_QUEUED), maar niet publish:execute", () => {
    expect(hasPermission(["reviewer"], "publish:queue")).toBe(true);
    expect(hasPermission(["reviewer"], "publish:execute")).toBe(false);
  });

  it("admin krijgt alles, inclusief gebruikersbeheer", () => {
    expect(hasPermission(["admin"], "review:approve")).toBe(true);
    expect(hasPermission(["admin"], "publish:execute")).toBe(true);
    expect(hasPermission(["admin"], "admin:manage-users")).toBe(true);
  });
});

describe("RBAC — multi-role users (bv. reviewer + publisher tegelijk)", () => {
  it("combineert permissies van alle toegekende rollen", () => {
    expect(hasPermission(["reviewer", "publisher"], "review:approve")).toBe(true);
    expect(hasPermission(["reviewer", "publisher"], "publish:execute")).toBe(true);
  });

  it("een lege rollenlijst heeft geen enkele permissie", () => {
    expect(hasPermission([], "record:create")).toBe(false);
    expect(permissionsFor([]).size).toBe(0);
  });
});

describe("hasAnyPermission", () => {
  it("is waar zodra minstens één permissie uit de lijst is toegekend", () => {
    expect(hasAnyPermission(["publisher"], ["review:approve", "publish:execute"])).toBe(true);
    expect(hasAnyPermission(["publisher"], ["review:approve", "review:reject"])).toBe(false);
  });
});

describe("SYSTEM_PERMISSIONS — een automatische job is nooit een Role", () => {
  it("bevat nooit review- of publish-permissies (hard contract §5.1)", () => {
    expect(SYSTEM_PERMISSIONS.some((p) => p.startsWith("review:"))).toBe(false);
    expect(SYSTEM_PERMISSIONS.some((p) => p.startsWith("publish:"))).toBe(false);
  });
});

describe("uitbreidbaarheid — elke rol heeft een niet-lege, expliciete permissieset", () => {
  it("geen impliciete wildcard-rol", () => {
    for (const role of Object.keys(ROLE_PERMISSIONS) as Array<keyof typeof ROLE_PERMISSIONS>) {
      expect(ROLE_PERMISSIONS[role].length).toBeGreaterThan(0);
    }
  });
});
