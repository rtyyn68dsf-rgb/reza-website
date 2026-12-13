import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { LAATSTE_RONDE, isNieuwInLaatsteRonde, studies, type Study } from "@/data/studies";
import { formatLongDate } from "@/lib/format-date";
import { fill } from "@/lib/library-stats";

/**
 * Nieuw onderzoek bovenaan de homepage (opdracht Roberto, 15-11-2026), naar het
 * voorbeeld van de blogmelding op rezalegal.nl: één smalle, gouden regel boven
 * de kop van de hero, op een telefoon dus in beeld zonder scrollen.
 *
 * De regel hangt aan de ronde, niet aan de klok: hij toont alleen studies die in
 * de laatste actualiteitenronde zijn toegevoegd of herzien
 * (`isNieuwInLaatsteRonde`). Levert een ronde niets nieuws op, dan verdwijnt de
 * regel vanzelf; er staat nooit "nieuw" bij iets wat niet nieuw is.
 */
export function nieuwOnderzoek(alle: Study[] = studies): Study[] {
  return alle.filter(isNieuwInLaatsteRonde).sort((a, b) => b.year - a.year || a.slug.localeCompare(b.slug));
}

export function NieuwOnderzoekMelding({
  locale,
  dictionary,
  className = "",
}: {
  locale: Locale;
  dictionary: Dictionary;
  className?: string;
}) {
  const nieuw = nieuwOnderzoek();
  const eerste = nieuw[0];
  if (!eerste) return null;
  const t = dictionary.home.newResearch;
  const titel = eerste.plainTitle?.[locale] || eerste.topic[locale];
  const meer = nieuw.length - 1;

  return (
    <Link
      href={`/${locale}/onderzoeken/${eerste.slug}`}
      className={`group flex max-w-[40rem] items-start gap-3 plaat-goud rounded-[var(--radius-sheet)] border border-gold/60 bg-sheet px-4 py-3 hover:border-gold ${className}`}
      data-testid="nieuw-onderzoek"
    >
      <span className="mt-0.5 shrink-0 bg-gold px-1.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-background">
        {t.badge}
      </span>
      <span className="min-w-0 text-small leading-snug">
        <span className="block text-meta text-fg-subtle sm:uppercase sm:tracking-[0.1em]">
          {t.label} · <time dateTime={LAATSTE_RONDE}>{formatLongDate(LAATSTE_RONDE, locale)}</time>
        </span>
        <span className="mt-1 line-clamp-2 block text-fg group-hover:text-gold">
          {titel} <span aria-hidden="true">→</span>
        </span>
        {meer > 0 ? (
          <span className="mt-1 block text-meta text-fg-subtle">{fill(t.more, { count: meer })}</span>
        ) : null}
      </span>
    </Link>
  );
}
