"use client";

import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale } from "@/i18n/config";
import { errorCopy } from "@/i18n/error-copy";
import { newsreader, plusJakarta } from "@/fonts";
import "./globals.css";

/**
 * Root-level error boundary: vangt fouten in de root-layout zelf op. Moet zelf
 * `<html>`/`<body>` renderen; "use client" is verplicht.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const copy = errorCopy[defaultLocale];
  return (
    <html lang={defaultLocale} className={`${plusJakarta.variable} ${newsreader.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background text-fg">
        <main className="flex flex-1 flex-col">
          <StatusPage
            label={errorCopy.siteName}
            title={copy.title}
            lead={copy.lead}
            actions={
              <>
                <Button type="button" onClick={reset}>
                  {copy.retry}
                </Button>
                <Button href={`/${defaultLocale}`} variant="text" arrow>
                  {copy.backHome}
                </Button>
              </>
            }
          />
        </main>
      </body>
    </html>
  );
}
