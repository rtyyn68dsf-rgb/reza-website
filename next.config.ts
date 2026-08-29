import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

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
