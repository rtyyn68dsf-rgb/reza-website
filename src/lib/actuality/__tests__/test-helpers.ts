import type { HealthUpdateRecord } from "../types";

/** Bouwt een minimaal geldig FOUND-record voor tests — overschrijf per test alleen wat relevant is. */
export function makeRecord(overrides: Partial<HealthUpdateRecord> = {}): HealthUpdateRecord {
  const now = "2026-08-15T09:00:00.000Z";
  return {
    id: "rec_test_1",
    domain: "health",
    title: "Testrecord",
    type: "study",
    topic: "test-topic",
    sourceName: "Test Journal",
    sourceUrl: "https://example.org/test",
    sourcePublicationDate: "2026-02-10",
    discoveredAt: now,
    sourceVerificationStatus: "unverified",
    evidenceClass: null,
    evidenceScore: null,
    evidenceSubcriteria: {},
    relevanceScore: null,
    summary: "",
    practicalMeaning: "",
    targetAudience: "",
    practicalConsequence: "",
    rezaAnalysis: "",
    limitations: "",
    conflictOfInterest: null,
    status: "FOUND",
    reviewerId: null,
    reviewedAt: null,
    publishedAt: null,
    lastCheckedAt: null,
    nextReviewAt: null,
    newUntil: null,
    correctionHistory: [],
    version: 1,
    supersedesId: null,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}
