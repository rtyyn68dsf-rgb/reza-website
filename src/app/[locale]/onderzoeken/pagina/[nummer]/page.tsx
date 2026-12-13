import { notFound } from "next/navigation";
import { studies, toStudySummaries } from "@/data/studies";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { libraryPagePath, PAGE_SIZE } from "@/lib/library-pages";
import { ResearchLibrary } from "@/components/research/ResearchLibrary";
import { Chapter } from "@/components/ui/Chapter";

type Props = { params: Promise<{ locale: Locale; nummer: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  const pages = Math.ceil(studies.length / PAGE_SIZE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ nummer: String(i + 2) }));
}

async function pageData({ params }: Props) {
  const { locale, nummer } = await params;
  const page = Number(nummer);
  if (!Number.isInteger(page) || String(page) !== nummer || page < 2 || page > Math.ceil(studies.length / PAGE_SIZE)) notFound();
  const d = getDictionary(locale);
  const title = locale === "nl" ? `Onderzoeksbibliotheek · pagina ${page}` : `Research library · page ${page}`;
  return { locale, page, d, title };
}

export async function generateMetadata(props: Props) {
  const { locale, page, title, d } = await pageData(props);
  // Eigen beschrijving per pagina (13-12-2026): elke vervolgpagina had dezelfde lange inleiding als de eerste.
  const description =
    locale === "nl"
      ? `Onderzoeksbibliotheek van ${d.meta.siteName}, pagina ${page}: per onderzoek de conclusie, de bewijskracht en een link naar de originele publicatie.`
      : `Research library of ${d.meta.siteName}, page ${page}: for each study the conclusion, the strength of evidence and a link to the original publication.`;
  return buildPageMetadata({ locale, path: libraryPagePath(page), title, description, siteName: d.meta.siteName });
}

export default async function LibraryPage(props: Props) {
  const { locale, page, d, title } = await pageData(props);
  return <Chapter>
    <h1 id="bibliotheek" className="mb-8">{title}</h1>
    <ResearchLibrary page={page} studies={toStudySummaries(studies, locale)} locale={locale} onderzoeken={d.onderzoeken} />
  </Chapter>;
}
