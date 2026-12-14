import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Rating } from "@/data/studies";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { StatusTag } from "@/components/ui/StatusTag";
import { EvidenceDistribution } from "@/components/system/EvidenceDistribution";
import { getLibraryStats } from "@/lib/library-stats";

/**
 * De onderzoeksbibliotheek op de homepage: de belofte (bronnen online, ook
 * de tegenvallende) naast de live stand: datum, wat er nieuw is en de
 * verdeling naar bewijskracht. Alle getallen komen uit de data.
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
          <p className="mt-5 measure text-fg-muted">{t.lead}</p>
          <Button href={`/${locale}/onderzoeken`} variant="primary" arrow className="mt-7" data-cta="primary" data-cta-surface="home_evidence">
            {t.ctaLabel}
          </Button>
        </div>
        {/* Geen tweede folio op de homepage; de verdeling is het bewijs, de stand staat al in "Stand van REZA". */}
        <div className="self-center">
          <EvidenceDistribution data={stats.byRating} labels={ratingLabels} caption={
              <Link
                href={`/${locale}/onderzoeken#beoordeling`}
                className="-my-3 inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold"
              >
                {t.distributionLabel}
              </Link>
            }
          />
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
