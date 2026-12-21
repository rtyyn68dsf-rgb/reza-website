import { describe, it, expect, vi } from "vitest";

// server-only is een dev-time guard; in tests mocken als no-op
vi.mock("server-only", () => ({}));

import { matchAndRank, summarizePractice, studyToCitation, buildCitationsContext } from "@/lib/jarvis/intelligence";
import { getAllStudies, getStudy, searchStudies, getStudyContext } from "@/lib/jarvis/data-access";

/**
 * TASK-HEALTH-006 — JARVIS Intelligence Tests
 *
 * Testt de L2 matchAndRank ranking-score logica, zonder externe
 * AI-provider calls. Garantieert dat de evidence-library matching
 * deterministisch en reproduceerbaar blijft.
 */
describe("JARVIS Data Access Layer", () => {
  it("getAllStudies should return the full combined library", () => {
    const all = getAllStudies();
    // studies60 (60) + studies100 (92 after TASK-HEALTH-007 deduplication) + 12 uit PR #2 + 3 uit de actualiteitenronde = 167; 23-09-2026 twee ingetrokken = 165 total
    // 28-09-2026: + 1 uit de ronde van 28-09-2026 = 168
    // 05-10-2026: + 1 uit de ronde van 05-10-2026 = 169
    // 14-10-2026: + 1 uit de ronde van 14-10-2026 = 170
    // 19-10-2026: + 1 uit de ronde van 19-10-2026 = 171
    // 26-10-2026: + 1 uit de ronde van 26-10-2026 = 172
    // 15-11-2026: + 1 uit de ronde van 15-11-2026 = 173
    // 02-12-2026: + 1 uit de ronde van 02-12-2026 = 174
    // 14-12-2026: + 4 uit de ronde van 14-12-2026 = 178
    // 17-12-2026: + 8 uit de ronde van 17-12-2026 = 186
    // 21-12-2026: + 3 uit de ronde van 21-12-2026 = 189
    expect(all.length).toBe(189);
  });

  it("getStudy should resolve a known slug", () => {
    const study = getStudy("acsm-position-stand-krachttraining");
    expect(study).toBeDefined();
    expect(study?.slug).toBe("acsm-position-stand-krachttraining");
  });

  it("getStudy should return undefined for unknown slug", () => {
    const study = getStudy("non-existent-slug-12345");
    expect(study).toBeUndefined();
  });

  it("searchStudies should find studies by keyword (NL)", () => {
    const results = searchStudies("krachttraining", "nl");
    expect(results.length).toBeGreaterThan(0);
    const hasAcsm = results.some((s) => s.slug === "acsm-position-stand-krachttraining");
    expect(hasAcsm).toBe(true);
  });

  it("searchStudies should return [] for empty query", () => {
    const results = searchStudies("", "nl");
    expect(results).toEqual([]);
  });

  it("getStudyContext should localize all fields in requested language", () => {
    const study = getAllStudies().find((s) => s.slug === "acsm-position-stand-krachttraining");
    expect(study).toBeDefined();
    const ctx = getStudyContext(study!, "nl");
    expect(ctx.topic).toBe(study!.topic.nl);
    expect(ctx.summary).toBe(study!.summary.nl);
    expect(ctx.pillar).toBe(study!.pillar);
    expect(ctx.url).toBe(study!.url);
  });
});

describe("JARVIS Intelligence Layer", () => {
  it("matchAndRank should return results sorted by relevance", () => {
    // Query zo gekozen dat 'krachttraining' in topics/summaries voorkomt
    const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 5 });
    expect(ranked.length).toBeGreaterThan(0);
    expect(ranked.length).toBeLessThanOrEqual(5);

    // Scores zijn aflopend gesorteerd
    for (let i = 1; i < ranked.length; i++) {
      expect(ranked[i]!.score).toBeLessThanOrEqual(ranked[i - 1]!.score);
    }
  });

  it("matchAndRank should respect pillar filter", () => {
    const ranked = matchAndRank("eiwit", { locale: "nl", pillar: "voeding", maxResults: 5 });
    expect(ranked.length).toBeGreaterThan(0);
    ranked.forEach((r) => {
      expect(r.context.pillar).toBe("voeding");
    });
  });

  it("matchAndRank should return empty array for gibberish query", () => {
    const ranked = matchAndRank("xyzqwerty123", { locale: "nl", maxResults: 5 });
    expect(ranked).toEqual([]);
  });

  it("summarizePractice should prefer practice field over summary", () => {
    const study = getAllStudies().find((s) => s.slug === "acsm-position-stand-krachttraining");
    expect(study).toBeDefined();
    if (study) {
      const ctx = getStudyContext(study, "nl");
      const summary = summarizePractice(study, ctx);
      expect(summary).toBeTruthy();
      // Als practice aanwezig is, moet summary die zijn
      if (ctx.practice && ctx.practice.length > 20) {
        expect(summary).toBe(ctx.practice);
      }
    }
  });

  it("studyToCitation should include DOI, URL, and rating", () => {
    const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 3 });
    expect(ranked.length).toBeGreaterThan(0);
    const citation = studyToCitation(ranked[0]!);

    expect(citation).toContain("DOI:");
    expect(citation).toContain("Bron:");
    expect(citation).toContain("Rating");
  });

  it("buildCitationsContext should format multiple studies with numbered refs", () => {
    const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 3 });
    const context = buildCitationsContext(ranked);

    expect(context).toContain("[1]");
    if (ranked.length > 1) expect(context).toContain("[2]");
    expect(context).not.toContain("Geen relevante studies");
  });

  it("buildCitationsContext should handle empty results", () => {
    const context = buildCitationsContext([]);
    expect(context).toBe("Geen relevante studies gevonden.");
  });
});
