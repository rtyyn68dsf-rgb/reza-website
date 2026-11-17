import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({
    "x-coach-id": "spoofed-coach",
    "x-coach-email": "attacker@example.invalid",
  })),
}));

import { getCurrentCoach } from "./auth";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("JARVIS coach authentication boundary", () => {
  it("never trusts coach headers in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    await expect(getCurrentCoach()).resolves.toBeNull();
  });

  it("never trusts coach headers in a Vercel preview", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    await expect(getCurrentCoach()).resolves.toBeNull();
  });

  it("keeps the explicit local development stub available", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("ENABLE_DEV_COACH_INJECTION", "true");

    await expect(getCurrentCoach()).resolves.toMatchObject({ coachId: "spoofed-coach" });
  });
});
