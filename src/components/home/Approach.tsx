import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Approach({ dictionary }: { dictionary: Dictionary }) {
  const { approach } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <h2 className="mt-3">{approach.title}</h2>
          <p className="text-lead mt-4">{approach.lead}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {approach.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60}>
              <Card className="h-full">
                <h3 className="!text-lg !normal-case !tracking-normal">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-[0.9375rem] text-subtle-foreground">{approach.note}</p>
      </Container>
    </section>
  );
}
