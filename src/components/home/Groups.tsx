import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { partnerUrl } from "@/data/partners";
import { noBreak } from "@/lib/no-break";

/**
 * "Liever zelf in beweging?" (11-11-2026): de brug van lezen naar sporten.
 * Groepslessen bij Open Air (via de eigen pagina, waar het verhaal staat) en
 * persoonlijke begeleiding bij REZA Fit (rechtstreeks).
 */
export function Groups({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.groups;
  return (
    <Chapter tone="sheet" aria-labelledby="samen-sporten">
      <div className="max-w-[44rem]">
        <p className="label">{t.eyebrow}</p>
        <h2 id="samen-sporten" className="mt-3 max-w-[18ch]">
          {t.title}
        </h2>
        <p className="mt-5 measure text-fg-muted">{noBreak(t.lead)}</p>
        <div className="mt-8 flex flex-col items-start gap-x-6 gap-y-2 sm:flex-row sm:items-center">
          <Button href={`/${locale}/groepslessen`} variant="secondary">
            {t.linkLabel}
          </Button>
          <Button href={partnerUrl("rezaFit", "home")} variant="text" arrow data-cta="secondary" data-cta-surface="home_groups">
            {t.rezaFitLabel}
            <span className="sr-only"> ({dictionary.a11y.externalLink})</span>
          </Button>
        </div>
      </div>
    </Chapter>
  );
}
