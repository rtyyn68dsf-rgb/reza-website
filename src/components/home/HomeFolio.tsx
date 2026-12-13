import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Folio, FolioRows } from "@/components/ui/Folio";
import { publishedBlogPosts } from "@/data/blog";
import { getLibraryStats } from "@/lib/library-stats";
import { metTelOp } from "@/components/diepte/met-tel-op";

/**
 * "Stand van REZA" (11-11-2026), de signatuur van de homepage: op één vel
 * wat er nu is (bibliotheek en artikelen, live uit de data), wat eraan komt
 * (de Strength Tracker) en waar u kunt sporten (de groepslessen). Het
 * verschiet noemt alleen het jaar. Geen verzonnen cijfers.
 *
 * Onder 1024px staat het vel onder de ingangen (EntryRoutes), die de aantallen
 * van bibliotheek en blogs al tonen; die twee regels en de voetregel over het live tellen vallen daar weg (26-11-2026).
 */
export function HomeFolio({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.folio;
  const stats = getLibraryStats(locale);
  const nbsp = (value: string) => value.replace(/ /g, " ");

  return (
    <Folio title={t.title} status="fact" statusLabel={t.status} footer={<p className="text-meta">{t.footer}</p>} footerClassName="max-lg:hidden" labelledBy="stand-van-reza">
      <FolioRows
        rows={[
          { label: t.libraryLabel, value: <span className="numerals">{metTelOp(t.libraryValue, stats.total, { date: nbsp(stats.lastUpdated) })}</span>, className: "max-lg:hidden" },
          { label: t.articlesLabel, value: <span className="numerals">{metTelOp(t.articlesValue, publishedBlogPosts.length)}</span>, className: "max-lg:hidden" },
          { label: t.appLabel, value: t.appValue, href: `/${locale}/strength-tracker` },
          { label: t.groupsLabel, value: t.groupsValue, href: `/${locale}/groepslessen` },
          { label: t.nextLabel, value: <span className="numerals">{t.nextValue}</span> },
        ]}
      />
    </Folio>
  );
}
