import { describe, expect, it } from "vitest";
import { InMemoryRecordRepository, isPubliclyVisible } from "../repository";
import { makeRecord } from "./test-helpers";

describe("InMemoryRecordRepository", () => {
  it("bewaart en haalt records op via get()", () => {
    const repo = new InMemoryRecordRepository();
    const record = makeRecord({ id: "rec_1" });
    repo.save(record);
    expect(repo.get("rec_1")).toEqual(record);
    expect(repo.get("onbekend")).toBeNull();
  });

  it("filtert list() op status", () => {
    const repo = new InMemoryRecordRepository();
    repo.save(makeRecord({ id: "rec_1", status: "FOUND" }));
    repo.save(makeRecord({ id: "rec_2", status: "PUBLISHED" }));
    expect(repo.list({ status: "PUBLISHED" })).toHaveLength(1);
    expect(repo.list()).toHaveLength(2);
  });

  it("filtert list() op achterstallige hercontrole", () => {
    const repo = new InMemoryRecordRepository();
    repo.save(makeRecord({ id: "rec_1", nextReviewAt: "2026-08-01" }));
    repo.save(makeRecord({ id: "rec_2", nextReviewAt: "2026-09-01" }));
    repo.save(makeRecord({ id: "rec_3", nextReviewAt: null }));

    const due = repo.list({ recheckDue: { referenceDate: "2026-08-15" } });
    expect(due.map((r) => r.id)).toEqual(["rec_1"]);
  });
});

describe("isPubliclyVisible — §7 query-laag-regel", () => {
  it("toont PUBLISHED/MONITORING/CORRECTED", () => {
    expect(isPubliclyVisible(makeRecord({ status: "PUBLISHED" }))).toBe(true);
    expect(isPubliclyVisible(makeRecord({ status: "MONITORING" }))).toBe(true);
    expect(isPubliclyVisible(makeRecord({ status: "CORRECTED" }))).toBe(true);
  });

  it("verbergt alle overige statussen (o.a. FOUND, UNDER_REVIEW, REJECTED)", () => {
    expect(isPubliclyVisible(makeRecord({ status: "FOUND" }))).toBe(false);
    expect(isPubliclyVisible(makeRecord({ status: "UNDER_REVIEW" }))).toBe(false);
    expect(isPubliclyVisible(makeRecord({ status: "REJECTED" }))).toBe(false);
  });
});
