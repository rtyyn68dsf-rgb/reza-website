import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { StudySummary } from "@/data/studies";

type ResearchCardProps = {
  study: StudySummary;
  locale: Locale;
  pillarLabel: string;
  labels: Dictionary["onderzoeken"]["studyLabels"];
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
 * detailpagina zelf) — één klikbaar element per rij, geen geneste links.
 *
 * Conclusie-eerst: onder de titel staat de kernbevinding (`summary`) op
 * elk formaat, zodat de bezoeker de uitkomst van een studie kan scannen
 * zonder eerst door te klikken. De bibliografische verificatie
 * (auteur · tijdschrift) blijft de rechterkolom.
 */
export function ResearchCard({
  study,
  locale,
  pillarLabel,
  labels,
  ratingLabel,
  index,
}: ResearchCardProps) {
  // TASK-HEALTH-004: authorLine is server-side voorbereid in StudySummary
  // (firstAuthor + hasMultipleAuthors). Hier alleen de locale-specifieke
  // "e.a."/"et al."-suffix toevoegen bij meerdere auteurs.
  const authorLine =
    study.firstAuthor +
    (study.hasMultipleAuthors ? (locale === "nl" ? " e.a." : " et al.") : "");
  const journalLine = study.journal.split(/\s\d/)[0];

  return (
    <Link
      href={`/${locale}/onderzoeken/${study.slug}`}
      className="interactive-motion grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-2 border-b border-divider py-6 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8"
    >
      {/* [ID / Jaar] */}
      <div className="text-subtle-foreground">
        <p className="text-[0.8125rem] tabular-nums text-muted-foreground">
          {String(index).padStart(3, "0")}
        </p>
        <p className="mt-0.5 text-[0.75rem] tabular-nums">{study.year}</p>
      </div>

      {/* [Titel & Onderwerp] */}
      <div className="min-w-0">
        <span className="text-[0.75rem] text-subtle-foreground">
          {pillarLabel}
        </span>
        {/* Markering van de laatste actualiteitenronde. Goud is in de
            ontwerpbasis voorbehouden aan de primaire actie en de actieve
            staat; dit is de actieve staat van de bibliotheek zelf — wat er
            deze week bij kwam — en blijft daarom één woord zonder kader. */}
        {study.isNieuw ? (
          <span className="ml-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold">
            {locale === "nl" ? "Nieuw" : "New"}
          </span>
        ) : null}
        <h3 className="mt-1.5 !text-lg !normal-case !tracking-normal text-foreground">
          {study.plainTitle || study.topic}
        </h3>
        {study.plainTitle ? (
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-subtle-foreground">
            {study.topic}
          </p>
        ) : null}
        {/* Conclusie-eerst: leesbare uitkomst, met de bestaande samenvatting als terugval. */}
        <p className="mt-3 line-clamp-2 text-[0.9375rem] text-muted-foreground sm:max-w-[52ch]">
          {study.verdict || study.summary}
        </p>
        <p className="mt-2 text-[0.8125rem] text-subtle-foreground sm:hidden">
          {authorLine} · {journalLine}
        </p>
      </div>

      {/* [Tijdschrift / Verificatie] */}
      <div className="col-span-2 flex items-start justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:text-right">
        <div className="hidden sm:block">
          <p className="text-[0.8125rem] text-muted-foreground">{authorLine}</p>
          <p className="mt-0.5 text-[0.8125rem] text-subtle-foreground">
            {journalLine}
          </p>
        </div>
        {/* Bewijsniveau als letter zonder kader (11-09-2026): een omrand
            badge-blokje per rij gaf de lijst het template-uiterlijk. */}
        <p
          className="shrink-0 text-[0.8125rem] text-muted-foreground"
          aria-label={`${labels.viewDetail}: ${study.rating} — ${ratingLabel}`}
        >
          <span className="font-semibold text-foreground">{study.rating}</span>
          {" — "}
          {ratingLabel}
        </p>
      </div>
    </Link>
  );
}
