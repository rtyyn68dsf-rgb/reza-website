import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Artikeltekst voor de blog (25-09-2026, oktoberblog). Houdt het datamodel
 * eenvoudig (één string per alinea) en ondersteunt precies twee opmaak-
 * elementen die een redactioneel artikel nodig heeft:
 *
 *   - een alinea die begint met "## " wordt een tussenkop (h2);
 *   - `[linktekst](/pad)` of `[linktekst](https://…)` binnen een alinea
 *     wordt een link.
 *
 * Alles wat daar niet aan voldoet, blijft gewone tekst. Bestaande artikelen
 * bevatten geen van beide patronen en renderen dus exact als voorheen.
 * Alleen interne paden (beginnend met één "/") en https-links worden
 * gekoppeld; elke andere vorm blijft letterlijk staan.
 */

const INLINE_LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

export function isHeading(alinea: string): boolean {
  return alinea.startsWith("## ");
}

export function headingText(alinea: string): string {
  return alinea.replace(/^##\s+/, "");
}

function isAllowedHref(href: string): boolean {
  return (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("https://");
}

/** Zet inline-links om; de rest blijft platte tekst. */
export function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const [full, label, href] = match;
    const start = match.index ?? 0;
    if (!isAllowedHref(href)) continue;
    if (start > last) nodes.push(text.slice(last, start));
    const className = "link";
    nodes.push(
      href.startsWith("/") ? (
        <Link key={`${start}-${href}`} href={href} className={className}>
          {label}
        </Link>
      ) : (
        <a key={`${start}-${href}`} href={href} className={className}>
          {label}
        </a>
      ),
    );
    last = start + full.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/**
 * Zet vaste woordgroepen in een woordenboekzin om in links (13-12-2026), zonder
 * de zin zelf te wijzigen. Per woordgroep wordt alleen de eerste vindplaats
 * gekoppeld; staat de woordgroep er niet (meer) in, dan blijft de zin gewone
 * tekst. De woordenboeken blijven zo platte tekst en de links staan bij de pagina.
 */
export function renderWithLinks(text: string, links: ReadonlyArray<{ phrase: string; href: string }>): ReactNode[] {
  const found = links
    .map((link) => ({ ...link, start: text.indexOf(link.phrase) }))
    .filter((link) => link.start >= 0)
    .sort((a, b) => a.start - b.start);
  let marked = "";
  let last = 0;
  for (const link of found) {
    if (link.start < last) continue; // overlapt een eerdere link
    marked += `${text.slice(last, link.start)}[${link.phrase}](${link.href})`;
    last = link.start + link.phrase.length;
  }
  return renderInline(marked + text.slice(last));
}

/** Alle links in een tekst, voor tests en controles. */
export function extractLinks(text: string): { label: string; href: string }[] {
  return Array.from(text.matchAll(INLINE_LINK))
    .map(([, label, href]) => ({ label, href }))
    .filter((link) => isAllowedHref(link.href));
}

/** Leesweergave: 68 tekens per regel, ruime alinea-afstand, tussenkoppen in Newsreader (zie `prose-reza`). */
export function ArticleText({ alineas }: { alineas: string[] }) {
  return (
    <div className="prose-reza">
      {alineas.map((alinea, i) =>
        isHeading(alinea) ? <h2 key={i}>{headingText(alinea)}</h2> : <p key={i}>{renderInline(alinea)}</p>,
      )}
    </div>
  );
}
