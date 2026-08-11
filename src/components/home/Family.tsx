import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Family({ dictionary }: { dictionary: Dictionary }) {
  const { family } = dictionary.home;

  return (
    <section className="gold-glow section-y">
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
          <Eyebrow>{family.eyebrow}</Eyebrow>
          <h2 className="mt-3">{family.title}</h2>
          <p className="text-lead mt-4 max-w-xl">{family.lead}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
            {family.values.map((value, i) => (
              <Reveal key={value.title} delayMs={i * 50}>
                <dt className="!text-base font-medium text-gold">{value.title}</dt>
                <dd className="mt-1 text-[0.9375rem] text-muted-foreground">{value.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
