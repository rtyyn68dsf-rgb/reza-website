import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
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

        <ol className="mt-12 divide-y divide-border/70">
          {pillars.items.map((item, i) => (
            <li key={item.title} className="flex gap-5 py-8 first:pt-0 last:pb-0">
              <Reveal delayMs={i * 60} className="flex gap-5">
                <span className="mt-0.5 shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold/60" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="!text-lg !normal-case !tracking-normal">{item.title}</h3><p className="mt-2 text-muted-foreground">{item.description}</p></div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Button href={`/${locale}/begeleiding`} variant="secondary" size="md" className="mt-8">
          {pillars.linkLabel}
        </Button>
      </Container>
    </section>
  );
}
