import type { NextConfig } from "next";
import { cspEnforced, securityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  /** Geen `X-Powered-By: Next.js`: vertelt aanvallers gratis welk framework draait. */
  poweredByHeader: false,

  async redirects() {
    const legalCampaign =
      "https://rezalegal.nl/ai-solutions?utm_source=reza_health&utm_medium=referral&utm_campaign=brand_separation";
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.rezahealthandperformance\\.nl" }],
        destination: "https://rezahealthandperformance.nl/:path*",
        permanent: true,
      },
      // Ingetrokken 23-09-2026: de opgegeven bron (DOI 10.3389/fspor.2025.1536360) is een
      // enquête onder 154 physique-atleten, geen meta-analyse; de getoonde conclusie was
      // niet uit die bron herleidbaar. Tijdelijke redirect naar de bibliotheek.
      // Samengevoegd 23-09-2026: dit record was een dubbele opname van Grgic et al. 2022
      // (DOI 10.1016/j.jshs.2021.01.007), met een onjuiste DOI en auteurslijst.
      { source: "/:locale(nl|en)/onderzoeken/trainen-tot-falen-versus-niet-falen-kracht-hypertrofie", destination: "/:locale/onderzoeken/trainen-tot-spierfalen-kracht-hypertrofie", permanent: true },
      { source: "/:locale(nl|en)/onderzoeken/wekelijks-setvolume-per-spiergroep-2025", destination: "/:locale/onderzoeken", permanent: false },
      { source: "/:locale(nl|en)/onderzoeken/issn-position-stand-diëten-lichaamssamenstelling", destination: "/:locale/onderzoeken/issn-position-stand-dieten-lichaamssamenstelling", permanent: true },
      { source: "/:locale(nl|en)/onderzoeken/issn-position-stand-di%C3%ABten-lichaamssamenstelling", destination: "/:locale/onderzoeken/issn-position-stand-dieten-lichaamssamenstelling", permanent: true },
      // Koerswijziging 11-11-2026: geen 1-op-1/1-op-2-training meer. Oude dienstpagina's
      // verwijzen permanent door, zodat zoekresultaten en gedeelde links blijven werken.
      { source: "/:locale(nl|en)/begeleiding", destination: "/:locale/personal-training", permanent: false },
      { source: "/:locale(nl|en)/werkwijze", destination: "/:locale/groepslessen", permanent: true },
      { source: "/:locale(nl|en)/maaltijdbriefing", destination: "/:locale", permanent: true },
      // Strength Tracker van de site af (18-12-2026, besluit Roberto): oude adressen naar de homepage.
      { source: "/:locale(nl|en)/strength-log", destination: "/:locale", permanent: true },
      { source: "/:locale(nl|en)/strength-tracker", destination: "/:locale", permanent: true },
      { source: "/flows", destination: legalCampaign, permanent: true },
      { source: "/:locale(nl|en)/flows", destination: legalCampaign, permanent: true },
      { source: "/ai-solutions", destination: legalCampaign, permanent: true },
      { source: "/:locale(nl|en)/ai-solutions", destination: legalCampaign, permanent: true },
      {
        source: "/:locale(nl|en)/flows/:slug",
        destination:
          "https://rezalegal.nl/ai-solutions/:slug?utm_source=reza_health&utm_medium=referral&utm_campaign=brand_separation",
        permanent: true,
      },
    ];
  },

  /**
   * Security headers (REZA-regel "security en privacy by design",
   * Foutenpreventie-sectie 8 "Techniek"). De waarden en de onderbouwing
   * staan in src/lib/security-headers.ts, inclusief de afdwingende CSP
   * (sinds 17-11-2026; terugval: CSP_REPORT_ONLY=1).
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({
          isPreview: process.env.VERCEL_ENV === "preview",
          enforce: cspEnforced(process.env.CSP_REPORT_ONLY),
          https: process.env.VERCEL === "1",
        }),
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/api/jarvis/health-data",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
    ];
  },
};

export default nextConfig;
