import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

import { proxy } from "./proxy";

function forwardedRequestHeaders(response: Response): Headers {
  const headers = new Headers();
  const overridden = response.headers.get("x-middleware-override-headers")?.split(",") ?? [];

  for (const rawName of overridden) {
    const name = rawName.trim();
    const value = response.headers.get(`x-middleware-request-${name}`);
    if (name && value !== null) headers.set(name, value);
  }

  return headers;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("JARVIS proxy identity boundary", () => {
  it("strips coach identity headers supplied by a public caller", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    const response = proxy(new NextRequest("https://rezahealthandperformance.nl/api/jarvis/health-data", {
      headers: {
        "x-coach-id": "spoofed-coach",
        "x-coach-email": "attacker@example.com",
        "x-coach-name": "Spoofed",
        "x-coach-locale": "en",
        "x-request-id": "preserved",
      },
    }));
    const forwarded = forwardedRequestHeaders(response);

    expect(forwarded.get("x-coach-id")).toBeNull();
    expect(forwarded.get("x-coach-email")).toBeNull();
    expect(forwarded.get("x-coach-name")).toBeNull();
    expect(forwarded.get("x-coach-locale")).toBeNull();
    expect(forwarded.get("x-request-id")).toBe("preserved");
  });

  it("injects fixed coach identity only for explicit local development", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    const response = proxy(new NextRequest("http://localhost:3000/api/jarvis/health-data"));
    const forwarded = forwardedRequestHeaders(response);

    expect(forwarded.get("x-coach-id")).toBe("dev-coach-001");
    expect(forwarded.get("x-coach-email")).toBe("roberto@rezahealthandperformance.nl");
  });

  it("never injects a mock identity in a Vercel preview", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    const response = proxy(new NextRequest("https://preview.example/api/jarvis/health-data"));
    const forwarded = forwardedRequestHeaders(response);

    expect(forwarded.get("x-coach-id")).toBeNull();
    expect(forwarded.get("x-coach-email")).toBeNull();
  });
});
