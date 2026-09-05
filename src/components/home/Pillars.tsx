import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/*
 * Pijlers — editorial lijstpresentatie i.p.v. zware kaartblokken. De
 * vijf pijlers staan in een doorgaande kolom met een hairline tussen
 * elk item; op brede schermen twee kolommen zodat alle vijf goed leesbaar
 * zijn zonder dat de pagina uit losse zware blokken bestaat.
 */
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

        <div className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-[1fr_1fr]">
          {pillars.items.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 60}>
              <div className="hairline flex gap-5 py-7 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 lg:[&:nth-child(2)]:border-t">
                <span
                  className="mt-0.5 shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold/60"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Button href={`/${locale}/begeleiding`} variant="ghost" size="md" className="mt-8">
          {pillars.linkLabel}
        </Button>
      </Container>
    </section>
  );
}
