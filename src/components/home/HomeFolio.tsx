import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Folio, FolioRows } from "@/components/ui/Folio";
import { publishedBlogPosts } from "@/data/blog";
import { fill, getLibraryStats } from "@/lib/library-stats";

/**
 * "Stand van REZA" (11-11-2026), de signatuur van de homepage: op één vel
 * wat er nu is (bibliotheek en artikelen, live uit de data), wat eraan komt
 * (de Strength Tracker) en waar u kunt sporten (de groepslessen). Het
 * verschiet noemt alleen het jaar. Geen verzonnen cijfers.
 */
export function HomeFolio({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.folio;
  const stats = getLibraryStats(locale);
  const nbsp = (value: string) => value.replace(/ /g, " ");

  return (
    <Folio title={t.title} status="fact" statusLabel={t.status} footer={<p className="text-meta">{t.footer}</p>} labelledBy="stand-van-reza">
      <FolioRows
        rows={[
          { label: t.libraryLabel, value: <span className="numerals">{fill(t.libraryValue, { count: stats.total, date: nbsp(stats.lastUpdated) })}</span> },
          { label: t.articlesLabel, value: <span className="numerals">{fill(t.articlesValue, { count: publishedBlogPosts.length })}</span> },
          { label: t.appLabel, value: t.appValue },
          { label: t.groupsLabel, value: t.groupsValue },
          { label: t.nextLabel, value: <span className="numerals">{t.nextValue}</span> },
        ]}
      />
    </Folio>
  );
}
