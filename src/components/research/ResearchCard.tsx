import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Rating, StudySummary } from "@/data/studies";
import { cn } from "@/lib/cn";

type ResearchCardProps = {
  study: StudySummary;
  locale: Locale;
  pillarLabel: string;
  labels: Dictionary["onderzoeken"]["studyLabels"];
  newLabel: string;
  ratingLabel: string;
  /** Stabiele catalogusindex (1-gebaseerd) in de ongefilterde lijst, zoals in een bibliografie. */
  index: number;
};

const ratingTone: Record<Rating, string> = {
  A: "bg-evidence-a",
  B: "bg-evidence-b",
  C: "bg-evidence-c",
  D: "bg-evidence-d",
};

/**
 * Eén rij in de bibliografische index (redesign 14-10-2026). Conclusie eerst:
 * titel in gewone taal, oorspronkelijk onderwerp, de leesbare conclusie (of de
 * samenvatting), en rechts auteur, tijdschrift en bewijskracht. De hele rij is
 * één link naar de detailpagina; de externe bron staat daar.
 */
export function ResearchCard({ study, locale, pillarLabel, labels, newLabel, ratingLabel, index }: ResearchCardProps) {
  const authorLine = study.firstAuthor + (study.hasMultipleAuthors ? (locale === "nl" ? " e.a." : " et al.") : "");
  const journalLine = study.journal.split(/\s\d/)[0];

  return (
    <Link
      href={`/${locale}/onderzoeken/${study.slug}`}
      className="group grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-rule py-6 transition-colors duration-[160ms] focus-visible:-outline-offset-2 md:grid-cols-[4.5rem_minmax(0,1fr)_14rem] md:gap-x-8 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-sheet"
    >
      <div className="numerals text-fg-subtle">
        <p className="text-small text-fg-muted">{String(index).padStart(3, "0")}</p>
        <p className="text-meta">{study.year}</p>
      </div>

      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 text-meta text-fg-subtle">
          <span>{pillarLabel}</span>
          {study.isNieuw ? <span className="font-semibold text-gold">{newLabel}</span> : null}
        </p>
        <h3 className="mt-1.5 font-display text-h4 text-fg underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-[160ms] group-hover:decoration-rule-strong">
          {study.plainTitle || study.topic}
        </h3>
        {study.plainTitle ? <p className="mt-1 text-meta text-fg-subtle">{study.topic}</p> : null}
        <p className="mt-3 line-clamp-3 max-w-[60ch] text-small text-fg-muted md:line-clamp-2">{study.verdict || study.summary}</p>
      </div>

      <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-rule pt-3 md:col-span-1 md:flex-col md:items-end md:border-t-0 md:pt-0 md:text-right">
        <div className="text-meta">
          <p className="text-fg-muted">{authorLine}</p>
          <p className="text-fg-subtle">{journalLine}</p>
        </div>
        <p className="flex items-center gap-2 text-meta text-fg-muted" aria-label={`${labels.viewDetail}: ${study.rating} — ${ratingLabel}`}>
          <span aria-hidden="true" className={cn("inline-block h-2.5 w-2.5", ratingTone[study.rating])} />
          <span className="font-semibold text-fg">{study.rating}</span>
          {" — "}
          {ratingLabel}
        </p>
      </div>
    </Link>
  );
}
