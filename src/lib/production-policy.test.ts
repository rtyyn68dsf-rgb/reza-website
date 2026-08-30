import { describe, expect, it } from "vitest";

import nextConfig from "../../next.config";
import robots from "@/app/robots";

describe("production response policies", () => {
  it("prevents framing and MIME sniffing site-wide", async () => {
    const policies = await nextConfig.headers?.();
    const globalHeaders = policies?.find((policy) => policy.source === "/:path*")?.headers;

    expect(globalHeaders).toEqual(expect.arrayContaining([
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
    ]));
  });

  it("keeps API responses out of search indexes", async () => {
    const policies = await nextConfig.headers?.();
    const apiHeaders = policies?.find((policy) => policy.source === "/api/:path*")?.headers;

    expect(apiHeaders).toContainEqual(
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
    );
  });

  it("keeps every health-data response out of shared caches", async () => {
    const policies = await nextConfig.headers?.();
    const healthDataHeaders = policies?.find(
      (policy) => policy.source === "/api/jarvis/health-data",
    )?.headers;

    expect(healthDataHeaders).toContainEqual(
      { key: "Cache-Control", value: "private, no-store, max-age=0" },
    );
  });

  it("keeps public pages crawlable while excluding API routes", () => {
    const policy = robots();

    expect(policy.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    });
    expect(policy.sitemap).toBe("https://rezahealthandperformance.nl/sitemap.xml");
  });
});
