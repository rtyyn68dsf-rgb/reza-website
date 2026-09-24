import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  async redirects() {
    const legalCampaign =
      "https://rezalegal.nl/ai-solutions?utm_source=reza_health&utm_medium=referral&utm_campaign=brand_separation";
    return [
      // Ingetrokken 23-09-2026: de opgegeven bron (DOI 10.3389/fspor.2025.1536360) is een
      // enquête onder 154 physique-atleten, geen meta-analyse; de getoonde conclusie was
      // niet uit die bron herleidbaar. Tijdelijke redirect naar de bibliotheek.
      // Samengevoegd 23-09-2026: dit record was een dubbele opname van Grgic et al. 2022
      // (DOI 10.1016/j.jshs.2021.01.007), met een onjuiste DOI en auteurslijst.
      { source: "/:locale(nl|en)/onderzoeken/trainen-tot-falen-versus-niet-falen-kracht-hypertrofie", destination: "/:locale/onderzoeken/trainen-tot-spierfalen-kracht-hypertrofie", permanent: true },
      { source: "/:locale(nl|en)/onderzoeken/wekelijks-setvolume-per-spiergroep-2025", destination: "/:locale/onderzoeken", permanent: false },
      { source: "/:locale(nl|en)/onderzoeken/issn-position-stand-diëten-lichaamssamenstelling", destination: "/:locale/onderzoeken/issn-position-stand-dieten-lichaamssamenstelling", permanent: true },
      { source: "/:locale(nl|en)/onderzoeken/issn-position-stand-di%C3%ABten-lichaamssamenstelling", destination: "/:locale/onderzoeken/issn-position-stand-dieten-lichaamssamenstelling", permanent: true },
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
   * Basale security headers (REZA-regel "security en privacy by design",
   * Foutenpreventie-sectie 8 "Techniek"). Vercel zet zelf al
   * Strict-Transport-Security; dit vult de headers aan die Next.js niet
   * standaard meestuurt. Geen CSP hier — de site gebruikt geen externe
   * scripts/embeds, en een te strikte CSP zonder audit kan makkelijker
   * dingen breken (bv. next/font, Vercel-analytics) dan het oplevert.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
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
