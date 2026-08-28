import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Pillars({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { pillars } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{pillars.eyebrow}</Eyebrow>
          <h2 className="mt-3">{pillars.title}</h2>
          <p className="text-lead mt-4">{pillars.lead}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-5">
          {pillars.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60}>
              <Card className="h-full">
                <p className="text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 !text-lg !normal-case !tracking-normal">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Button href={`/${locale}/begeleiding`} variant="secondary" size="md" className="mt-8">
          {pillars.linkLabel}
        </Button>
      </Container>
    </section>
  );
}
