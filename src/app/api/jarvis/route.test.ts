import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { generateJarvisResponse } = vi.hoisted(() => ({
  generateJarvisResponse: vi.fn(),
}));

vi.mock("@/lib/jarvis/orchestrator", () => ({ generateJarvisResponse }));
vi.mock("@/lib/jarvis/faq", () => ({ jarvisFaqs: [] }));

import { GET, POST } from "./route";

function request(body: BodyInit | null, init: RequestInit = {}) {
  return new NextRequest("https://rezahealthandperformance.nl/api/jarvis", {
    method: "POST",
    body,
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": `192.0.2.${Math.floor(Math.random() * 200) + 1}`,
      ...init.headers,
    },
  });
}

beforeEach(() => {
  generateJarvisResponse.mockReset();
  generateJarvisResponse.mockResolvedValue({
    answer: "test",
    citedStudies: [],
    source: "fallback",
    generatedAt: "2026-08-28T00:00:00.000Z",
  });
});

describe("JARVIS public API kill switch", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is closed on production unless explicitly enabled", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("JARVIS_PUBLIC_API_ENABLED", "");

    const post = await POST(request(JSON.stringify({ query: "herstel" })));
    const get = await GET(new NextRequest("https://rezahealthandperformance.nl/api/jarvis?locale=nl"));

    expect(post.status).toBe(404);
    expect(get.status).toBe(404);
    expect(generateJarvisResponse).not.toHaveBeenCalled();
  });

  it("opens on production only with JARVIS_PUBLIC_API_ENABLED=true", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("JARVIS_PUBLIC_API_ENABLED", "true");

    const response = await POST(request(JSON.stringify({ query: "herstel" })));

    expect(response.status).toBe(200);
  });

  it("stays available on previews for testing", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");

    const response = await POST(request(JSON.stringify({ query: "herstel" })));

    expect(response.status).toBe(200);
  });
});

describe("POST /api/jarvis input boundary", () => {
  it("rejects non-JSON content", async () => {
    const response = await POST(request("query=test", {
      headers: { "content-type": "application/x-www-form-urlencoded" },
    }));

    expect(response.status).toBe(415);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(generateJarvisResponse).not.toHaveBeenCalled();
  });

  it("returns a client error for malformed JSON", async () => {
    const response = await POST(request("{"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: "Ongeldige JSON." });
    expect(generateJarvisResponse).not.toHaveBeenCalled();
  });

  it.each([
    [{ query: "test", pillars: ["training", "voeding"] }, "Ongeldige pijlerfilter."],
    [{ query: "test", pillars: ["onbekend"] }, "Ongeldige pijlerfilter."],
    [{ query: "test", minRating: "E" }, "Ongeldige minimumrating."],
    [{ query: "test", maxResults: 1000 }, "maxResults moet een geheel getal van 1 tot en met 10 zijn."],
  ])("rejects unsupported filters: %o", async (payload, error) => {
    const response = await POST(request(JSON.stringify(payload)));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error });
    expect(generateJarvisResponse).not.toHaveBeenCalled();
  });

  it("passes a bounded, normalized request to the orchestrator", async () => {
    const response = await POST(request(JSON.stringify({
      query: "  herstel  ",
      locale: "en",
      pillars: ["herstel"],
      minRating: "B",
      maxResults: 3,
    })));

    expect(response.status).toBe(200);
    expect(generateJarvisResponse).toHaveBeenCalledWith("herstel", "en", {
      locale: "en",
      pillar: "herstel",
      minRating: "B",
      maxResults: 3,
    });
  });

  it("does not log provider error messages that may contain secrets", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    generateJarvisResponse.mockRejectedValueOnce(new Error("provider failed with token SECRET_MARKER"));

    const response = await POST(request(JSON.stringify({ query: "herstel" })));

    expect(response.status).toBe(500);
    expect(log).toHaveBeenCalledWith("[/api/jarvis] Fout:", "Error");
    expect(JSON.stringify(log.mock.calls)).not.toContain("SECRET_MARKER");
    log.mockRestore();
  });
});
