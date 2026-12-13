import { NotFoundContent, type NotFoundTexts } from "@/components/system/NotFoundContent";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Next.js geeft not-found.tsx geen route-params mee. De teksten van beide
 * talen gaan daarom mee naar `NotFoundContent`, dat de taal uit het pad leest
 * (13-12-2026: onder /en stond de 404 in het Nederlands).
 */
export default function NotFound() {
  const texts = Object.fromEntries(
    locales.map((locale) => {
      const dictionary = getDictionary(locale);
      return [locale, { ...dictionary.notFound, library: dictionary.nav.onderzoeken } satisfies NotFoundTexts];
    }),
  ) as Record<Locale, NotFoundTexts>;
  return <NotFoundContent texts={texts} />;
}
