import { describe, it, expect, vi } from "vitest";

// server-only is een dev-time guard; in tests mocken als no-op
vi.mock("server-only", () => ({}));

// Mock next/headers — headers() retourneert null voor alle coach headers (MVP)
vi.mock("next/headers", () => ({
  headers: () => ({
    get: () => null,
  }),
}));

import {
  generateJarvisResponse,
  inferUncertaintyLevel,
  buildNextActions,
  UNCERTAINTY_LABEL,
  type JarvisResponse,
  type NextAction,
} from "@/lib/jarvis/orchestrator";
import { matchAndRank } from "@/lib/jarvis/intelligence";

/**
 * TASK-HEALTH-006-FASE4 — Intelligence Flow Tests
 *
 * Testt de nieuwe gestructureerde intelligence flow functionaliteit:
 * - uncertainty inference op basis van study ratings
 * - next action generation
 * - intelligence flow structuur in fallback mode
 */
describe("JARVIS Intelligence Flow Layer", () => {
  describe("Uncertainty Inference", () => {
    it("should return 'insufficient' for empty results", () => {
      const ranked = matchAndRank("xyzqwerty123nonexistent", { locale: "nl", maxResults: 5 });
      const level = inferUncertaintyLevel(ranked);
      expect(level).toBe("insufficient");
      const label = UNCERTAINTY_LABEL[level as keyof typeof UNCERTAINTY_LABEL];
      expect(label.nl).toBe("Onvoldoende informatie");
    });

    it("should return 'strong' when A-rated studies are present", () => {
      const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 5 });
      expect(ranked.length).toBeGreaterThan(0);
      const level = inferUncertaintyLevel(ranked);
      // krachttraining has A-rated studies
      expect(level).toBe("strong");
    });

    it("should return 'conflicting' when A and D ratings coexist", () => {
      // Simuleer: forceer een mix van A en D ratings
      const fakeRanked = [
        { study: { slug: "a1", title: "A study", authors: "", year: 2020, journal: "", doi: "", url: "", pmid: "" },
          context: { slug: "a1", title: "A study", topic: "test", summary: "", authors: "", year: 2020, journal: "", doi: "", url: "", rating: "A", pillar: "training" },
          matchReasons: ["keyword"], score: 10 },
        { study: { slug: "d1", title: "D study", authors: "", year: 2020, journal: "", doi: "", url: "", pmid: "" },
          context: { slug: "d1", title: "D study", topic: "test2", summary: "", authors: "", year: 2020, journal: "", doi: "", url: "", rating: "D", pillar: "training" },
          matchReasons: ["keyword"], score: 5 },
      ];
      // Cast as RankedStudy[] since we only need the rating field
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const level = inferUncertaintyLevel(fakeRanked as any);
      expect(level).toBe("conflicting");
    });
  });

  describe("Next Actions", () => {
    it("should build 'open-source' actions for matched studies (NL)", () => {
      const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 5 });
      expect(ranked.length).toBeGreaterThan(0);
      const actions = buildNextActions("krachttraining", "nl", ranked);

      // Should have open-source actions for top studies
      const openSourceActions = actions.filter((a: NextAction) => a.type === "open-source");
      expect(openSourceActions.length).toBeGreaterThan(0);
      expect(openSourceActions[0]!.href).toContain("/nl/onderzoeken/");
      // Labels should be Dutch
      expect(openSourceActions[0]!.label.nl).toContain("Bekijk:");
    });

    it("should build 'open-source' actions for matched studies (EN)", () => {
      const ranked = matchAndRank("krachttraining", { locale: "en", maxResults: 5 });
      expect(ranked.length).toBeGreaterThan(0);
      const actions = buildNextActions("krachttraining", "en", ranked);
      const openSourceActions = actions.filter((a: NextAction) => a.type === "open-source");
      expect(openSourceActions.length).toBeGreaterThan(0);
      expect(openSourceActions[0]!.label.en).toContain("View:");
    });

    it("should include a document action when studies found", () => {
      const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 5 });
      const actions = buildNextActions("krachttraining", "nl", ranked);
      const documentAction = actions.find((a) => a.type === "document");
      expect(documentAction).toBeDefined();
      expect(documentAction!.id).toBe("document");
    });

    it("should build investigate action when no studies match", () => {
      const ranked: import("@/lib/jarvis/intelligence").RankedStudy[] = [];
      const actions = buildNextActions("xyzqwerty123nonexistent", "nl", ranked);
      const investigateAction = actions.find((a: NextAction) => a.type === "investigate");
      expect(investigateAction).toBeDefined();
      expect(investigateAction!.href).toBe("/nl/onderzoeken");
    });

    it("should limit open-source actions to max 3", () => {
      const ranked = matchAndRank("spier", { locale: "nl", maxResults: 10 });
      const actions = buildNextActions("spier", "nl", ranked);
      const openSourceActions = actions.filter((a: NextAction) => a.type === "open-source");
      expect(openSourceActions.length).toBeLessThanOrEqual(3);
    });
  });

  describe("Fallback Response Intelligence Structure", () => {
    it("should include intelligence flow in fallback mode (NL)", async () => {
      vi.stubEnv("JARVIS_AI_PROVIDER", "");
      vi.stubEnv("JARVIS_AI_KEY", "");

      const response: JarvisResponse = await generateJarvisResponse("herstel spier", "nl");

      expect(response.source).toBe("fallback");
      expect(response.intelligence).toBeDefined();
      expect(response.intelligence!.question).toBeTruthy();
      expect(response.intelligence!.context).toBeTruthy();
      expect(response.intelligence!.analysis).toBeTruthy();
      expect(response.intelligence!.evidence).toBeTruthy();
      expect(response.intelligence!.uncertainty).toBeTruthy();
      expect(response.intelligence!.risk).toBeTruthy();
      expect(response.intelligence!.options).toBeTruthy();
      expect(response.intelligence!.nextAction).toBeTruthy();
      expect(response.uncertaintyLevel).toBeDefined();
      expect(response.nextActions).toBeDefined();
      expect(response.nextActions!.length).toBeGreaterThan(0);
    });

    it("should include uncertainty label matching the level", async () => {
      vi.stubEnv("JARVIS_AI_PROVIDER", "");
      vi.stubEnv("JARVIS_AI_KEY", "");

      const response = await generateJarvisResponse("herstel spier", "nl");
      const level = response.uncertaintyLevel!;
      const label = UNCERTAINTY_LABEL[level];
      expect(label).toBeDefined();
      expect(label.nl).toBeTruthy();
      expect(label.en).toBeTruthy();
    });
  });

  describe("CitedStudy includes practice field", () => {
    it("CitedStudy should include practice field when study has it", async () => {
      vi.stubEnv("JARVIS_AI_PROVIDER", "");
      vi.stubEnv("JARVIS_AI_KEY", "");

      const response = await generateJarvisResponse("krachttraining", "nl");
      expect(response.citedStudies.length).toBeGreaterThan(0);

      // The ACSM study (Rating A) should have a practice field
      const acsm = response.citedStudies.find((s) => s.slug.includes("acsm"));
      if (acsm) {
        expect(acsm.practice).toBeTruthy();
        expect(acsm.relevance).toBeTruthy();
      }
    });
  });
});
