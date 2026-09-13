"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import {
  getConsentSnapshot,
  getConsentServerSnapshot,
  subscribeToConsent,
} from "@/lib/analytics-consent-store";
import { getCtaContract } from "@/lib/cta-contract";
import { defaultLocale, isLocale } from "@/i18n/config";

/*
 * REZA; mobiele CTA-balk uit het gedeelde CTA-contract v1 (13 september
 * 2026). Bestaat in dezelfde vorm op Legal
 * (`src/components/patterns/StickyCta.tsx` daar).
 *
 * Waarom: de primaire actie stond alleen in de hero en onderaan de
 * pagina. Op een telefoon betekent dat: scrollt de bezoeker voorbij de
 * hero een lange pagina in, dan is de intakeroute nergens meer
 * zichtbaar. De balk herhaalt uitsluitend de primaire actie uit het
 * contract; hij voegt geen nieuwe belofte toe.
 *
 * Vier dingen die de balk NIET doet:
 *
 * - Hij dekt de consentbalk niet af. Zolang er nog geen analytics-keuze
 *   is gemaakt staat die balk onderin beeld; dan rendert deze component
 *   niets. Pas ná de keuze verschijnt de CTA-balk.
 * - Hij dekt de browserbediening van iOS/Android niet af
 *   (env(safe-area-inset-bottom)).
 * - Hij dekt geen inhoud af: de meelopende spacer duwt het einde van de
 *   pagina precies de hoogte van de balk omhoog, dus ook de laatste
 *   footerregel blijft leesbaar.
 * - Hij staat niet op de bestemming zelf. Wie al op /contact staat
 *   krijgt geen knop naar /contact.
 */
export function StickyCta() {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const contract = getCtaContract(locale);
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  // Nog geen analytics-keuze: de consentbalk heeft onderin voorrang.
  if (consent === null) return null;

  // Al op de bestemming.
  if (pathname.startsWith(contract.primary.href)) return null;

  return (
    <>
      {/* Houdt de laatste regel van de footer vrij van de vaste balk. */}
      <div aria-hidden="true" className="h-[4.5rem] lg:hidden" />
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <p className="min-w-0 flex-1 text-xs leading-snug text-muted-foreground">
            {contract.followUpShort}
          </p>
          <Link
            href={contract.primary.href}
            data-cta="primary"
            data-cta-surface="sticky"
            className="interactive-motion inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-control)] border border-gold bg-gold px-5 text-[0.9375rem] font-medium text-background hover:border-[#e0c15c] hover:bg-[#e0c15c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {contract.primary.label}
          </Link>
        </div>
      </div>
    </>
  );
}
