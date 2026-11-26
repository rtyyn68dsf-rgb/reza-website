import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { noBreak } from "@/lib/no-break";

/**
 * "Liever zelf in beweging?" (11-11-2026): de brug van lezen naar sporten.
 * Groepslessen bij Open Air (via de eigen pagina, waar het verhaal staat) en
 * de eigen 1-op-1 training (26-11-2026; REZA Fit vervalt).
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
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button href={`/${locale}/groepslessen`} variant="secondary">
            {t.linkLabel}
          </Button>
          <Button href={`/${locale}/personal-training`} variant="outline" data-cta="secondary" data-cta-surface="home_groups">
            {t.personalLabel}
          </Button>
        </div>
      </div>
    </Chapter>
  );
}
