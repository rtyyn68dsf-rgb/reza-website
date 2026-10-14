import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Chapter } from "@/components/ui/Chapter";
import { StatusTag, type Status } from "@/components/ui/StatusTag";
import { publishedBlogPosts } from "@/data/blog";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";
import { fill } from "@/lib/library-stats";

/**
 * Hoofdstuk 7 — verder in uw eigen tempo. De secundaire routes pas nadat de
 * dienst helder is, als redactionele index met een eerlijke status per item.
 * Het Performance Profile bestaat alleen in het Nederlands.
 */
export function Further({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.tools;
  const items: Array<{ key: string; title: string; description: string; status: string; statusKind: Status; href: string; linkLabel: string; external?: boolean }> = [
    ...(locale === "nl"
      ? [{ key: "profile", title: t.profile.title, description: t.profile.description, status: t.profile.status, statusKind: "fact" as const, href: performanceProfileUrl("verder_home"), linkLabel: PERFORMANCE_PROFILE.cta, external: true }]
      : []),
    { key: "articles", title: t.articles.title, description: t.articles.description, status: fill(t.articles.status, { count: publishedBlogPosts.length }), statusKind: "fact", href: `/${locale}/blog`, linkLabel: t.articles.linkLabel },
    { key: "meal", title: t.meal.title, description: t.meal.description, status: t.meal.status, statusKind: "example", href: `/${locale}/maaltijdbriefing`, linkLabel: t.meal.linkLabel },
    { key: "strength", title: t.strength.title, description: t.strength.description, status: t.strength.status, statusKind: "pending", href: `/${locale}/strength-log`, linkLabel: t.strength.linkLabel },
  ];

  return (
    <Chapter ruled aria-labelledby="verder">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <h2 id="verder" className="max-w-[14ch]">
            {t.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{t.lead}</p>
        </div>
        <ul className="border-t border-rule">
          {items.map((item) => {
            const body = (
              <>
                <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-display text-h4 text-fg">{item.title}</span>
                  <StatusTag status={item.statusKind}>{item.status}</StatusTag>
                </span>
                {item.key === "profile" ? <span className="mt-2 block max-w-[54ch] text-small text-fg-muted">{item.description}</span> : null}
                <span className="mt-3 inline-flex items-center gap-2 text-small font-semibold text-fg underline decoration-rule-strong underline-offset-4 group-hover:decoration-gold">
                  {item.linkLabel} <span aria-hidden="true">→</span>
                </span>
              </>
            );
            const className = item.key === "profile" ? "group block py-6" : "group block py-4";
            return (
              <li key={item.key} className="border-b border-rule">
                {item.external ? (
                  <a href={item.href} className={className} data-cta="secondary" data-cta-surface="verder_home">
                    {body}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Chapter>
  );
}
