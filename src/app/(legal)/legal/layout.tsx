import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { LegalHeader } from "@/components/legal/Header";
import { LegalFooter } from "@/components/legal/Footer";
import "./legal-globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/*
 * REZA Legal bevindt zich in de brainstorm-/learningfase (zie ⚖️ REZA
 * Legal in Notion) — nog geen operationele onderneming, geen commerciële
 * lancering. Bewust uitgesloten van indexering tot Roberto besluit dat de
 * site klaar is om gevonden te worden.
 */
export const metadata: Metadata = {
  title: {
    default: "REZA Legal",
    template: "%s | REZA Legal",
  },
  description:
    "Juridische expertise voor een wereld waarin technologie, AI en regelgeving steeds dichter bij elkaar komen.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LegalRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${dmSans.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LegalHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <LegalFooter />
      </body>
    </html>
  );
}
