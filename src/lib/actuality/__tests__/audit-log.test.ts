import { describe, expect, it } from "vitest";
import { InMemoryAuditLog } from "../audit-log";

describe("InMemoryAuditLog — append-only", () => {
  it("kent geen update/delete-methoden (alleen append/list*/all in de interface)", () => {
    const log = new InMemoryAuditLog();
    const keys = Object.getOwnPropertyNames(Object.getPrototypeOf(log));
    expect(keys).toEqual(expect.arrayContaining(["append", "listForRecord", "listByType", "all"]));
    expect(keys.some((k) => /update|delete|remove/i.test(k))).toBe(false);
  });

  it("bevriest elk aangemaakt event (geen mutatie achteraf mogelijk)", async () => {
    const log = new InMemoryAuditLog();
    const event = await log.append({
      recordId: "rec_1",
      eventType: "status_changed",
      actor: "user:u_roberto",
      actorRoles: ["reviewer"],
      recordVersion: 1,
      oldValue: "FOUND",
      newValue: "VERIFICATION_REQUIRED",
      reason: null,
    });
    expect(Object.isFrozen(event)).toBe(true);
  });

  it("legt vast welke recordversie werd beoordeeld/gepubliceerd (besluit 15-08-2026, punt 3)", async () => {
    const log = new InMemoryAuditLog();
    const event = await log.append({
      recordId: "rec_1",
      eventType: "published",
      actor: "user:u_roberto",
      actorRoles: ["publisher"],
      recordVersion: 3,
      oldValue: "PUBLISH_QUEUED",
      newValue: "PUBLISHED",
      reason: null,
    });
    expect(event.recordVersion).toBe(3);
    expect(event.actorRoles).toEqual(["publisher"]);
  });

  it("listForRecord filtert correct op recordId", async () => {
    const log = new InMemoryAuditLog();
    await log.append({ recordId: "rec_1", eventType: "created", actor: "system:daily-scan", actorRoles: [], recordVersion: 1, oldValue: null, newValue: "FOUND", reason: null });
    await log.append({ recordId: "rec_2", eventType: "created", actor: "system:daily-scan", actorRoles: [], recordVersion: 1, oldValue: null, newValue: "FOUND", reason: null });

    expect(await log.listForRecord("rec_1")).toHaveLength(1);
    expect(await log.listForRecord("rec_2")).toHaveLength(1);
    expect(await log.listForRecord("rec_3")).toHaveLength(0);
    expect(await log.all()).toHaveLength(2);
  });

  it("genereert een oplopende, unieke id per event", async () => {
    const log = new InMemoryAuditLog();
    const a = await log.append({ recordId: "rec_1", eventType: "created", actor: "system:daily-scan", actorRoles: [], recordVersion: 1, oldValue: null, newValue: "FOUND", reason: null });
    const b = await log.append({ recordId: "rec_1", eventType: "status_changed", actor: "user:u_roberto", actorRoles: ["reviewer"], recordVersion: 1, oldValue: "FOUND", newValue: "VERIFICATION_REQUIRED", reason: null });
    expect(a.id).not.toBe(b.id);
  });
});
