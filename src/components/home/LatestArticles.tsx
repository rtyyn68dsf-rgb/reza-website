import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { publishedBlogPosts } from "@/data/blog";
import { formatLongDate } from "@/lib/format-date";
import { strengthGuideLabels, strengthGuidePath } from "@/lib/strength-guide";

/**
 * De drie nieuwste gepubliceerde artikelen (11-11-2026). Alleen wat de
 * publicatiepoort passeert; zonder gepubliceerde artikelen valt het
 * hoofdstuk weg in plaats van een lege lijst te tonen.
 */
export function LatestArticles({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.articles;
  const latest = [...publishedBlogPosts].sort((a, b) => b.gepubliceerdOp.localeCompare(a.gepubliceerdOp)).slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <Chapter ruled aria-labelledby="artikelen">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <p className="label">{t.eyebrow}</p>
          <h2 id="artikelen" className="mt-3 max-w-[14ch]">
            {t.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{t.lead}</p>
          <Button href={`/${locale}/blog`} variant="secondary" className="mt-7">
            {t.ctaLabel}
          </Button>
          <p className="mt-4 text-small">
            <Link href={`/${locale}${strengthGuidePath}`} className="link inline-flex min-h-11 items-center">
              {strengthGuideLabels[locale].link}
            </Link>
          </p>
        </div>
        <ul className="border-t border-rule">
          {latest.map((post) => (
            <li key={post.slug} className="border-b border-rule">
              <Link href={`/${locale}/blog/${post.slug}`} className="group block py-6">
                <p className="text-meta text-fg-subtle">
                  <time dateTime={post.gepubliceerdOp}>{formatLongDate(post.gepubliceerdOp, locale)}</time>
                  <span aria-hidden="true"> · </span>
                  <span className="font-semibold text-fg-muted">{post.categorie[locale]}</span>
                </p>
                <h3 className="mt-2 font-display text-h4 text-fg underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-[160ms] group-hover:decoration-rule-strong">
                  {post.titel[locale]}
                </h3>
                <p className="mt-2 max-w-[60ch] text-small text-fg-muted">{post.samenvatting[locale]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
