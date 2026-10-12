import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { studies, isNieuwInLaatsteRonde, LIBRARY_LAST_UPDATED } from "@/data/studies";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";

/**
 * Kennisbank-teaser (6 oktober 2026): vervangt op de homepage de losse
 * blokken Onderbouwing, Evidence library en de Performance Profile-kaart
 * door één blok met de routes naar de inhoud. De volledige teksten staan
 * op /onderzoeken, /blog en /werkwijze.
 */
export function Kennis({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { kennis } = dictionary.home;

  /*
   * Wat er in de laatste actualiteitenronde bij kwam. Het getal en de datum
   * komen uit de data, niet uit de copy: zo kan er nooit een aantal op de
   * homepage staan dat niet met de bibliotheek overeenkomt.
   */
  const nieuwCount = studies.filter(isNieuwInLaatsteRonde).length;
  const rondeDatum = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(LIBRARY_LAST_UPDATED));

  const cards = [
    {
      ...kennis.items[0],
      href: `/${locale}/onderzoeken`,
      note:
        nieuwCount > 0
          ? locale === "nl"
            ? `Nieuw: ${nieuwCount} ${nieuwCount === 1 ? "publicatie" : "publicaties"} toegevoegd op ${rondeDatum}.`
            : `New: ${nieuwCount} ${nieuwCount === 1 ? "publication" : "publications"} added on ${rondeDatum}.`
          : undefined,
      external: false,
    },
    { ...kennis.items[1], href: `/${locale}/blog`, note: undefined, external: false },
    // Performance Profile bestaat alleen in het Nederlands.
    ...(locale === "nl"
      ? [
          {
            title: kennis.profileTitle,
            description: kennis.profileDescription,
            linkLabel: PERFORMANCE_PROFILE.cta,
            href: performanceProfileUrl("kennisbank_home"),
            note: "Algemene leefstijl- en trainingsinzichten, geen medische diagnose.",
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section className="section-y">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{kennis.eyebrow}</Eyebrow>
          <h2 className="mt-3">{kennis.title}</h2>
          <p className="text-lead mt-4">{kennis.lead}</p>
        </div>

        <ul className={`mt-12 grid list-none gap-6 pl-0 ${cards.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {cards.map((card, i) => {
            const content = (
              <>
                <h3 className="!text-xl !normal-case !tracking-normal text-foreground">{card.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-muted-foreground">{card.description}</p>
                {card.note ? <p className="mt-3 text-[0.8125rem] text-subtle-foreground">{card.note}</p> : null}
                <span className="mt-6 inline-block text-[0.9375rem] font-medium text-gold">
                  {card.linkLabel} <span aria-hidden="true">→</span>
                </span>
              </>
            );
            const cardClass =
              "interactive-motion flex h-full flex-col rounded-[4px] border border-border bg-white/[0.02] p-6 sm:p-8 " +
              "hover:border-gold/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";
            return (
              <Reveal as="li" key={card.title} delayMs={i * 60}>
                {card.external ? (
                  <a
                    href={card.href}
                    className={cardClass}
                    data-cta="secondary"
                    data-cta-surface="kennisbank_home"
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={card.href} className={cardClass}>
                    {content}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
