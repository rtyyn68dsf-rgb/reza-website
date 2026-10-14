"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { BlogPostPublished } from "@/data/blog";
import { Button } from "@/components/ui/Button";
import { StateMessage } from "@/components/ui/StateMessage";
import { formatLongDate } from "@/lib/format-date";

type BlogListProps = {
  posts: BlogPostPublished[];
  locale: Locale;
  labels: Dictionary["blog"];
};

/**
 * Redactionele index van de artikelen (redesign 14-10-2026): per regel datum,
 * categorie, auteur, titel en samenvatting, nieuwste eerst. Zoeken en categoriefilter
 * blijven; alle artikelen staan in de statische HTML (geen JS nodig om te lezen).
 */
export function BlogList({ posts, locale, labels }: BlogListProps) {
  const [query, setQuery] = useState("");
  const [categorie, setCategorie] = useState(labels.filterAllLabel);
  const searchId = useId();
  const categoryId = useId();

  const sorted = useMemo(() => [...posts].sort((a, b) => b.gepubliceerdOp.localeCompare(a.gepubliceerdOp)), [posts]);
  const categorieen = useMemo(
    () => [labels.filterAllLabel, ...Array.from(new Set(sorted.map((post) => post.categorie[locale])))],
    [sorted, locale, labels.filterAllLabel],
  );

  const gefilterd = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((post) => {
      const matchtCategorie = categorie === labels.filterAllLabel || post.categorie[locale] === categorie;
      const matchtQuery = q.length === 0 || post.titel[locale].toLowerCase().includes(q) || post.samenvatting[locale].toLowerCase().includes(q);
      return matchtCategorie && matchtQuery;
    });
  }, [sorted, query, categorie, locale, labels.filterAllLabel]);

  if (posts.length === 0) {
    return (
      <StateMessage kind="empty" title={labels.emptyState.title}>
        <p>{labels.emptyState.body}</p>
      </StateMessage>
    );
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <label htmlFor={searchId} className="label">
            {labels.searchLabel}
          </label>
          <input
            id={searchId}
            type="search"
            placeholder={labels.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-1.5 block h-12 w-full rounded-[var(--radius-control)] border border-rule-strong bg-background px-4 text-[1.0625rem] text-fg placeholder:text-fg-subtle focus-visible:border-gold"
          />
        </div>
        <div>
          <label htmlFor={categoryId} className="label">
            {labels.categoryLabel}
          </label>
          <div className="relative mt-1.5">
            <select
              id={categoryId}
              value={categorie}
              onChange={(event) => setCategorie(event.target.value)}
              className="block h-12 w-full cursor-pointer appearance-none rounded-[var(--radius-control)] border border-rule-strong bg-background pl-4 pr-10 text-base text-fg focus-visible:border-gold"
            >
              {categorieen.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle">
              <path d="M6 8.5l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <p className="mt-5 text-small text-fg-subtle" role="status" aria-live="polite">
        <span className="numerals font-semibold text-fg">{gefilterd.length}</span> {labels.countLabel} {posts.length}{" "}
        {gefilterd.length === 1 ? labels.countSuffixSingular : labels.countSuffixPlural}
      </p>

      {gefilterd.length === 0 ? (
        <StateMessage
          kind="empty"
          className="mt-8"
          title={labels.noResults}
          action={
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setQuery("");
                setCategorie(labels.filterAllLabel);
              }}
            >
              {labels.filterAllLabel}
            </Button>
          }
        />
      ) : (
        <ul className="mt-6 border-t border-rule">
          {gefilterd.map((post) => (
            <li key={post.slug} className="border-b border-rule">
              <Link href={`/${locale}/blog/${post.slug}`} className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                <p className="text-meta text-fg-subtle">
                  <time dateTime={post.gepubliceerdOp}>{formatLongDate(post.gepubliceerdOp, locale)}</time>
                  <span className="mt-0.5 block font-semibold text-fg-muted">{post.categorie[locale]}</span>
                  <span className="block">{post.auteur.naam}</span>
                </p>
                <div>
                  <h2 className="text-h3 underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-[160ms] group-hover:decoration-rule-strong">
                    {post.titel[locale]}
                  </h2>
                  <p className="mt-2 max-w-[62ch] text-fg-muted">{post.samenvatting[locale]}</p>
                  <p className="mt-3 text-small font-semibold text-fg">
                    {labels.readLabel} <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
