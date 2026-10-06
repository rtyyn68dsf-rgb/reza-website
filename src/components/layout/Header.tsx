"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { NavLogo } from "@/components/ui/AnimatedLogo";
import { cn } from "@/lib/cn";
import styles from "./Header.module.css";

type NavLink = { href: string; label: string; description?: string };
type NavGroup = { id: string; label: string; items: NavLink[] };
type NavEntry = NavGroup | (NavLink & { id: string });

function isGroup(entry: NavEntry): entry is NavGroup {
  return "items" in entry;
}

/** Klein pijltje naast een uitklapkop; draait mee als het menu open is. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn("h-3 w-3 transition-transform duration-200 ease-out", open && "rotate-180")}
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Header({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  /** Welk uitklapmenu (desktop) open staat; `null` = geen. */
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sluit menu's automatisch bij navigatie. State aanpassen tijdens render
  // (React's aanbevolen patroon) i.p.v. in een effect, dat een onnodige
  // cascaderende extra render zou geven.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  /*
   * Hoofdmenu in drie onderdelen (6 oktober 2026, opdracht Roberto): de
   * zeven losse kopjes stonden naast elkaar en vroegen te veel van een
   * eerste bezoek. Nu twee uitklapmenu's plus Strength Log, en één
   * duidelijke knop. Elke pagina blijft bestaan en is bereikbaar; Blog
   * staat voortaan ook weer in het hoofdmenu (onder Kennisbank).
   */
  const { menu } = dictionary.nav;
  const entries: NavEntry[] = [
    {
      id: "over-reza",
      label: dictionary.nav.overReza,
      items: [
        { href: `/${locale}/over-reza`, label: menu.overRezaPage, description: menu.descriptions.overReza },
        { href: `/${locale}/begeleiding`, label: dictionary.nav.begeleiding, description: menu.descriptions.begeleiding },
        { href: `/${locale}/werkwijze`, label: dictionary.nav.werkwijze, description: menu.descriptions.werkwijze },
      ],
    },
    {
      id: "kennisbank",
      label: dictionary.nav.kennisbank,
      items: [
        { href: `/${locale}/onderzoeken`, label: menu.evidenceLibrary, description: menu.descriptions.onderzoeken },
        { href: `/${locale}/blog`, label: dictionary.nav.blog, description: menu.descriptions.blog },
        {
          href: `/${locale}/maaltijdbriefing`,
          label: dictionary.nav.maaltijdbriefing,
          description: menu.descriptions.maaltijdbriefing,
        },
      ],
    },
    { id: "strength-log", href: `/${locale}/strength-log`, label: dictionary.nav.strengthLogShort },
  ];

  /*
   * De knop rechtsboven: op de homepage springt hij naar het
   * proefles-formulier onderaan dezelfde pagina (geen extra klik), elders
   * naar /contact, waar hetzelfde formulier staat.
   */
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const ctaHref = isHome ? "#proefles" : `/${locale}/contact`;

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
   * (een studie-detailpagina hoort onder "Onderzoeken").
   */
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isGroupActive = (group: NavGroup) => group.items.some((item) => isActive(item.href));

  // Escape sluit het mobiele menu en een open uitklapmenu.
  useEffect(() => {
    if (!open && !openGroup) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, openGroup]);

  // Klik buiten de navigatie sluit een open uitklapmenu.
  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openGroup]);

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }, []);

  /*
   * Hover opent op apparaten met een muis; een korte vertraging bij het
   * verlaten voorkomt dat het menu dichtklapt terwijl de cursor van de kop
   * naar het paneel beweegt. Klikken en toetsenbord werken altijd.
   */
  const hoverOpen = (id: string) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setOpenGroup(id);
  };
  const hoverClose = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpenGroup(null), 150);
  };

  const topLinkClass = (active: boolean) =>
    cn(
      "relative inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-[0.9375rem] transition-colors duration-150 ease-out",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-[var(--radius-control)]",
      active
        ? "text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-gold after:content-['']"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    /*
     * Design foundation (11 september 2026): dekkende balk over de volle
     * breedte, 72px hoog, één hairline eronder, sticky vanaf top-0. Met
     * drie menu-onderdelen past de desktopnavigatie nu vanaf 1024px (lg).
     */
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-x-8 px-6 sm:px-8">
        <NavLogo href={`/${locale}`} label={dictionary.meta.siteName} />

        <nav ref={navRef} className="hidden items-center gap-x-8 lg:flex" aria-label={dictionary.a11y.mainNav}>
          {entries.map((entry) => {
            if (!isGroup(entry)) {
              return (
                <Link
                  key={entry.id}
                  href={entry.href}
                  aria-current={isActive(entry.href) ? "page" : undefined}
                  className={topLinkClass(isActive(entry.href))}
                >
                  {entry.label}
                </Link>
              );
            }
            const expanded = openGroup === entry.id;
            const panelId = `nav-panel-${entry.id}`;
            return (
              <div
                key={entry.id}
                className="relative"
                onPointerEnter={hoverOpen(entry.id)}
                onPointerLeave={hoverClose}
              >
                <button
                  type="button"
                  className={topLinkClass(isGroupActive(entry) || expanded)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  data-nav-group={entry.id}
                  onClick={() => setOpenGroup(expanded ? null : entry.id)}
                >
                  {entry.label}
                  <Chevron open={expanded} />
                </button>
                <div
                  id={panelId}
                  className={cn(styles.dropdown, "absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3")}
                  data-open={expanded}
                  hidden={!expanded}
                >
                  <ul className="rounded-[4px] border border-border bg-surface p-2">
                    {entry.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          onClick={() => setOpenGroup(null)}
                          className={cn(
                            "block rounded-[var(--radius-control)] px-4 py-3 transition-colors duration-150 ease-out",
                            "hover:bg-white/[0.03] focus-visible:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold",
                          )}
                        >
                          <span
                            className={cn(
                              "block text-[0.9375rem] font-medium",
                              isActive(item.href) ? "text-gold" : "text-foreground",
                            )}
                          >
                            {item.label}
                          </span>
                          {item.description ? (
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted-foreground">
                              {item.description}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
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
          <Button href={ctaHref} variant="primary" size="sm" data-cta="primary" data-cta-surface="header">
            {dictionary.nav.cta}
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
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
          "absolute left-0 top-[72px] max-h-[calc(100dvh-72px)] w-full overflow-y-auto border-b border-divider bg-background px-6 py-6 sm:px-8 lg:hidden",
        )}
        data-open={open}
        aria-hidden={!open}
      >
        {/*
         * Mobiel: dezelfde drie onderdelen, met de groepsnaam als klein
         * label erboven. De proefles-knop staat bovenaan, zodat hij zonder
         * scrollen in beeld is.
         */}
        <Button
          href={ctaHref}
          variant="primary"
          size="md"
          className="w-full"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          data-cta="primary"
          data-cta-surface="mobile_menu"
        >
          {dictionary.nav.cta}
        </Button>
        <nav className="mt-6 flex flex-col gap-6" aria-label={dictionary.a11y.mobileNav}>
          {entries.map((entry) =>
            isGroup(entry) ? (
              <div key={entry.id}>
                <p className="text-eyebrow !text-[0.7rem]">{entry.label}</p>
                <ul className="mt-2 flex flex-col">
                  {entry.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        tabIndex={open ? 0 : -1}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "block rounded-[var(--radius-control)] py-2.5 text-base transition-colors duration-150 ease-out hover:text-gold",
                          isActive(item.href) ? "text-gold" : "text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link
                key={entry.id}
                href={entry.href}
                tabIndex={open ? 0 : -1}
                aria-current={isActive(entry.href) ? "page" : undefined}
                className={cn(
                  "border-t border-divider pt-5 text-base transition-colors duration-150 ease-out hover:text-gold",
                  isActive(entry.href) ? "text-gold" : "text-foreground",
                )}
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
