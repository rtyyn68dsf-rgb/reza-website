import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Rating } from "@/data/studies";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { Folio, FolioRows } from "@/components/ui/Folio";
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
          <p className="label">{t.eyebrow}</p>
          <h2 id="bewijs" className="mt-3 max-w-[16ch]">
            {t.title}
          </h2>
          <p className="mt-6 font-display text-h3 text-fg">{t.honesty}</p>
          <p className="mt-5 measure text-fg-muted">{t.lead}</p>
          <Button href={`/${locale}/onderzoeken`} variant="secondary" className="mt-7">
            {t.ctaLabel}
          </Button>
        </div>
        <Folio title={t.folioTitle} status="fact" statusLabel={t.folioStatus} className="self-start" labelledBy="bibliotheek-stand">
          <FolioRows
            rows={[
              { label: t.countLabel, value: <span className="numerals">{stats.total}</span> },
              { label: t.updatedLabel, value: stats.lastUpdated },
              ...(stats.newCount > 0 ? [{ label: t.newLabel, value: <span className="numerals">{stats.newCount}</span> }] : []),
            ]}
          />
          <EvidenceDistribution className="mt-6" data={stats.byRating} labels={ratingLabels} caption={t.distributionLabel} />
        </Folio>
      </div>
    </Chapter>
  );
}
