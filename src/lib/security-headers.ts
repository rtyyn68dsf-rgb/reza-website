/**
 * Transport- en browserbeveiliging voor rezahealthandperformance.nl, op één plek zodat
 * next.config.ts en de tests dezelfde bron lezen.
 *
 * CSP staat bewust in Report-Only (besluit Roberto 25-09-2026): een week
 * meten wat de browser zou blokkeren, daarna pas afdwingen. Overtredingen
 * gaan naar /api/csp-report en verschijnen als één geanonimiseerde
 * logregel in Vercel.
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

export function buildContentSecurityPolicy(env: { isPreview?: boolean } = {}): string {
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
    // `upgrade-insecure-requests` pas toevoegen bij het afdwingen: in
    // Report-Only negeert de browser hem en logt hij een consolefout.
    "report-uri": [CSP_REPORT_PATH],
  };
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");
}

/**
 * HSTS: twee jaar, inclusief subdomeinen. Alle subdomeinen van
 * rezahealthandperformance.nl die een website serveren draaien op
 * Vercel met HTTPS (www, profiel). `preload` staat er bewust niet in: dat is praktisch
 * onomkeerbaar en vraagt een apart besluit.
 */
export const HSTS_VALUE = "max-age=63072000; includeSubDomains";

export function securityHeaders(env: { isPreview?: boolean } = {}): Header[] {
  return [
    { key: "Strict-Transport-Security", value: HSTS_VALUE },
    { key: "Content-Security-Policy-Report-Only", value: buildContentSecurityPolicy(env) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}
