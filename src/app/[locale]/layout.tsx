import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JarvisChatWidget } from "@/components/jarvis/ChatWidget";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAlternates, buildOrganization } from "@/lib/seo";
import "../globals.css";

/*
 * Was Inter Tight — directe klantfeedback (11 aug 2026): "het lettertype
 * is nu zo blokkerig". Plus Jakarta Sans heeft rondere, humanistische
 * lettervormen (zachtere terminals) die beter aansluiten bij "rust +
 * vertrouwen + kracht + menselijke warmte" — zonder in te leveren op
 * leesbaarheid/professionaliteit voor UI-tekst. Blijft ongewijzigd onder
 * de 14-08-2026-pivot naar Concept 1: The Private Atelier (zie
 * DESIGN.md), die alleen het kop-lettertype vervangt.
 *
 * Playfair Display vervangt Fraunces als display-serif voor koppen
 * (14-08-2026-pivot, richtlijn 2B1) — alleen "normal", geen "italic"
 * subset meer nodig, want cursieve koppen zijn expliciet verboden.
 * Let op: de REZA-app deelt dit token nog niet met de website, zie
 * DESIGN.md-notitie over de pivot.
 */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dictionary = getDictionary(locale as Locale);

  return {
    metadataBase: new URL("https://rezahealthandperformance.nl"),
    title: {
      default: dictionary.meta.siteName,
      template: `%s | ${dictionary.meta.siteName}`,
    },
    description: dictionary.meta.defaultDescription,
    // Fallback voor routes die zelf geen `alternates` teruggeven; elke
    // pagina onder deze layout zet via `buildAlternates` haar eigen,
    // padspecifieke canonical (zie src/lib/seo.ts).
    alternates: buildAlternates(locale as Locale, ""),
    openGraph: {
      type: "website",
      locale: locale === "nl" ? "nl_NL" : "en_US",
      siteName: dictionary.meta.siteName,
    },
    // Organization schema wordt geïnjecteerd via <JsonLd> component in de
    // component tree hieronder — Next.js App Router serialiseert
    // generateMetadata.other als <meta> tags (niet <script>), wat Google
    // niet als structured data herkent.
    // Zie: src/components/seo/JsonLd.tsx
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const typedLocale = locale as Locale;
  const dictionary = getDictionary(typedLocale);

  return (
    <html lang={locale} className={`${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* Site-brede Structured Data: Organization (schema.org).
            Geinjecteerd via <JsonLd> component — Next.js verplaatst
            <script type="application/ld+json"> automatisch naar <head>.
            Zie src/lib/seo.ts buildOrganization(). Placeholder-afhankelijkheid:
            adres/telefoon/e-mail wachten op content-pack/07 E1. */}
        <JsonLd data={buildOrganization()} />
        {/* Toetsenbordgebruikers kunnen zo de header/nav overslaan; alleen
            zichtbaar bij focus (WCAG 2.4.1 "Bypass Blocks"). */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-gold focus:px-4 focus:py-2 focus:text-background focus:outline-none"
        >
          {dictionary.a11y.skipToContent}
        </a>
        <Header locale={typedLocale} dictionary={dictionary} />
        {/* pt-[70px] compenseert de fixed header (richtlijn: navbar is fixed
            i.p.v. sticky, dus neemt geen ruimte meer in de document flow in). */}
        <main id="main-content" className="flex flex-1 flex-col pt-[70px]">
          {children}
        </main>
        <Footer locale={typedLocale} dictionary={dictionary} />
        {/* JARVIS chat widget — floating, zichtbaar op alle /[locale] routes */}
        <JarvisChatWidget locale={typedLocale} />
        <Analytics />
      </body>
    </html>
  );
}
