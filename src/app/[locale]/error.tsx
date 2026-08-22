"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { defaultLocale } from "@/i18n/config";
import { nl } from "@/i18n/dictionaries/nl";

/**
 * Error boundary voor het [locale]-segment (Fase 5, technische
 * inventarisatie 20-08-2026: ontbrak sitebreed — bij een runtime-fout zag
 * de bezoeker Next.js' kale, ongestylede foutscherm middenin een verder
 * volledig gemerkte site).
 *
 * Next.js geeft error.tsx geen route-params (net als not-found.tsx),
 * dus standaardtaal NL — zelfde randgeval, geen actieve keuze. Importeert
 * `nl` rechtstreeks i.p.v. `getDictionary()`: die laatste is met
 * `import "server-only"` afgeschermd, en error.tsx moet juist een Client
 * Component zijn (verplicht door Next.js, om `reset()` te kunnen
 * aanroepen) — de twee gaan niet samen.
 */
export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const dictionary = nl;

  useEffect(() => {
    // Bewust geen client-side logging-dienst hier — de site heeft er
    // vandaag geen. Server-side landt de fout al in de Next.js/hosting-logs.
  }, []);

  return (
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
  );
}
