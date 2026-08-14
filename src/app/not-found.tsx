import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "./globals.css";

/**
 * Root-level 404, buiten de `[locale]`-segment layout om — nodig omdat
 * `[locale]/not-found.tsx` alleen wordt gebruikt voor paden die de
 * `[locale]`-route zelf matchen (bv. één onbekend segment als `/xyz`).
 * Een pad met meerdere segmenten dat nergens op matcht (bv. `/foo/bar`)
 * valt terug op dít bestand; zonder root-`not-found.tsx` toont Next.js
 * daar zijn eigen ongestylede standaard 404-pagina, wat middenin een
 * verder volledig gemerkte donker/goud-site opvalt (Productieklaar-audit,
 * 12 augustus 2026). Importeert daarom zelf `globals.css` en de
 * merklettertypes (`[locale]/layout.tsx` wordt hier niet doorlopen) en
 * gebruikt dezelfde standaardtaal-aanpak als `[locale]/not-found.tsx`, om
 * dezelfde reden: Next.js kan dit bestand geen route-params meegeven.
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

export default function RootNotFound() {
  const dictionary = getDictionary(defaultLocale);

  return (
    <html lang={defaultLocale} className={`${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <main className="flex flex-1 flex-col">
          <Container width="article" className="flex min-h-[70vh] flex-1 flex-col items-center justify-center text-center">
            <Eyebrow>404</Eyebrow>
            <h1 className="mt-3">{dictionary.notFound.title}</h1>
            <p className="text-lead mt-4 max-w-md">{dictionary.notFound.lead}</p>
            <Button href={`/${defaultLocale}`} variant="ghost" className="mt-6">
              {dictionary.notFound.backHome}
            </Button>
          </Container>
        </main>
      </body>
    </html>
  );
}
