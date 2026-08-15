import { describe, expect, it } from "vitest";
import { calculateNewUntil, calculateNextReviewAt, isNew, isRecheckRequired } from "../review-schedule";

describe("calculateNewUntil — NIEUW volgt uitsluitend de brondatum", () => {
  it("telt zes kalendermaanden op bij de brondatum", () => {
    expect(calculateNewUntil("2026-02-10")).toBe("2026-08-10");
  });

  it("is onafhankelijk van wanneer het record ontdekt/gepubliceerd is", () => {
    // discoveredAt/publishedAt spelen hier bewust geen rol — alleen sourcePublicationDate.
    expect(calculateNewUntil("2025-01-01")).toBe("2025-07-01");
  });
});

describe("isNew", () => {
  it("is waar vóór newUntil", () => {
    expect(isNew("2026-02-10", "2026-05-01")).toBe(true);
  });

  it("is onwaar op/na newUntil", () => {
    expect(isNew("2026-02-10", "2026-08-10")).toBe(false);
    expect(isNew("2026-02-10", "2026-09-01")).toBe(false);
  });
});

describe("calculateNextReviewAt — bouwfase vs. vanaf 1 november 2026", () => {
  it("bouwfase: 14 dagen", () => {
    expect(calculateNextReviewAt("2026-08-15", "bouwfase-14-daags")).toBe("2026-08-29");
  });

  it("vanaf 1 november 2026: dagelijks", () => {
    expect(calculateNextReviewAt("2026-11-01", "dagelijks-vanaf-1-november-2026")).toBe("2026-11-02");
  });
});

describe("isRecheckRequired", () => {
  it("onwaar zonder nextReviewAt", () => {
    expect(isRecheckRequired(null, "2026-08-15")).toBe(false);
  });

  it("waar zodra nextReviewAt bereikt of gepasseerd is", () => {
    expect(isRecheckRequired("2026-08-15", "2026-08-15")).toBe(true);
    expect(isRecheckRequired("2026-08-14", "2026-08-15")).toBe(true);
  });

  it("onwaar zolang nextReviewAt nog in de toekomst ligt", () => {
    expect(isRecheckRequired("2026-08-20", "2026-08-15")).toBe(false);
  });
});
