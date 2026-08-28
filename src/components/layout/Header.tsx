"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { NavLogo } from "@/components/ui/AnimatedLogo";
import { cn } from "@/lib/cn";
import styles from "./Header.module.css";

export function Header({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Sluit het mobiele menu automatisch bij navigatie. State aanpassen
  // tijdens render (React's aanbevolen patroon) i.p.v. in een effect, dat
  // een onnodige cascaderende extra render zou geven.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  /*
   * Bewust niet elke nieuwe route hier toegevoegd: dit is een vaste,
   * niet-uitklappende rij zonder dropdown-mechaniek (in tegenstelling tot
   * de REZA Legal-header). Blog staat daarom alleen in de footer — zeven
   * hoofdlinks naast logo, taalwissel en CTA zou op de ondergrens van
   * `lg:` (1024px) al overlopen. Maaltijdbriefing staat er wel bij: dat
   * is de functie waar deze uitbreiding om draaide.
   */
  const links: Array<{ href: string; label: string }> = [
    { href: `/${locale}/over-reza`, label: dictionary.nav.overReza },
    { href: `/${locale}/begeleiding`, label: dictionary.nav.begeleiding },
    { href: `/${locale}/werkwijze`, label: dictionary.nav.werkwijze },
    { href: `/${locale}/onderzoeken`, label: dictionary.nav.onderzoeken },
    { href: `/${locale}/strength-log`, label: dictionary.nav.strengthLog },
    { href: `/${locale}/maaltijdbriefing`, label: dictionary.nav.maaltijdbriefing },
  ];

  const otherLocale: Locale = locale === "nl" ? "en" : "nl";
  const switchedPath = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-divider bg-[rgba(11,12,14,0.75)] backdrop-blur-[12px]">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-6 sm:px-8">
        <NavLogo href={`/${locale}`} label={dictionary.meta.siteName} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdnavigatie">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={switchedPath}
            className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-subtle-foreground transition-colors duration-150 ease-out hover:text-gold"
            aria-label={dictionary.footer.langSwitchLabel}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Button href={`/${locale}/contact`} variant="secondary" size="md">
            {dictionary.nav.cta}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="interactive-motion flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Menu sluiten" : "Menu openen"}
        >
          <span className="relative block h-4 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-200 ease-out",
                open && "translate-y-2 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-2 h-px w-5 bg-current transition-opacity duration-200 ease-out",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-4 h-px w-5 bg-current transition-transform duration-200 ease-out",
                open && "-translate-y-2 -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      <div
        className={cn(
          styles.panel,
          "absolute left-0 right-0 top-[70px] border-b border-divider bg-background px-6 py-6 lg:hidden",
        )}
        data-open={open}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobiele navigatie">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              className="rounded-[var(--radius-control)] px-2 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-foreground transition-colors duration-150 ease-out hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hairline mt-4 flex items-center justify-between pt-4">
          <Link
            href={switchedPath}
            tabIndex={open ? 0 : -1}
            className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-subtle-foreground hover:text-gold"
          >
            {dictionary.footer.langSwitchLabel}: {otherLocale.toUpperCase()}
          </Link>
        </div>
        <Button
          href={`/${locale}/contact`}
          variant="secondary"
          size="md"
          className="mt-5 w-full"
          tabIndex={open ? 0 : -1}
        >
          {dictionary.nav.cta}
        </Button>
      </div>
    </header>
  );
}
