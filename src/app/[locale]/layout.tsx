import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/Header";
import { pickHeaderDictionary } from "@/components/layout/header-dictionary";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsConsent } from "@/components/analytics/AnalyticsConsent";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { buildAlternates, buildOrganizationJsonLd } from "@/lib/seo";
import { newsreader, plusJakarta } from "@/fonts";
import "../globals.css";
import "../diepte.css";
import { Diepteveld } from "@/components/diepte/Diepteveld";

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
    // Machineleesbaar voorbehoud tekst- en datamining (art. 15o Auteurswet);
    // blokkeert geen zoekmachines. Zie /disclaimer.
    other: {
      "tdm-reservation": "1",
      "tdm-policy": `https://rezahealthandperformance.nl/${locale}/disclaimer#links-ie`,
    },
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
    <html lang={locale} className={`${plusJakarta.variable} ${newsreader.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background text-fg">
        <Diepteveld />
        {/* Site-brede Organization JSON-LD (Fase 5, technische
            inventarisatie 20-08-2026: "JSON-LD structured data" ontbrak
            sitebreed). Eén keer per pagina, in de layout i.p.v. per
            route herhaald. */}
        <script
          type="application/ld+json"
           
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationJsonLd({ email: dictionary.contact.email })) }}
        />
        {/* Toetsenbordgebruikers kunnen zo de header/nav overslaan; alleen
            zichtbaar bij focus (WCAG 2.4.1 "Bypass Blocks"). */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-[var(--radius-control)] focus:bg-gold focus:px-5 focus:py-3 focus:font-semibold focus:text-background"
        >
          {dictionary.a11y.skipToContent}
        </a>
        <Header locale={typedLocale} dictionary={pickHeaderDictionary(dictionary)} />
        <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
          {children}
        </main>
        <Footer locale={typedLocale} dictionary={dictionary} />
        <AnalyticsConsent
          measurementId="G-WK1556JN37"
          privacyHref={`/${typedLocale}/privacy`}
          brand="health"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
