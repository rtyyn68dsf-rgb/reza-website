"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

export type NotFoundTexts = { title: string; lead: string; backHome: string; library: string };

/**
 * Inhoud van de 404-pagina in de taal van het pad (13-12-2026). Next.js geeft
 * `not-found.tsx` geen route-params mee; het pad is wel bekend, ook bij het
 * renderen op de server. De teksten komen als props van de servercomponent,
 * zodat het woordenboek buiten de clientbundel blijft.
 */
export function NotFoundContent({ texts }: { texts: Record<Locale, NotFoundTexts> }) {
  const segment = usePathname()?.split("/")[1];
  const locale = locales.find((candidate) => candidate === segment) ?? defaultLocale;
  const t = texts[locale];
  return (
    <StatusPage
      label="404"
      title={t.title}
      lead={t.lead}
      actions={
        <>
          <Button href={`/${locale}`} variant="secondary">
            {t.backHome}
          </Button>
          <Button href={`/${locale}/onderzoeken`} variant="text" arrow>
            {t.library}
          </Button>
        </>
      }
    />
  );
}
