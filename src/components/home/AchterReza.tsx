import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Voorheen "Family": vertelde de letterverklaring van de naam REZA, die
 * ook al op Over REZA stond (vastgestelde inconsistentie, nulmeting §10).
 * Deze sectie vertelt nu het verhaal achter de begeleiding zelf; de
 * naamverklaring staat voortaan uitsluitend op Over REZA.
 *
 * 15-08-2026: het merkmerk-beeld is hier vervangen door Foto 2
 * ("Hallo, ik ben Roberto") — deze sectie introduceert immers letterlijk
 * de persoon achter de begeleiding, dus dat is de scène die hier hoort.
 * Zelfde foto komt terug op de Over REZA-pagina (die deze sectie ook
 * doorlinkt), zie DESIGN.md "Photography Placeholder System".
 */
export function AchterReza({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { achterReza } = dictionary.home;
  const { photography } = dictionary;

  return (
    <section className="gold-glow section-y">
      <Container width="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal className="mx-auto w-full max-w-[16rem] lg:max-w-none">
          <PortraitFrame
            index={2}
            prefix={photography.eyebrowPrefix}
            shortLabel={photography.foto2.shortLabel}
            caption={photography.foto2.caption}
          />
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

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-5">
            {achterReza.values.map((value, i) => (
              <Reveal key={value.title} delayMs={i * 50}>
                <dt className="!text-base font-medium text-gold">{value.title}</dt>
                <dd className="mt-1 text-[0.9375rem] text-muted-foreground">{value.description}</dd>
              </Reveal>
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
