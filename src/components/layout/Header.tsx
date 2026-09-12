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
    /*
     * Design foundation (11 september 2026, opdracht Roberto): dekkende
     * balk over de volle breedte, 72px hoog, één hairline eronder, sticky
     * vanaf top-0. De zwevende glasbalk liet paginatekst zichtbaar achter
     * en boven de navigatie doorlopen; dat is hiermee weg. Menu in gewone
     * schrijfwijze op 15px; onder 1280px het mobiele menu, zodat geen
     * enkel item over twee regels breekt.
     */
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-x-8 px-6 sm:px-8">
        <NavLogo href={`/${locale}`} label={dictionary.meta.siteName} />

        <nav className="hidden items-center gap-x-6 xl:flex" aria-label={dictionary.a11y.mainNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap text-[0.9375rem] transition-colors duration-150 ease-out",
                isActive(link.href)
                  ? "text-foreground after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-gold after:content-['']"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 xl:flex">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="desktop"
            className="text-sm font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
            aria-label={`${dictionary.footer.langSwitchLabel}: ${otherLocale.toUpperCase()}`}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Button href={`/${locale}/contact`} variant="primary" size="sm">
            {dictionary.nav.cta}
          </Button>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="mobile"
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] px-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
          "absolute left-0 top-[72px] w-full border-b border-divider bg-background px-6 py-6 sm:px-8 xl:hidden",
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
                "rounded-[var(--radius-control)] py-3 text-base transition-colors duration-150 ease-out hover:text-gold",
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
