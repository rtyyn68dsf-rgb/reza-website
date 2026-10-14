import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Rating } from "@/data/studies";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { StatusTag } from "@/components/ui/StatusTag";
import { EvidenceDistribution } from "@/components/system/EvidenceDistribution";
import { getLibraryStats } from "@/lib/library-stats";

/**
 * Hoofdstuk 6 — het bewijs. De belofte ("waar het bewijs dun is, hoort u dat
 * ook") naast de live stand van de bibliotheek: aantal, datum, wat er nieuw is
 * en de verdeling naar bewijskracht. Alle getallen komen uit de data.
 */
export function Evidence({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.research;
  const stats = getLibraryStats(locale);
  const ratingLabels = Object.fromEntries(dictionary.onderzoeken.ratings.map((r) => [r.grade, r.label])) as Record<Rating, string>;

  return (
    <Chapter ruled aria-labelledby="bewijs">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="bewijs" className="max-w-[16ch]">
            {t.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{t.lead}</p>
          <Button href={`/${locale}/onderzoeken`} variant="secondary" className="mt-7">
            {t.ctaLabel}
          </Button>
        </div>
        {/* Revisieronde 2: geen tweede folio op de homepage; de verdeling is het bewijs, de stand staat al in het Performance Folio. */}
        <div className="self-center">
          <EvidenceDistribution data={stats.byRating} labels={ratingLabels} caption={t.distributionLabel} />
          <div className="mt-5 border-t border-rule pt-4 text-small text-fg-muted">
            <StatusTag status="fact">{t.folioStatus}</StatusTag>
            <p className="mt-1">
              {t.updatedLabel} <span className="whitespace-nowrap">{stats.lastUpdated}</span>
              {stats.newCount > 0 ? ` · ${t.newLabel.toLowerCase()}: ${stats.newCount}` : ""}
            </p>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
