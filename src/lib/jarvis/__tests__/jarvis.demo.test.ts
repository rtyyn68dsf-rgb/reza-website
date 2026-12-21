import { describe, it, expect, vi } from "vitest";

// Mock server-only voor headlesse testing
vi.mock("server-only", () => ({}));

// Mock next/headers — headers() retourneert null voor alle coach headers (MVP)
vi.mock("next/headers", () => ({
  headers: () => ({
    get: () => null,
  }),
}));

import { getAllStudies, studyCount } from "@/lib/jarvis/data-access";
import { matchAndRank, summarizePractice } from "@/lib/jarvis/intelligence";
import { generateJarvisResponse } from "@/lib/jarvis/orchestrator";
import { jarvisFaqs, getFaqLabel } from "@/lib/jarvis/faq";
import { getHealthData } from "@/lib/jarvis/health-bridge";

describe("JARVIS Integration Demo", () => {
  it("L1: Data Access — library stats", () => {
    const all = getAllStudies();
    // studies60 (60) + studies100 (92 after 8 duplicate/removal) + 12 uit PR #2 + 3 uit de actualiteitenronde = 167; 23-09-2026 twee ingetrokken = 165 total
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
    expect(studyCount).toBe(189);
  });

  it("L2: Intelligence — matchAndRank", () => {
    const ranked = matchAndRank("krachttraining", { locale: "nl", maxResults: 3 });
    expect(ranked.length).toBe(3);
    if (ranked.length > 0) {
      const summary = summarizePractice(ranked[0]!.study, ranked[0]!.context);
      expect(summary).toBeTruthy();
    }
  });

  it("L3: Orchestrator — fallback mode (no AI key)", async () => {
    vi.stubEnv("JARVIS_AI_PROVIDER", "");
    vi.stubEnv("JARVIS_AI_KEY", "");

    const response = await generateJarvisResponse("krachttraining herstel", "nl");

    expect(response.source).toBe("fallback");
    expect(response.answer).toBeTruthy();
    // citedStudies kan 0 zijn als matchAndRank geen keyword-match vindt
    // in fallback mode (statische FAQ is query-gebonden, niet study-gebonden)
  });

  it("L3: Orchestrator — fallback on AI provider failure", async () => {
    vi.stubEnv("JARVIS_AI_PROVIDER", "test");
    vi.stubEnv("JARVIS_AI_BASE_URL", "http://localhost:99999");
    vi.stubEnv("JARVIS_AI_KEY", "fake-key");
    vi.stubEnv("JARVIS_AI_MODEL", "test-model");

    const response = await generateJarvisResponse("stress cortisol", "en");

    expect(response.source).toBe("fallback");
  });

  it("L4: FAQ presets loaded", () => {
    expect(jarvisFaqs.length).toBe(6);
    expect(getFaqLabel(jarvisFaqs[0]!, "nl")).toContain("Krachttraining");
    expect(getFaqLabel(jarvisFaqs[0]!, "en")).toContain("Strength");
  });

  it("L4: requiresAuth FAQ entry exists for Fase 3", () => {
    const authEntry = jarvisFaqs.find((f) => f.requiresAuth);
    expect(authEntry).toBeDefined();
  });

  it("Fase 3: Health bridge returns error in MVP (no config)", async () => {
    const originalUrl = process.env.REZA_HEALTH_API_URL;
    const originalKey = process.env.REZA_HEALTH_API_KEY;
    process.env.REZA_HEALTH_API_URL = "";
    process.env.REZA_HEALTH_API_KEY = "";

    const result = await getHealthData();

    process.env.REZA_HEALTH_API_URL = originalUrl;
    process.env.REZA_HEALTH_API_KEY = originalKey;

    expect(result.data).toBeNull();
    expect(result.error).toBeTruthy();
  });
});
