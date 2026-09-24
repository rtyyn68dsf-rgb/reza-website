import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PERFORMANCE_PROFILE } from "@/lib/performance-profile";
import { PerformanceProfileButton } from "@/components/performance-profile/PerformanceProfileCta";

export function FinalCta({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cta } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="article" className="text-center">
        <h2>{cta.title}</h2>
        <p className="text-lead mx-auto mt-4 max-w-lg">{cta.lead}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {cta.ctaPrimary}
          </Button>
          {locale === "nl" ? (
            <PerformanceProfileButton placement="final_cta" />
          ) : (
            <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg">
              {cta.ctaSecondary}
            </Button>
          )}
        </div>
        {locale === "nl" ? (
          <p className="mx-auto mt-4 max-w-lg text-sm text-subtle-foreground">
            Twijfelt u nog? {PERFORMANCE_PROFILE.support}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
