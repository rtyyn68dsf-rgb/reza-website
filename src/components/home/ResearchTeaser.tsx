import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { pillarOrder, studies } from "@/data/studies";

/*
 * Proof-strip (visuele-upgrade-ronde 2, 15-08-2026, richting 9/10):
 * drie kerncijfers over de evidence library, zichtbaar vóór de klik naar
 * /onderzoeken. Berekend uit de echte data (studies.length,
 * pillarOrder.length) i.p.v. hardcoded getallen — richtlijn verbiedt
 * verzonnen statistieken, dus dit mag nooit uit sync raken met de
 * werkelijke bibliotheek.
 */
export function ResearchTeaser({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { research } = dictionary.home;

  const stats: Array<{ value: string; label: string }> = [
    { value: String(studies.length), label: research.stats.studies },
    { value: String(pillarOrder.length), label: research.stats.pillars },
    { value: "A–D", label: research.stats.scale },
  ];

  return (
    <section className="section-y">
      <Container width="article" className="text-center">
        <Eyebrow>{research.eyebrow}</Eyebrow>
        <h2 className="mt-3">{research.title}</h2>
        <p className="text-lead mx-auto mt-4 max-w-xl">{research.lead}</p>

        <dl className="mx-auto mt-10 flex max-w-md items-start justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl leading-none text-gold">{stat.value}</dd>
              {/*
               * Bewust géén `text-eyebrow`-utility hier: die forceert
               * altijd gouden tekst (zie globals.css), wat samen met het
               * al gouden cijfer erboven "twee accenten per stat" zou
               * geven — precies de "overmatig goud"-valkuil. Zelfde
               * getrackte/uppercase vorm, maar in de gedempte
               * subtle-foreground-kleur.
               */}
              <p className="mt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-subtle-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </dl>

        <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg" className="mt-10">
          {research.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
