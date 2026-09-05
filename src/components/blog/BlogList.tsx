"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { BlogPost } from "@/data/blog";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

type BlogListProps = {
  posts: BlogPost[];
  locale: Locale;
  labels: Dictionary["blog"];
};

/**
 * Zoek + categoriefilter voor de blogoverzichtpagina — zelfde
 * clientside-filterprincipe als ResearchLibrary.tsx, maar als kaartgrid
 * i.p.v. een bibliografische index (dit zijn artikelen, geen publicaties
 * met DOI/PMID). Toont een eerlijke lege staat zolang blogPosts leeg is.
 */
export function BlogList({ posts, locale, labels }: BlogListProps) {
  const [query, setQuery] = useState("");
  const [categorie, setCategorie] = useState(labels.filterAllLabel);

  const categorieen = useMemo(
    () => [labels.filterAllLabel, ...Array.from(new Set(posts.map((post) => post.categorie[locale])))],
    [posts, locale, labels.filterAllLabel],
  );

  const gefilterd = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchtCategorie = categorie === labels.filterAllLabel || post.categorie[locale] === categorie;
      const matchtQuery =
        q.length === 0 ||
        post.titel[locale].toLowerCase().includes(q) ||
        post.samenvatting[locale].toLowerCase().includes(q);
      return matchtCategorie && matchtQuery;
    });
  }, [posts, query, categorie, locale, labels.filterAllLabel]);

  if (posts.length === 0) {
    return (
      <Card>
        <p className="text-eyebrow">{labels.emptyState.title}</p>
        <p className="mt-4 text-muted-foreground">{labels.emptyState.body}</p>
      </Card>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        <label className="block flex-1 text-sm">
          <span className="sr-only">{labels.searchPlaceholder}</span>
          <input
            type="search"
            placeholder={labels.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-[var(--radius-control)] border border-border-strong bg-surface px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          />
        </label>
        <label className="block text-sm">
          <span className="sr-only">{labels.filterAllLabel}</span>
          <select
            value={categorie}
            onChange={(event) => setCategorie(event.target.value)}
            className="w-full rounded-[var(--radius-control)] border border-border-strong bg-surface px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:w-64"
          >
            {categorieen.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-[0.8125rem] text-subtle-foreground">
        {gefilterd.length} {labels.countLabel} {posts.length}{" "}
        {gefilterd.length === 1 ? labels.countSuffixSingular : labels.countSuffixPlural}
      </p>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {gefilterd.map((post, i) => (
          <Reveal key={post.slug} delayMs={Math.min(i, 6) * 60}>
            <li>
              <Link href={`/${locale}/blog/${post.slug}`} className="group block h-full">
                <Card interactive className="h-full">
                  <span className="text-eyebrow">{post.categorie[locale]}</span>
                  <h3 className="mt-3 !text-lg !normal-case !tracking-normal text-foreground group-hover:text-gold">
                    {post.titel[locale]}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] text-muted-foreground">{post.samenvatting[locale]}</p>
                  <p className="mt-4 text-[0.8125rem] text-subtle-foreground">
                    {post.auteur.naam} ·{" "}
                    {post.redactioneleMaand
                      ? new Date(`${post.redactioneleMaand}-01`).toLocaleDateString(locale === "nl" ? "nl-NL" : "en-GB", {
                          year: "numeric",
                          month: "long",
                        })
                      : new Date(post.gepubliceerdOp).toLocaleDateString(locale === "nl" ? "nl-NL" : "en-GB", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                  </p>
                </Card>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>

      {gefilterd.length === 0 && <p className="mt-10 text-muted-foreground">{labels.noResults}</p>}
    </div>
  );
}
