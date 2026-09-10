"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
    { href: `/${locale}/blog`, label: dictionary.nav.blog },
    { href: `/${locale}/strength-log`, label: dictionary.nav.strengthLog },
    { href: `/${locale}/maaltijdbriefing`, label: dictionary.nav.maaltijdbriefing },
  ];

  const otherLocale: Locale = locale === "nl" ? "en" : "nl";
  /*
   * Alleen het localeprefix vervangen, niet de eerste voorkomende
   * `/nl`/`/en` ergens in het pad. Een studie-slug die toevallig met de
   * taalcode begint zou anders stukgaan.
   */
  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${otherLocale}${pathname.slice(locale.length + 1)}`
    : `/${otherLocale}`;

  /**
   * Is deze link de huidige sectie? Exact match, of een subpad ervan
   * (een studie-detailpagina hoort onder "Onderzoeken"). De homepage
   * wordt exact vergeleken, anders zou hij overal actief zijn.
   */
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Escape sluit het mobiele menu — verwachte toetsenbordconventie voor
  // een overlay, en de enige uitweg voor wie geen muis gebruikt.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /*
   * REZA Digital Upgrade (5 september 2026): zwevende glasbalk i.p.v.
   * de eerdere edge-to-edge vaste header. Kleine, vlakke hoek
   * (.glass-nav-flat) i.p.v. een pil-vorm — die blijft verboden op
   * deze site (richtlijn sectie 5). Zelfde kleuren/blur als voorheen.
   */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-0">
      <div
        className={cn(
          "glass-nav-flat mx-auto flex h-16 w-[min(94%,1200px)] items-center justify-between px-6 sm:px-8",
          scrolled && "glass-nav-flat-scrolled",
        )}
      >
        <NavLogo href={`/${locale}`} label={dictionary.meta.siteName} />

        <nav className="hidden items-center gap-5 lg:flex" aria-label={dictionary.a11y.mainNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative text-[0.75rem] font-medium uppercase tracking-[0.1em] transition-colors duration-150 ease-out",
                isActive(link.href)
                  ? "text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-gold after:content-['']"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="desktop"
            className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-subtle-foreground transition-colors duration-150 ease-out hover:text-gold"
            aria-label={`${dictionary.footer.langSwitchLabel}: ${otherLocale.toUpperCase()}`}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Button href={`/${locale}/contact`} variant="secondary" size="md">
            {dictionary.nav.cta}
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="mobile"
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-control)] px-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={`${dictionary.footer.langSwitchLabel}: ${otherLocale.toUpperCase()}`}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="interactive-motion flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? dictionary.a11y.closeMenu : dictionary.a11y.openMenu}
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
      </div>

      <div
        id="mobile-nav-panel"
        className={cn(
          styles.panel,
          "absolute left-1/2 top-[76px] w-[min(94%,1200px)] -translate-x-1/2 rounded-[var(--radius-surface)] border border-divider bg-background px-6 py-6 lg:hidden",
        )}
        data-open={open}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1" aria-label={dictionary.a11y.mobileNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-[var(--radius-control)] px-2 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.08em] transition-colors duration-150 ease-out hover:text-gold",
                isActive(link.href) ? "text-gold" : "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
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
