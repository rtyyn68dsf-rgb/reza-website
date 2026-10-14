import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { newsreader, plusJakarta } from "@/fonts";
import "./globals.css";

/**
 * Root-level 404, buiten de `[locale]`-layout om (bv. `/foo/bar`). Rendert daarom
 * zelf `<html>`/`<body>` met de merklettertypes en globals.css.
 */
export default function RootNotFound() {
  const dictionary = getDictionary(defaultLocale);
  return (
    <html lang={defaultLocale} className={`${plusJakarta.variable} ${newsreader.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background text-fg">
        <main className="flex flex-1 flex-col">
          <StatusPage
            label="404"
            title={dictionary.notFound.title}
            lead={dictionary.notFound.lead}
            actions={
              <Button href={`/${defaultLocale}`} variant="secondary">
                {dictionary.notFound.backHome}
              </Button>
            }
          />
        </main>
      </body>
    </html>
  );
}
