import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Gedeeld og:image/twitter:image voor elke [locale]-route (klantreview
 * 14-08-2026, punt P2 "Geen og:image"). Elke pagina zonder eigen
 * `opengraph-image` in een dieper route-segment valt hierop terug, dus
 * een gedeelde link (WhatsApp, LinkedIn, Instagram-bio) toont voortaan
 * altijd een gemerkt beeld i.p.v. een kale tekstregel.
 *
 * `twitter-image.tsx` hergebruikt deze module 1-op-1 (zie dat bestand) —
 * geen aparte afbeelding nodig, wél de correcte twitter:image-tags.
 *
 * Bewust géén fotografie: die ontbreekt nog sitebreed (P0-3). Dit is een
 * typografisch beeld met het bestaande merkmerk en de kleurtokens uit
 * DESIGN.md — geen nep-fotografie verzonnen. Zodra er echte fotografie
 * is, is dit een logische plek om die te gebruiken.
 */
export const alt = "REZA Health & Performance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(join(process.cwd(), "public/brand/reza-logo-nav.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

// Zonder deze export rendert Next.js het beeld on-demand i.p.v. het per
// locale statisch te bouwen (zelfde reden als `generateStaticParams` in
// layout.tsx).
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dictionary = getDictionary((locales.includes(locale as Locale) ? locale : "nl") as Locale);
  const { hero } = dictionary.home;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0b0c0e",
          color: "#eaeaea",
          fontFamily: "sans-serif",
          padding: "56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(212,175,55,0.35)",
            padding: "56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <img src={logoSrc} width={48} height={48} alt="" />
            <span
              style={{
                fontSize: 18,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#d4af37",
              }}
            >
              {dictionary.meta.siteName}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "920px" }}>
            <span style={{ fontSize: 52, lineHeight: 1.18, color: "#eaeaea" }}>{hero.title}</span>
            <span style={{ fontSize: 24, lineHeight: 1.5, color: "#9a9a9a" }}>{dictionary.meta.defaultDescription}</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
