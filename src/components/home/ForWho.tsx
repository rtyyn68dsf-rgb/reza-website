import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function ForWho({ dictionary }: { dictionary: Dictionary }) {
  const { forWho } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{forWho.eyebrow}</Eyebrow>
          <h2 className="mt-3">{forWho.title}</h2>
          <p className="text-lead mt-4">{forWho.lead}</p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {forWho.points.map((point, i) => (
            <Reveal key={point.title} delayMs={i * 60}>
              <div className="hairline pt-6">
                <span className="text-gold text-eyebrow !text-[0.7rem] block mb-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="!text-base !tracking-[0.08em]">{point.title}</h3>
                <p className="mt-2 text-muted-foreground">{point.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
