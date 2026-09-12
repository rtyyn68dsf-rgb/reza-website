import Image from "next/image";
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
    <section className="section-y">
      <Container width="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal className="mx-auto w-full max-w-[16rem] lg:max-w-none">
          <Image
            src="/brand/reza-logo-hero.png"
            alt=""
            width={600}
            height={600}
            className="h-auto w-full opacity-90"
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

          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {achterReza.values.map((value, i) => (
              <div key={value.title} className="hairline pt-4">
                <Reveal delayMs={i * 50}><dt className="text-base font-semibold text-foreground">{value.title}</dt><dd className="mt-1 text-[0.9375rem] text-muted-foreground">{value.description}</dd></Reveal>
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
