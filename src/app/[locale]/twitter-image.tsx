/**
 * Zelfde beeld als `opengraph-image.tsx` (zie dat bestand voor de
 * motivatie) — hergebruikt hier zodat `twitter:image` niet losraakt van
 * `og:image`. Klantreview 14-08-2026, punt P2: "Twitter-card staat op
 * summary" (geen beeld) omdat er nooit een og:image was; nu beide.
 */
export { alt, size, contentType, generateStaticParams, default } from "./opengraph-image";
