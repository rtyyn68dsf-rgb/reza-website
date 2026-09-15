import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Method({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { method } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide">
        <Eyebrow>{method.eyebrow}</Eyebrow>
        <h2 className="mt-3 max-w-xl">{method.title}</h2>
        <p className="text-lead mt-4 max-w-xl">{method.lead}</p>

        <ol className="mt-12 grid list-none gap-4 pl-0 sm:grid-cols-2 lg:grid-cols-3">
          {method.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delayMs={i * 50} className="clinical-panel clinical-panel-hover relative min-h-[16rem] overflow-hidden p-7">
              <span className="mono-label text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="pointer-events-none absolute -bottom-12 right-3 font-display text-[10rem] leading-none text-white/[0.025]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-14 !text-2xl">{step.title}</h3>
              <p className="relative mt-3 text-sm text-subtle-foreground">{step.description}</p>
            </Reveal>
          ))}
        </ol>

        <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg" className="mt-10">
          {method.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
