import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/*
 * Begeleidingsvorm (individuele training / training met twee personen),
 * losstaand van de vijf inhoudelijke pijlers. Presentatie als een rustige
 * tekst-sectie met een subtiele verticale lijn als scheidselement — geen
 * zware kaartblokken, geen pijlen. De titels staan als inloop-koppen; de
 * beschrijvingen als doorlopende tekst eronder.
 */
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

        <div className="mt-12 grid gap-0 sm:grid-cols-2 sm:divide-x sm:divide-border">
          {vorm.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 80}>
              <div className={`hairline py-8 sm:border-t-0 ${i > 0 ? "sm:pl-10" : "sm:pr-10"}`}>
                <p className="text-eyebrow !text-[0.7rem]">{item.title}</p>
                <p className="mt-4 max-w-prose text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
