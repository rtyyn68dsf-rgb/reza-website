import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";

export function Pillars({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { pillars } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{pillars.eyebrow}</Eyebrow>
          <h2 className="mt-3">{pillars.title}</h2>
          <p className="text-lead mt-4">{pillars.lead}</p>
        </div>

        <ol className="mt-12 grid list-none border-y border-border p-0 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.items.map((item, i) => (
            <li key={item.title} className="border-b border-l border-border p-6 first:border-l lg:min-h-[17rem] lg:border-b-0">
              <Reveal delayMs={i * 60} className="flex h-full flex-col">
                <span className="mono-label text-gold" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-auto pt-12"><h3 className="!text-2xl">{item.title}</h3><p className="mt-3 text-sm text-subtle-foreground">{item.description}</p></div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Button href={`/${locale}/begeleiding`} variant="secondary" size="md" className="mt-8">
          {pillars.linkLabel}
        </Button>
        {locale === "nl" ? (
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
            Twijfelt u welke pijler bij u nu het meeste aandacht vraagt?{" "}
            <a href={performanceProfileUrl("pillars")} className="text-link" data-cta="secondary">
              {PERFORMANCE_PROFILE.cta}
            </a>
          </p>
        ) : null}
      </Container>
    </section>
  );
}
