import { ImageResponse } from "next/og";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/*
 * Dynamische OG-/Twitter-afbeelding, per locale (Next.js file convention —
 * geldt voor elke pagina onder `[locale]` tenzij een dieper genest bestand
 * die overschrijft, wat hier bewust niet gebeurt: één gemerkte kaart is
 * genoeg, geen aparte afbeelding per subpagina nodig). Er bestond vóór deze
 * wijziging geen enkele og:image/twitter:image sitebreed.
 *
 * Bewust geen foto/asset-bestand ingeladen (geen `readFile`, geen
 * Node.js-runtime nodig) — alleen tekst + CSS-vormen in dezelfde
 * zwart/goud-taal als de rest van de site (DESIGN.md), zodat dit exact zo
 * betrouwbaar bouwt als de rest van de statisch gegenereerde pagina's en
 * niet afhankelijk is van een extern lettertype-fetch tijdens de build
 * (zie Productieklaar-audit §🟡.5 over dezelfde build-time-afhankelijkheid
 * bij Google Fonts).
 */
export const alt = "REZA Health & Performance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#121212",
          backgroundImage: "radial-gradient(60% 60% at 50% 0%, rgba(212,175,55,0.18), transparent 70%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#d4af37",
            fontFamily: "Helvetica, Arial, sans-serif",
            fontWeight: 600,
          }}
        >
          REZA
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, color: "#ffffff", lineHeight: 1.08 }}>{dictionary.meta.siteName}</div>
          <div
            style={{
              fontSize: 30,
              color: "#b7b7b7",
              maxWidth: 900,
              lineHeight: 1.4,
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            {dictionary.home.hero.lead}
          </div>
        </div>

        <div style={{ display: "flex", height: 4, width: 220, background: "#d4af37" }} />
      </div>
    ),
    { ...size },
  );
}
