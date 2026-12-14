import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { publishedBlogPosts } from "@/data/blog";
import { fill, getLibraryStats } from "@/lib/library-stats";
import { performanceProfileUrl } from "@/lib/performance-profile";

type RouteKey = "blogs" | "library" | "profile";

/**
 * Drie ingangen in één oogopslag (26-11-2026): Blogs, Onderzoeksbibliotheek
 * en Performance Profile. Geen knoppen maar een rustige index: per ingang een
 * haarlijn erboven, de naam, één regel uitleg en een live getal. Bij hover
 * kleurt de lijn goud en schuift de pijl op. De Performance Profile bestaat
 * alleen in het Nederlands; in het Engels blijven er twee ingangen.
 *
 * `omit` laat de ingang weg van de pagina waar de bezoeker al is.
 */
export function EntryRoutes({
  locale,
  dictionary,
  surface,
  omit,
  className,
}: {
  locale: Locale;
  dictionary: Dictionary;
  surface: string;
  omit?: RouteKey;
  className?: string;
}) {
  const t = dictionary.home.routes;
  const stats = getLibraryStats(locale);
  const all: Array<{ key: RouteKey; href: string; external?: boolean; title: string; description: string; meta: string }> = [
    { key: "blogs", href: `/${locale}/blog`, ...t.blogs, meta: fill(t.blogs.meta, { count: publishedBlogPosts.length }) },
    { key: "library", href: `/${locale}/onderzoeken`, ...t.library, meta: fill(t.library.meta, { count: stats.total }) },
    { key: "profile", href: performanceProfileUrl(surface), external: true, ...t.profile },
  ];
  const routes = all.filter((r) => r.key !== omit && (r.key !== "profile" || locale === "nl"));

  return (
    <nav aria-label={t.label} className={className}>
      <ul className="border-b border-rule">
        {routes.map((route) => (
          <li key={route.key}>
            <Link
              href={route.href}
              data-cta={route.key === "library" ? "primary" : "secondary"}
              data-cta-surface={surface}
              className="rij-licht group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 border-t border-rule py-4 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="min-w-0">
                <span className="block font-display text-[1.375rem] leading-tight text-fg sm:text-[1.5rem]">{route.title}</span>
                <span className="mt-1 block text-small text-fg-muted">{route.description}</span>
                <span className="numerals mt-1.5 block text-meta font-semibold text-gold sm:hidden">{route.meta}</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="numerals hidden whitespace-nowrap text-meta font-semibold text-fg-subtle sm:inline">{route.meta}</span>
                <span
                  aria-hidden="true"
                  className={
                    route.key === "library"
                      ? /* De onderzoeksbibliotheek is de ene primaire route (besluit Roberto 14-12-2026): gevulde gouden pijl. */
                        "knop-metaal grid size-10 place-items-center rounded-full border border-gold bg-gold text-background duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-gold-hover"
                      : "knop-lijn knop-lijn-groep grid size-10 place-items-center rounded-full border border-gold-line text-gold duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-gold [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-background"
                  }
                >
                  {route.external ? "↗" : "→"}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
