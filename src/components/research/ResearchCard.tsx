import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Study } from "@/data/studies";
import { Card } from "@/components/ui/Card";

type ResearchCardProps = {
  study: Study;
  locale: Locale;
  pillarLabel: string;
  labels: Dictionary["onderzoeken"]["studyLabels"];
};

/**
 * Herbruikbare kaart voor de evidence library (overzichtspagina en
 * eventuele toekomstige "gerelateerd onderzoek"-lijsten op andere
 * pagina's). Toont titel, pijler, REZA evidence rating (A/B/C/D) en een
 * korte conclusie, en linkt door naar de detailpagina — niet rechtstreeks
 * naar de externe bron, die staat op de detailpagina zelf (master
 * briefing: "elke card toont ... link/detail").
 */
export function ResearchCard({ study, locale, pillarLabel, labels }: ResearchCardProps) {
  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <span className="text-eyebrow !text-[0.6875rem] text-subtle-foreground">{pillarLabel}</span>
        <span
          className="text-eyebrow border-gold-border shrink-0 rounded-[2px] border px-2 py-1 !text-[0.6875rem]"
          aria-label={`${labels.viewDetail}: ${study.rating}`}
        >
          {study.rating}
        </span>
      </div>

      <h3 className="mt-2 !text-lg !normal-case !tracking-normal">
        <Link href={`/${locale}/onderzoeken/${study.slug}`} className="interactive-motion hover:text-gold">
          {study.topic[locale]}
        </Link>
      </h3>
      <p className="mt-1 text-[0.8125rem] text-subtle-foreground">
        {study.authors.split(",")[0]}
        {study.authors.includes(",") ? (locale === "nl" ? " e.a." : " et al.") : ""} · {study.year} ·{" "}
        {study.journal.split(/\s\d/)[0]}
      </p>

      <p className="mt-3 line-clamp-4 text-muted-foreground">{study.summary[locale]}</p>

      <Link
        href={`/${locale}/onderzoeken/${study.slug}`}
        className="interactive-motion mt-4 text-[0.9375rem] font-medium text-gold hover:underline"
      >
        {labels.viewDetail} →
      </Link>
    </Card>
  );
}
