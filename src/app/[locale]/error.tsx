"use client";

import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale } from "@/i18n/config";
import { errorCopy } from "@/i18n/error-copy";

/**
 * Error boundary voor het [locale]-segment. Next.js geeft error.tsx geen
 * route-params; standaardtaal NL. Gebruikt `errorCopy` in plaats van het
 * woordenboek: `getDictionary` is server-only, en het hele woordenboek
 * importeren zou het in de JavaScript van elke pagina zetten (error.tsx moet
 * een Client Component zijn, voor `reset()`).
 */
export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const copy = errorCopy[defaultLocale];
  return (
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
  );
}
