import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  studies,
  isNieuwInLaatsteRonde,
  LIBRARY_LAST_UPDATED,
} from "@/data/studies";

export function ResearchTeaser({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const { research } = dictionary.home;

  /*
   * Wat er in de laatste actualiteitenronde bij kwam. Het getal en de datum
   * komen uit de data, niet uit de copy: zo kan er nooit een aantal op de
   * homepage staan dat niet met de bibliotheek overeenkomt. Is er een ronde
   * zonder toevoegingen, dan valt de regel vanzelf weg.
   */
  const nieuwCount = studies.filter(isNieuwInLaatsteRonde).length;
  const rondeDatum = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(LIBRARY_LAST_UPDATED));

  return (
    <section className="section-y">
      <Container width="article" className="text-center">
        <Eyebrow>{research.eyebrow}</Eyebrow>
        <h2 className="mt-3">{research.title}</h2>
        <p className="text-lead mx-auto mt-4 max-w-xl">{research.lead}</p>

        {nieuwCount > 0 ? (
          <p className="mt-6 text-[0.9375rem]">
            <span className="font-semibold uppercase tracking-[0.14em] text-gold">
              {locale === "nl" ? "Nieuw" : "New"}
            </span>
            <span className="ml-3 text-foreground">
              {locale === "nl"
                ? `${nieuwCount} ${nieuwCount === 1 ? "publicatie" : "publicaties"} toegevoegd op ${rondeDatum}.`
                : `${nieuwCount} ${nieuwCount === 1 ? "publication" : "publications"} added on ${rondeDatum}.`}
            </span>{" "}
            <Link
              href={`/${locale}/onderzoeken?nieuw=ja`}
              className="text-link"
            >
              {locale === "nl" ? "Bekijk ze" : "See them"}
            </Link>
          </p>
        ) : null}

        <Button
          href={`/${locale}/onderzoeken`}
          variant="secondary"
          size="lg"
          className="mt-8"
        >
          {research.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
