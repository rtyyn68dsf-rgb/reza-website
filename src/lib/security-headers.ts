/**
 * Transport- en browserbeveiliging voor rezahealthandperformance.nl, op één plek zodat
 * next.config.ts en de tests dezelfde bron lezen.
 *
 * CSP mat sinds 25-09-2026 in Report-Only (besluit Roberto). Sinds de
 * security-hardening van 17-11-2026 dwingt de site hem af, na een
 * browsertest op alle sitemap-routes (scripts/csp-browser-check.mjs).
 * Overtredingen gaan nog steeds naar /api/csp-report en verschijnen als
 * één geanonimiseerde logregel in Vercel.
 *
 * Terugvaloptie zonder codewijziging: zet in Vercel `CSP_REPORT_ONLY=1`
 * en deploy opnieuw; dan meet de site weer alleen.
 *
 * Toegestane externe bronnen, en waarom:
 * - Google Analytics (gtag.js + meet-endpoints): laadt alleen na
 *   toestemming, zie components/analytics/AnalyticsConsent.tsx.
 * - vercel.live: de Vercel-toolbar, uitsluitend op preview-deployments.
 *
 * 'unsafe-inline' in script-src is voorlopig nodig voor de inline scripts
 * van Next.js en de JSON-LD. Een nonce-CSP zou elke pagina dynamisch maken
 * (geen statische CDN-cache meer); die afweging maken we na de meetweek.
 */

type Header = { key: string; value: string };

const GOOGLE_ANALYTICS = {
  script: ["https://www.googletagmanager.com"],
  connect: [
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
  ],
  img: ["https://www.googletagmanager.com", "https://*.google-analytics.com"],
};

const VERCEL_TOOLBAR = ["https://vercel.live", "wss://ws-us3.pusher.com"];

export const CSP_REPORT_PATH = "/api/csp-report";

export type CspEnv = { isPreview?: boolean; enforce?: boolean; https?: boolean };

export function buildContentSecurityPolicy(env: CspEnv = {}): string {
  const preview = env.isPreview ? VERCEL_TOOLBAR : [];
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    "object-src": ["'none'"],
    "script-src": ["'self'", "'unsafe-inline'", ...GOOGLE_ANALYTICS.script, ...preview],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...GOOGLE_ANALYTICS.img, ...preview],
    "font-src": ["'self'", "data:"],
    "connect-src": ["'self'", ...GOOGLE_ANALYTICS.connect, ...preview],
    "frame-src": env.isPreview ? ["https://vercel.live"] : ["'none'"],
    "manifest-src": ["'self'"],
    "media-src": ["'self'"],
    "worker-src": ["'self'", "blob:"],
    "report-uri": [CSP_REPORT_PATH],
  };
  const parts = Object.entries(directives).map(([name, values]) => [name, ...values].join(" "));
  // Alleen bij afdwingen en achter HTTPS: in Report-Only negeert de browser
  // hem, en op een lokale http-test zou hij elke subresource breken.
  if (env.enforce && env.https) parts.push("upgrade-insecure-requests");
  return parts.join("; ");
}

/**
 * HSTS: twee jaar, inclusief subdomeinen. Alle subdomeinen van
 * rezahealthandperformance.nl die een website serveren draaien op
 * Vercel met HTTPS (www, profiel). `preload` staat er bewust niet in: dat is praktisch
 * onomkeerbaar en vraagt een apart besluit.
 */
export const HSTS_VALUE = "max-age=63072000; includeSubDomains";

/** Afdwingen is de standaard; alleen `CSP_REPORT_ONLY=1` zet meten terug. */
export function cspEnforced(reportOnlyFlag: string | undefined): boolean {
  return reportOnlyFlag !== "1" && reportOnlyFlag !== "true";
}

export function securityHeaders(env: CspEnv = {}): Header[] {
  const enforce = env.enforce ?? true;
  return [
    { key: "Strict-Transport-Security", value: HSTS_VALUE },
    {
      key: enforce ? "Content-Security-Policy" : "Content-Security-Policy-Report-Only",
      value: buildContentSecurityPolicy({ ...env, enforce }),
    },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}
