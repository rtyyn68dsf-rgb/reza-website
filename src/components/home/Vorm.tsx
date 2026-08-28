import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/** Begeleidingsvorm (1-op-1 / 1-op-2), losstaand van de vijf inhoudelijke pijlers — voorheen "Approach". */
export function Vorm({ dictionary }: { dictionary: Dictionary }) {
  const { vorm } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{vorm.eyebrow}</Eyebrow>
          <h2 className="mt-3">{vorm.title}</h2>
          <p className="text-lead mt-4">{vorm.lead}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-8">
          {vorm.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60}>
              <Card className="h-full">
                <h3 className="!text-lg !normal-case !tracking-normal">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
