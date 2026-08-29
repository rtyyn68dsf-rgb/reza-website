"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { defaultLocale } from "@/i18n/config";
import { nl } from "@/i18n/dictionaries/nl";
import { playfairDisplay, plusJakarta } from "@/fonts";
import "./globals.css";

/**
 * Root-level error boundary, buiten de `[locale]`-segment layout om —
 * zelfde reden als root `not-found.tsx`: dit vangt fouten in de root
 * layout zelf op, waar `[locale]/error.tsx` niet bij kan (dat zit ín de
 * boom die net gefaald is). Moet daarom zelf `<html>`/`<body>` renderen
 * en de merklettertypes uit `@/fonts` importeren. "use client" is verplicht voor
 * global-error.tsx — importeert daarom `nl` rechtstreeks i.p.v. de
 * `server-only`-afgeschermde `getDictionary()` (zie error.tsx).
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const dictionary = nl;

  return (
    <html lang={defaultLocale} className={`${plusJakarta.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <main className="flex flex-1 flex-col">
          <Container width="article" className="flex min-h-[70vh] flex-1 flex-col items-center justify-center text-center">
            <Eyebrow>{dictionary.errorPage.title}</Eyebrow>
            <p className="text-lead mt-4 max-w-md">{dictionary.errorPage.lead}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button onClick={reset} variant="primary">
                {dictionary.errorPage.retry}
              </Button>
              <Button href={`/${defaultLocale}`} variant="ghost">
                {dictionary.errorPage.backHome}
              </Button>
            </div>
          </Container>
        </main>
      </body>
    </html>
  );
}
