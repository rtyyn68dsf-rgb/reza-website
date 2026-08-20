import { describe, it, expect, vi } from "vitest";
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: () => ({ get: () => null }),
}));

import { personalizeResults, buildRelevanceReason } from "@/lib/jarvis/personalization";
import type { PersonalizationContext } from "@/lib/jarvis/personalization";

describe("JARVIS Personalization Engine (Fase 4)", () => {
  // MVP context — geen coach ingelogd, null training-context
  const mvpCtx: PersonalizationContext = {
    coachId: null,
    trainingContext: null,
    healthSummary: null,
    locale: "nl",
  };

  /** Minimale mock-ranked-study factory. */
  const mockRanked = (n: number) =>
    Array.from({ length: n }, (_, i) => ({
      study: {
        slug: `test-${i}`,
        topic: `Test Topic ${i}`,
        rating: "A" as const,
        doi: `10.1/test-${i}`,
        year: 2020 + i,
      },
      context: {
        slug: `test-${i}`,
        topic: `Test Topic ${i}`,
        rating: "A" as const,
        pillar: "training" as const,
      },
      score: 100 - i, // eerste study heeft hoogste score
    }));

  it("buildRelevanceReason should return default for MVP (null context)", () => {
    const reason = buildRelevanceReason("krachttraining", "training", mvpCtx);
    expect(reason).toContain("training");
  });

  it("personalizeResults should return recommendations sorted by score (top 3)", () => {
    const results = personalizeResults(mockRanked(10), mvpCtx, 3);
    expect(results).toHaveLength(3);
    expect(results[0]!.slug).toBe("test-0");
    expect(results[2]!.slug).toBe("test-2");
  });

  it("confidence score should be in valid range (0-1) for MVP", () => {
    const results = personalizeResults(mockRanked(1), mvpCtx);
    expect(results[0]!.confidence).toBeGreaterThanOrEqual(0);
    expect(results[0]!.confidence).toBeLessThanOrEqual(1);
    // MVP: confidence is 0.7-1.0 band (score/10 capped)
    expect(results[0]!.confidence).toBeGreaterThanOrEqual(0.7);
  });

  it("confidence score should be capped at 1.0", () => {
    // Extreme score → confidence should not exceed 1.0
    const extremeRanked = [{
      study: { slug: "test", topic: "Test", rating: "A" as const, doi: "10.1/test", year: 2020 },
      context: { slug: "test", topic: "Test", rating: "A" as const, pillar: "training" as const },
      score: 99999,
    }];
    const results = personalizeResults(extremeRanked, mvpCtx);
    expect(results[0]!.confidence).toBeLessThanOrEqual(1.0);
  });

  it("personalizeResults should default maxResults to 3", () => {
    const results = personalizeResults(mockRanked(10), mvpCtx);
    expect(results).toHaveLength(3);
  });
});
