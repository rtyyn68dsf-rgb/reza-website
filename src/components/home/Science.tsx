import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Science({ dictionary }: { dictionary: Dictionary }) {
  const { science } = dictionary.home;

  return (
    <section className="gold-glow section-y bg-surface/40">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{science.eyebrow}</Eyebrow>
          <h2 className="mt-3">{science.title}</h2>
          <p className="text-lead mt-4">{science.lead}</p>
        </div>

        <ol className="mt-12 grid list-none gap-8 pl-0 sm:grid-cols-4">
          {science.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.label}
              delayMs={i * 60}
              className="flex flex-col"
            >
              <span className="text-eyebrow !text-[0.7rem] text-subtle-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-2 !text-lg font-medium">{step.label}</span>
              <span className="mt-1 text-[0.9375rem] text-muted-foreground">
                {step.description}
              </span>
              {i < science.steps.length - 1 && (
                <span
                  className="hairline-fade mt-6 hidden sm:block"
                  aria-hidden="true"
                />
              )}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
