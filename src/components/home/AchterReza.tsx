import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Voorheen "Family": vertelde de letterverklaring van de naam REZA, die
 * ook al op Over REZA stond (vastgestelde inconsistentie, nulmeting §10).
 * Deze sectie vertelt nu het verhaal achter de begeleiding zelf; de
 * naamverklaring staat voortaan uitsluitend op Over REZA.
 */
export function AchterReza({
  locale,
  dictionary,
  compact = false,
}: {
  locale: Locale;
  dictionary: Dictionary;
  /**
   * Homepage (6 oktober 2026): alleen de eerste alinea, zonder de vijf
   * waarden. Het volledige verhaal en de waarden staan op Over REZA.
   */
  compact?: boolean;
}) {
  const { achterReza } = dictionary.home;
  const paragraphs = compact ? achterReza.body.slice(0, 1) : achterReza.body;

  return (
    <section className="section-y">
      <Container width="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal className="clinical-panel mx-auto grid aspect-square w-full max-w-[19rem] place-items-center lg:max-w-none">
          <div className="grid h-40 w-40 place-items-center rounded-full border border-gold/40 text-center shadow-[inset_0_0_0_8px_var(--background),0_0_0_1px_rgb(194_166_117_/_0.12)]">
            <span className="font-display text-8xl font-normal text-gold">R</span>
          </div>
        </Reveal>

        <div>
          <Eyebrow>{achterReza.eyebrow}</Eyebrow>
          <h2 className="mt-3">{achterReza.title}</h2>
          <div className="mt-4 max-w-xl">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lead mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>

          {compact ? null : (
          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {achterReza.values.map((value, i) => (
              <div key={value.title} className="hairline pt-4">
                <Reveal delayMs={i * 50}><dt className="text-base font-semibold text-foreground">{value.title}</dt><dd className="mt-1 text-[0.9375rem] text-muted-foreground">{value.description}</dd></Reveal>
              </div>
            ))}
          </dl>
          )}

          <Button href={`/${locale}/over-reza`} variant="secondary" size="md" className="mt-8">
            {achterReza.linkLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
