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

        <ol className="mt-10 grid list-none gap-x-8 gap-y-10 pl-0 sm:grid-cols-2 lg:grid-cols-3">
          {method.steps.map((step, i) => (
            <Reveal key={step.title} delayMs={i * 50}>
              <li className="hairline pt-6">
                <span className="text-gold text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 !text-lg !normal-case !tracking-normal">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </li>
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
