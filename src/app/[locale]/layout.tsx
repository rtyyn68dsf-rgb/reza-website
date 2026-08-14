import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buildAlternates } from "@/lib/seo";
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
    // Voorheen ontbrak dit object volledig, waardoor Next.js terugviel op
    // een kale "summary"-kaart zonder beeld (klantreview 14-08-2026, punt
    // P2). `opengraph-image.tsx`/`twitter-image.tsx` in deze map leveren
    // het bijbehorende beeld automatisch aan.
    twitter: {
      card: "summary_large_image",
    },
  };
}

/**
 * LocalBusiness-structured data (klantreview 14-08-2026, punt P2 "Geen
 * structured data"; contactgegevens uit Masterdocument V2 §3). Was tot
 * 14-08-2026 een minimale `Organization` zonder adres/telefoon, omdat
 * die gegevens nog ontbraken.
 *
 * Bewust géén `streetAddress`/`postalCode`: het huidige trainingsadres
 * in Baarn hoort bij een strikt gescheiden andere onderneming
 * (Masterdocument V2 §3/§11 — geen kruisverwijzingen), en de postcode is
 * in de bron zelf nog onzeker ("3741?"). `addressLocality`/`areaServed`
 * dekken de lokale SEO-behoefte zonder een adres te claimen dat niet
 * (langdurig) van REZA is.
 */
function buildLocalBusinessJsonLd(locale: Locale, dictionary: ReturnType<typeof getDictionary>) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: dictionary.meta.siteName,
    url: `https://rezahealthandperformance.nl/${locale}`,
    logo: "https://rezahealthandperformance.nl/brand/reza-logo-nav.png",
    description: dictionary.meta.defaultDescription,
    telephone: "+31650909079",
    email: "info@rezahealthandperformance.nl",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Amersfoort",
      addressRegion: "Utrecht",
      addressCountry: "NL",
    },
    areaServed: [
      { "@type": "City", name: "Baarn" },
      { "@type": "City", name: "Amersfoort" },
      { "@type": "City", name: "Utrecht" },
      { "@type": "State", name: "Provincie Utrecht" },
    ],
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
  const localBusinessJsonLd = buildLocalBusinessJsonLd(typedLocale, dictionary);

  return (
    <html lang={locale} className={`${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* JSON-LD is geen uitvoerbare code, dus een kaal <script>-tag i.p.v.
            next/script (zie Next.js-richtlijn "How to implement JSON-LD"). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
        />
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
        {/*
         * Analytics/Search Console aansluiten (Masterdocument V2 §21,
         * P1; klantreview 14-08-2026, punt P2 "Onduidelijk of er iets
         * draait"). Vercel Analytics/Speed Insights gekozen als
         * pragmatische default: geen los account/site-ID nodig, werkt
         * automatisch zodra dit op Vercel draait, en verzamelt geen
         * persoonsgegevens/cookies (geen cookiebanner-vraagstuk). Search
         * Console-koppeling (domeinverificatie) is geen codewijziging en
         * blijft aan Roberto.
         */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
