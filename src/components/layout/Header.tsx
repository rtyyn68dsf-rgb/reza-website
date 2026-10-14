"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { HeaderDictionary } from "@/components/layout/header-dictionary";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import styles from "./Header.module.css";

type NavLink = { href: string; label: string; description?: string };

/**
 * Header (redesign 14 oktober 2026).
 *
 * Desktop (≥1024px): de dienst eerst — Begeleiding, Werkwijze, Over REZA — en
 * één uitklapmenu "Kennis & tools" met de bibliotheek, de artikelen en de twee
 * tools. Rechts de taalwissel en de enige gouden knop: de gratis proefles,
 * altijd naar /{locale}/contact.
 *
 * Mobiel: taalwissel en een knop met het woord "Menu" (niet alleen een
 * icoon). Het menu is een volledig scherm onder de balk: scroll-lock op de
 * pagina, de rest van de pagina `inert`, focus naar het eerste item, Tab blijft
 * binnen het menu, Escape sluit en zet de focus terug op de knop.
 */
export function Header({ locale, dictionary }: { locale: Locale; dictionary: HeaderDictionary }) {
  const pathname = usePathname();
  const nav = dictionary.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const toolsPanelId = useId();

  // Bij navigatie sluiten (state tijdens render bijwerken, React-patroon voor afgeleide state).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setToolsOpen(false);
  }

  const primary: NavLink[] = [
    { href: `/${locale}/begeleiding`, label: nav.begeleiding, description: nav.menu.descriptions.begeleiding },
    { href: `/${locale}/werkwijze`, label: nav.werkwijze, description: nav.menu.descriptions.werkwijze },
    { href: `/${locale}/over-reza`, label: nav.overReza, description: nav.menu.descriptions.overReza },
  ];
  const tools: NavLink[] = [
    { href: `/${locale}/onderzoeken`, label: nav.onderzoeken, description: nav.menu.descriptions.onderzoeken },
    { href: `/${locale}/blog`, label: nav.blog, description: nav.menu.descriptions.blog },
    { href: `/${locale}/maaltijdbriefing`, label: nav.maaltijdbriefing, description: nav.menu.descriptions.maaltijdbriefing },
    { href: `/${locale}/strength-log`, label: nav.strengthLogShort, description: nav.menu.descriptions.strengthLog },
  ];

  const ctaHref = `/${locale}/contact`;
  const otherLocale: Locale = locale === "nl" ? "en" : "nl";
  // Alleen het localeprefix vervangen; een slug die met "nl"/"en" begint blijft heel.
  const switchedPath = pathname.startsWith(`/${locale}`) ? `/${otherLocale}${pathname.slice(locale.length + 1)}` : `/${otherLocale}`;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const toolsActive = tools.some((item) => isActive(item.href));

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  // Mobiel menu: scroll-lock, inert achtergrond, focus naar binnen, focusval, Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const background = [document.getElementById("main-content"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    background.forEach((el) => el.setAttribute("inert", ""));

    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [menuButtonRef.current, ...focusables()].filter((el): el is HTMLElement => Boolean(el));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  // Uitklapmenu desktop: Escape (focus terug), klik buiten.
  useEffect(() => {
    if (!toolsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setToolsOpen(false);
        toolsButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [toolsOpen]);

  useEffect(
    () => () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    },
    [],
  );

  // Met de muis opent het uitklapmenu bij aanwijzen; klikken en toetsenbord werken altijd.
  const onToolsEnter = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setToolsOpen(true);
  };
  const onToolsLeave = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setToolsOpen(false), 160);
  };

  const topLink = (active: boolean) =>
    cn(
      "relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-1 text-[0.9375rem] font-medium transition-colors duration-[160ms]",
      active ? "text-fg" : "text-fg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg",
      active && "after:absolute after:inset-x-1 after:bottom-1.5 after:h-px after:bg-gold",
    );

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <div className="page-wrap flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <Logo href={`/${locale}`} label={dictionary.meta.siteName} />

        <nav aria-label={dictionary.a11y.mainNav} className="hidden items-center gap-5 lg:flex xl:gap-7">
          {primary.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={topLink(isActive(item.href))}>
              {item.label}
            </Link>
          ))}
          <div ref={toolsRef} className="relative" onPointerEnter={onToolsEnter} onPointerLeave={onToolsLeave}>
            <button
              ref={toolsButtonRef}
              type="button"
              className={topLink(toolsActive || toolsOpen)}
              aria-expanded={toolsOpen}
              aria-controls={toolsPanelId}
              data-nav-group="tools"
              onClick={() => setToolsOpen((open) => !open)}
            >
              {nav.toolsGroup}
              <svg aria-hidden="true" viewBox="0 0 12 12" className={cn("h-3 w-3 transition-transform duration-[160ms]", toolsOpen && "rotate-180")}>
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
            <div id={toolsPanelId} hidden={!toolsOpen} className={cn(styles.dropdown, "absolute right-0 top-full z-50 w-[23rem] pt-2")}>
              <ul className="rounded-[var(--radius-sheet)] border border-rule bg-raised py-2">
                {tools.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setToolsOpen(false)}
                      className="block px-5 py-3 transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-sheet focus-visible:bg-sheet"
                    >
                      <span className={cn("block text-[0.9375rem] font-semibold", isActive(item.href) ? "text-gold" : "text-fg")}>{item.label}</span>
                      <span className="mt-0.5 block text-meta text-fg-subtle">{item.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="desktop"
            aria-label={`${dictionary.footer.langSwitchLabel}: ${otherLocale.toUpperCase()}`}
            className="inline-flex h-11 min-w-11 items-center justify-center text-[0.9375rem] font-semibold text-fg-muted transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg"
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Button href={ctaHref} data-cta="primary" data-cta-surface="header">
            {nav.cta}
          </Button>
        </div>

        <div className="-mr-2 flex items-center gap-1 lg:hidden">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            lang={otherLocale}
            data-locale-switch="mobile"
            aria-label={`${dictionary.footer.langSwitchLabel}: ${otherLocale.toUpperCase()}`}
            className="inline-flex h-11 min-w-11 items-center justify-center text-[0.9375rem] font-semibold text-fg-muted"
          >
            {otherLocale.toUpperCase()}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => (menuOpen ? closeMenu(false) : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label={menuOpen ? dictionary.a11y.closeMenu : dictionary.a11y.openMenu}
            className="inline-flex h-11 items-center gap-2.5 px-2 text-[0.9375rem] font-semibold text-fg"
          >
            <span aria-hidden="true">{menuOpen ? dictionary.a11y.closeLabel : dictionary.a11y.menuLabel}</span>
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={cn("absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-[200ms]", menuOpen && "translate-y-1.5 rotate-45")} />
              <span className={cn("absolute left-0 top-3 h-px w-4 bg-current transition-transform duration-[200ms]", menuOpen && "-translate-y-1.5 -rotate-45")} />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id={panelId}
          ref={panelRef}
          className={cn(styles.panel, "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-rule bg-background lg:hidden")}
        >
          <nav aria-label={dictionary.a11y.mobileNav} className="page-wrap flex min-h-full flex-col pb-8 pt-5">
            <Button href={ctaHref} size="lg" className="w-full" onClick={() => setMenuOpen(false)} data-cta="primary" data-cta-surface="mobile_menu">
              {nav.cta}
            </Button>
            <ul className="mt-6 border-t border-rule">
              {primary.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex min-h-14 flex-col justify-center py-3"
                  >
                    <span className={cn("font-display text-[1.375rem] leading-tight", isActive(item.href) ? "text-gold" : "text-fg")}>{item.label}</span>
                    <span className="mt-0.5 text-meta text-fg-subtle">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="label mt-8">{nav.toolsGroup}</p>
            <ul className="mt-2">
              {tools.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn("flex min-h-12 items-center text-[1.0625rem]", isActive(item.href) ? "text-gold" : "text-fg")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-10 text-meta text-fg-subtle">
              {company.street}, {company.city}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
