import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buildAlternates } from "@/lib/seo";
import "../globals.css";

/*
 * Was Inter Tight — directe klantfeedback (11 aug 2026): "het lettertype
 * is nu zo blokkerig". Inter Tight is een strak geometrisch grotesk met
 * krappe letterspatiëring, precies het "blokkerige" gevoel. Plus Jakarta
 * Sans heeft rondere, humanistische lettervormen (zachtere terminals)
 * die beter aansluiten bij "rust + vertrouwen + kracht + menselijke
 * warmte" — zonder in te leveren op leesbaarheid/professionaliteit voor
 * UI-tekst. Fraunces (het warme, editoriale serif voor koppen) blijft
 * ongewijzigd. Let op: de REZA-app moet dezelfde font-swap krijgen om
 * merk-eenheid te behouden (zie AGENTS.md-notitie in dit project).
 */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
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
    // Geen `images` hier nodig: `[locale]/opengraph-image.tsx` (Next.js
    // file convention) voegt og:image/twitter:image automatisch toe.
    // Zonder expliciete twitter-config valt Twitter terug op "summary"
    // (kleine thumbnail) i.p.v. de grote kaart die bij een 1200×630-OG-
    // image hoort.
    twitter: {
      card: "summary_large_image",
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
    <html lang={locale} className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Header locale={typedLocale} dictionary={dictionary} />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer locale={typedLocale} dictionary={dictionary} />
      </body>
    </html>
  );
}
