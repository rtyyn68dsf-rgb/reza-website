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
export function AchterReza({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { achterReza } = dictionary.home;

  return (
    <section className="gold-glow section-y">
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
            {achterReza.body.map((paragraph) => (
              <p key={paragraph} className="text-lead mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-10 flex snap-x snap-mandatory gap-0 overflow-x-auto overscroll-x-contain pb-3 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
            {achterReza.values.map((value, i) => (
              <div key={value.title} className="min-w-[78vw] snap-start border-l border-border/60 px-6 first:border-l-0 first:pl-0 sm:min-w-0 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <Reveal delayMs={i * 50}><dt className="!text-base font-medium text-gold">{value.title}</dt><dd className="mt-1 text-[0.9375rem] text-muted-foreground">{value.description}</dd></Reveal>
              </div>
            ))}
          </dl>

          <Button href={`/${locale}/over-reza`} variant="secondary" size="md" className="mt-8">
            {achterReza.linkLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
