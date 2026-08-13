import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/*
 * Eén klein, consistent icoon per pijler — puur ter visuele herkenning
 * (sectie "Onze Methodiek" uit de opdracht), geen decoratie zonder functie.
 * Inline SVG, geen icon-library-dependency (sectie 9: geen dependency-
 * stack als het niet nodig is), één kleur (`currentColor`, gezet op goud
 * via de wrapper) zodat ze in dezelfde gouden "materiaal"-taal zitten als
 * de rest van het merk. `aria-hidden` — de titel eronder draagt de
 * betekenis, het icoon is decoratief.
 */
const icons = [
  // Training — halter
  (
    <path
      key="training"
      d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // Voeding — blad
  (
    <path
      key="voeding"
      d="M6 18c-1-5 1-11 12-12 1 9-3 12-12 12Zm0 0c1.5-3 4-5.5 7-7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  // Mentale coaching — hoofd/focus
  (
    <path
      key="mentaal"
      d="M12 4a6 6 0 0 0-4 10.5V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.5A6 6 0 0 0 12 4Zm-2 16h4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  // Prestatie & herstel — hartslag/puls
  (
    <path
      key="prestatie"
      d="M3 12h4l2-6 4 12 2-6h6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
];

export function Pillars({ dictionary }: { dictionary: Dictionary }) {
  const { pillars } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{pillars.eyebrow}</Eyebrow>
          <h2 className="mt-3">{pillars.title}</h2>
          <p className="text-lead mt-4">{pillars.lead}</p>
        </div>

        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Verbindingslijn tussen de vier pijlers op desktop — visualiseert
              "onderling verbonden" uit de kop hierboven, i.p.v. het alleen
              te beweren. */}
          <div className="hairline-fade absolute left-0 right-0 top-11 hidden lg:block" aria-hidden="true" />

          {pillars.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60}>
              <Card className="relative h-full">
                <span
                  className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-border bg-surface text-gold"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    {icons[i % icons.length]}
                  </svg>
                </span>
                <h3 className="mt-4 !text-lg !normal-case !tracking-normal">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
