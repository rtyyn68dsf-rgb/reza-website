"use client";

import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale } from "@/i18n/config";
import { nl } from "@/i18n/dictionaries/nl";

/**
 * Error boundary voor het [locale]-segment. Next.js geeft error.tsx geen
 * route-params; standaardtaal NL. Importeert `nl` rechtstreeks: `getDictionary`
 * is server-only en error.tsx moet een Client Component zijn (voor `reset()`).
 */
export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const dictionary = nl;
  return (
    <StatusPage
      label={dictionary.meta.siteName}
      title={dictionary.errorPage.title}
      lead={dictionary.errorPage.lead}
      actions={
        <>
          <Button type="button" onClick={reset}>
            {dictionary.errorPage.retry}
          </Button>
          <Button href={`/${defaultLocale}`} variant="text" arrow>
            {dictionary.errorPage.backHome}
          </Button>
        </>
      }
    />
  );
}
