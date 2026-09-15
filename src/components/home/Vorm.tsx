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

        {/*
          * Asymmetrisch grid (REZA Digital Upgrade, 5 september 2026):
          * 1-op-1 krijgt iets meer ruimte dan 1-op-2, i.p.v. twee
          * identiek brede kaarten. Kaarten blijven niet-klikbaar (geen
          * `interactive`), dus geen hover-randkleur toegevoegd.
          */}
        <div className="mt-12 grid gap-6 sm:grid-cols-5 sm:gap-8">
          {vorm.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60} className={i === 0 ? "sm:col-span-3" : "sm:col-span-2"}>
              <Card className="h-full">
                <div className="mb-14 flex items-center justify-between">
                  <span className="mono-label rounded-full border border-border px-3 py-2 text-steel">{i === 0 ? "Capaciteit: exclusief" : "Ratio: 1 trainer / 2"}</span>
                  <span className="mono-label text-subtle-foreground">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="!text-3xl">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
