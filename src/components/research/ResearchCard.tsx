import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Study } from "@/data/studies";
import { EvidenceBadge } from "@/components/research/EvidenceBadge";

type ResearchCardProps = {
  study: Study;
  locale: Locale;
  pillarLabel: string;
  labels: Dictionary["onderzoeken"]["studyLabels"];
  /** Volledige graad-omschrijving (bv. "Hoog vertrouwen") voor de EvidenceBadge — opgezocht in `onderzoeken.ratings` door ResearchLibrary. */
  ratingLabel: string;
  /** Stabiele catalogusindex (1-gebaseerd) in de ongefilterde lijst — blijft
   * gelijk ongeacht welk pijlerfilter actief is, zoals bij een echte
   * bibliografie-index. */
  index: number;
};

/**
 * Eén rij in de bibliografische index (richtlijn sectie 4: "Present as a
 * bibliographical archive / index list rather than grid cards" —
 * 14-08-2026-pivot, zie DESIGN.md). Was een <Card>-grid-item; nu een
 * regel in een doorlopende lijst met drie kolommen — [ID/Jaar] |
 * [Titel & Onderwerp] | [Tijdschrift/Verificatie] — gescheiden door een
 * 1px onderrand i.p.v. een omkaderde kaart. Linkt door naar de
 * detailpagina, niet rechtstreeks naar de externe bron (die staat op de
 * detailpagina zelf).
 */
export function ResearchCard({ study, locale, pillarLabel, labels, ratingLabel, index }: ResearchCardProps) {
  const authorLine =
    study.authors.split(",")[0] + (study.authors.includes(",") ? (locale === "nl" ? " e.a." : " et al.") : "");
  const journalLine = study.journal.split(/\s\d/)[0];

  return (
    <Link
      href={`/${locale}/onderzoeken/${study.slug}`}
      className="interactive-motion group grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-2 border-b border-divider py-6 hover:border-gold-hairline sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8"
    >
      {/* [ID / Jaar] */}
      <div className="text-subtle-foreground">
        <p className="text-[0.8125rem] tabular-nums tracking-[0.04em] text-muted-foreground">
          {String(index).padStart(3, "0")}
        </p>
        <p className="mt-0.5 text-[0.75rem] tabular-nums">{study.year}</p>
      </div>

      {/* [Titel & Onderwerp] */}
      <div className="min-w-0">
        <span className="text-eyebrow !text-[0.6875rem] text-subtle-foreground">{pillarLabel}</span>
        <h3 className="mt-1.5 !text-lg !normal-case !tracking-normal text-foreground group-hover:text-gold">
          {study.topic[locale]}
        </h3>
        <p className="mt-3 line-clamp-2 text-[0.9375rem] text-muted-foreground sm:hidden">
          {study.summary[locale]}
        </p>
        <p className="mt-2 text-[0.8125rem] text-subtle-foreground sm:hidden">
          {authorLine} · {journalLine}
        </p>
      </div>

      {/* [Tijdschrift / Verificatie] */}
      <div className="col-span-2 flex items-start justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:text-right">
        <div className="hidden sm:block">
          <p className="text-[0.8125rem] text-muted-foreground">{authorLine}</p>
          <p className="mt-0.5 text-[0.8125rem] text-subtle-foreground">{journalLine}</p>
        </div>
        <EvidenceBadge rating={study.rating} label={ratingLabel} aria-label={`${labels.viewDetail}: ${study.rating} — ${ratingLabel}`} />
      </div>
    </Link>
  );
}
