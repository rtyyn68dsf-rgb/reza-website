import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Gratis proefles (6 oktober 2026): hoe de eerste afspraak verloopt, in
 * drie stappen, met de praktische feiten ernaast. Alleen door Roberto
 * bevestigde feiten (duur, locatie, kosten, iemand meenemen mag).
 */
export function Trial({ dictionary }: { dictionary: Dictionary }) {
  const { trial } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide" className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <Eyebrow>{trial.eyebrow}</Eyebrow>
          <h2 className="mt-3">{trial.title}</h2>
          <p className="text-lead mt-4 max-w-xl">{trial.lead}</p>

          <ol className="mt-10 grid list-none gap-8 pl-0 sm:grid-cols-3">
            {trial.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delayMs={i * 60} className="hairline pt-5">
                <span className="text-eyebrow !text-[0.7rem] text-subtle-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 !text-lg !normal-case !tracking-normal">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delayMs={80} className="lg:pt-10">
          <dl className="grid gap-5 border border-border bg-background/60 p-6 sm:p-8">
            {trial.facts.map((fact) => (
              <div key={fact.label} className="border-b border-divider pb-4 last:border-b-0 last:pb-0">
                <dt className="text-eyebrow !text-[0.7rem]">{fact.label}</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Button
            href="#proefles"
            variant="primary"
            size="lg"
            className="mt-6 w-full"
            data-cta="primary"
            data-cta-surface="trial_steps"
          >
            {trial.ctaLabel}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
