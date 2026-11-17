import { describe, expect, it } from "vitest";

import nextConfig from "../../next.config";
import robots from "@/app/robots";
import { parseCspReports } from "./csp-report";
import { buildContentSecurityPolicy, cspEnforced, securityHeaders } from "./security-headers";

async function siteHeaders() {
  const policies = await nextConfig.headers?.();
  return policies?.find((policy) => policy.source === "/:path*")?.headers ?? [];
}

describe("transport and browser hardening", () => {
  it("does not advertise the framework", () => {
    expect(nextConfig.poweredByHeader).toBe(false);
  });

  it("sends HSTS for two years including subdomains", async () => {
    expect(await siteHeaders()).toContainEqual({
      key: "Strict-Transport-Security",
      value: "max-age=63072000; includeSubDomains",
    });
  });

  it("enforces the CSP (security-hardening 17-11-2026) and keeps reporting violations", async () => {
    const headers = await siteHeaders();
    expect(headers.some((h) => h.key === "Content-Security-Policy-Report-Only")).toBe(false);
    const csp = headers.find((h) => h.key === "Content-Security-Policy")?.value ?? "";
    for (const directive of ["default-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "report-uri /api/csp-report"]) {
      expect(csp).toContain(directive);
    }
    expect(csp).not.toContain("unsafe-eval");
  });

  it("falls back to report-only only with CSP_REPORT_ONLY=1, and upgrades requests only behind HTTPS", () => {
    expect(cspEnforced(undefined)).toBe(true);
    expect(cspEnforced("1")).toBe(false);
    expect(securityHeaders({ enforce: false }).some((h) => h.key === "Content-Security-Policy")).toBe(false);
    expect(buildContentSecurityPolicy({ enforce: true, https: true })).toContain("upgrade-insecure-requests");
    expect(buildContentSecurityPolicy({ enforce: true, https: false })).not.toContain("upgrade-insecure-requests");
  });

  it("allows only Google Analytics as an external source", () => {
    const external = buildContentSecurityPolicy().match(/(?:https|wss):\/\/[^\s;]+/g) ?? [];
    expect(new Set(external)).toEqual(new Set([
      "https://www.googletagmanager.com",
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
    ]));
  });

  it("reduces CSP reports to directive, blocked origin and page path", () => {
    expect(parseCspReports({
      "csp-report": {
        "document-uri": "https://rezahealthandperformance.nl/nl/contact?email=a@b.nl",
        "effective-directive": "connect-src",
        "blocked-uri": "https://tracker.example/pixel?id=1",
      },
    })).toEqual([{ directive: "connect-src", blocked: "https://tracker.example", page: "/nl/contact" }]);
  });
});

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
