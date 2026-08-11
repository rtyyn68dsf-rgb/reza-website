import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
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
    <html lang="nl" className={`${interTight.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
