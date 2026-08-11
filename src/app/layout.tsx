import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Display-lettertype voor koppen/hero (Fraunces — warme, editoriale
 * contrastserif). Roberto vroeg expliciet om een luxueuzere uitstraling;
 * Inter Tight (gedeeld met de REZA-app) blijft de UI-/bodyfont voor
 * merkconsistentie tussen app en website, maar grote koppen krijgen nu
 * een serif met karakter i.p.v. dezelfde grotesk als de knoppen en
 * bodytekst. Variabel geladen (geen vast gewicht) voor optische grootte
 * die met het lettergewicht meebeweegt.
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rezahealthandperformance.nl"),
  title: {
    default: "REZA Health & Performance",
    template: "%s — REZA Health & Performance",
  },
  description:
    "Persoonlijke 1-op-1 en 1-op-2 begeleiding op het gebied van kracht, gezondheid en prestatie.",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "REZA Health & Performance",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${interTight.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
