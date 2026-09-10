import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";

/*
 * Mobiele Sticky Bar (Floating CTA) — vertaling van het Gemini high-converting
 * patroon naar REZA Health Design System v3.
 *
 * Uitsluitend zichtbaar op mobiel en tablet (lg:hidden) onderaan het scherm.
 * Vlakke, discrete luxe frosted glass capsule (Deep Velvet fond, 1px
 * hairline, backdrop-blur), touch targets minstens 44px (min-h-[44px]) en
 * rustige tactiele scale(0.98) micro-interactie op :active.
 *
 * Bevat uitsluitend bestaande, canonieke routes (Kennismaking en Werkwijze).
 * Geen verzonnen claims, prijzen of telefoonnummers.
 * Gekoppeld aan cookiebanner-overlapbeveiliging via .mobile-sticky-bar.
 */
export function MobileStickyBar({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <aside
      aria-label={dictionary.a11y?.mobileNav ?? "Mobiele snelle acties"}
      className="mobile-sticky-bar fixed inset-x-3 bottom-3 z-30 pointer-events-none lg:hidden"
    >
      <div className="mx-auto max-w-md pointer-events-auto rounded-[var(--radius-surface)] border border-border sm:border-gold-hairline bg-[rgba(11,12,14,0.92)] p-2 shadow-2xl backdrop-blur-lg">
        <div className="flex items-center gap-2.5">
          <Link
            href={`/${locale}/contact`}
            className="interactive-motion flex-1 inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] border border-gold bg-gold px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-background hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-safe:active:scale-[0.98]"
          >
            {dictionary.home.hero.ctaPrimary}
          </Link>
          <Link
            href={`/${locale}/werkwijze`}
            className="interactive-motion flex-1 inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface/80 px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-foreground hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-safe:active:scale-[0.98]"
          >
            {dictionary.nav.werkwijze}
          </Link>
        </div>
      </div>
    </aside>
  );
}
