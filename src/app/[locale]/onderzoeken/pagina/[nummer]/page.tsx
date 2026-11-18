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
  return buildPageMetadata({ locale, path: libraryPagePath(page), title, description: d.onderzoeken.heroIntro[0], siteName: d.meta.siteName });
}

export default async function LibraryPage(props: Props) {
  const { locale, page, d, title } = await pageData(props);
  return <Chapter>
    <h1 id="bibliotheek" className="mb-8">{title}</h1>
    <ResearchLibrary page={page} studies={toStudySummaries(studies, locale)} locale={locale} onderzoeken={d.onderzoeken} />
  </Chapter>;
}
