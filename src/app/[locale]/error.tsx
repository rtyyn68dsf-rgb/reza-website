"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/**
 * Locale-aware error boundary voor onverwachte runtime-fouten binnen
 * `[locale]`. Was het laatste openstaande punt uit de Productieklaar-audit
 * (12-08-2026, 🟡 punt 6): zonder dit bestand zag een bezoeker bij een
 * render-/data-fout Next.js' eigen kale foutscherm in plaats van de
 * gebrande donker/goud-pagina — het contactformulier ving zijn eigen
 * fouten al netjes af, maar de rest van de site niet.
 *
 * Moet een Client Component zijn (Next.js-vereiste voor `error.tsx`), dus
 * geen `getDictionary()` hier: dat bestand importeert `server-only` en zou
 * de build laten falen zodra het in een client-bundel terechtkomt. Vandaar
 * een kleine, losse NL/EN-copyset in plaats van de gedeelde dictionary —
 * bewust minimaal en zonder nieuwe merkclaims, puur een nette vangnet-tekst.
 */
const copy: Record<
  Locale,
  { eyebrow: string; title: string; lead: string; retry: string; backHome: string }
> = {
  nl: {
    eyebrow: "Er ging iets mis",
    title: "Deze pagina kon niet worden geladen.",
    lead: "Er is een onverwachte fout opgetreden. Probeer het opnieuw, of ga terug naar de homepage.",
    retry: "Opnieuw proberen",
    backHome: "Terug naar home",
  },
  en: {
    eyebrow: "Something went wrong",
    title: "This page could not be loaded.",
    lead: "An unexpected error occurred. Try again, or go back to the homepage.",
    retry: "Try again",
    backHome: "Back to home",
  },
};

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const rawLocale = params?.locale ?? "";
  const locale = (locales as readonly string[]).includes(rawLocale) ? (rawLocale as Locale) : defaultLocale;
  const t = copy[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container width="article" className="flex min-h-[70vh] flex-1 flex-col items-center justify-center text-center">
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <h1 className="mt-3">{t.title}</h1>
      <p className="text-lead mt-4 max-w-md">{t.lead}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Button type="button" onClick={reset} variant="primary">
          {t.retry}
        </Button>
        <Button href={`/${locale}`} variant="ghost">
          {t.backHome}
        </Button>
      </div>
    </Container>
  );
}
