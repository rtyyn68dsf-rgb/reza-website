import { describe, expect, it } from "vitest";
import { InMemoryAuditLog } from "../audit-log";

describe("InMemoryAuditLog — append-only", () => {
  it("kent geen update/delete-methoden (alleen append/list*/all in de interface)", () => {
    const log = new InMemoryAuditLog();
    const keys = Object.getOwnPropertyNames(Object.getPrototypeOf(log));
    expect(keys).toEqual(expect.arrayContaining(["append", "listForRecord", "listByType", "all"]));
    expect(keys.some((k) => /update|delete|remove/i.test(k))).toBe(false);
  });

  it("bevriest elk aangemaakt event (geen mutatie achteraf mogelijk)", () => {
    const log = new InMemoryAuditLog();
    const event = log.append({
      recordId: "rec_1",
      eventType: "status_changed",
      actor: "roberto",
      oldValue: "FOUND",
      newValue: "VERIFICATION_REQUIRED",
      reason: null,
    });
    expect(Object.isFrozen(event)).toBe(true);
  });

  it("listForRecord filtert correct op recordId", () => {
    const log = new InMemoryAuditLog();
    log.append({ recordId: "rec_1", eventType: "created", actor: "system:scan", oldValue: null, newValue: "FOUND", reason: null });
    log.append({ recordId: "rec_2", eventType: "created", actor: "system:scan", oldValue: null, newValue: "FOUND", reason: null });

    expect(log.listForRecord("rec_1")).toHaveLength(1);
    expect(log.listForRecord("rec_2")).toHaveLength(1);
    expect(log.listForRecord("rec_3")).toHaveLength(0);
    expect(log.all()).toHaveLength(2);
  });

  it("genereert een oplopende, unieke id per event", () => {
    const log = new InMemoryAuditLog();
    const a = log.append({ recordId: "rec_1", eventType: "created", actor: "system:scan", oldValue: null, newValue: "FOUND", reason: null });
    const b = log.append({ recordId: "rec_1", eventType: "status_changed", actor: "roberto", oldValue: "FOUND", newValue: "VERIFICATION_REQUIRED", reason: null });
    expect(a.id).not.toBe(b.id);
  });
});
