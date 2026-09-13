import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { CtaPair } from "@/components/ui/CtaPair";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroLogo } from "@/components/ui/AnimatedLogo";
import { getCtaContract } from "@/lib/cta-contract";

/*
 * Hero — Concept 1: The Private Atelier (14-08-2026-pivot, richtlijn
 * sectie 3). Volle-hoogte editorial frame (min-h-[90vh]) i.p.v. de
 * eerdere ~py-32-hero, asymmetrische kolomverdeling en een getrackt
 * merklabel boven de titel. Dat label toont `hero.eyebrow` (de merknaam
 * uit de dictionary) — rustige merkcopy, geen technische systeemtaal.
 *
 * De richtlijn vraagt "analoge, korrelige fotografie" in het
 * beeldkader; dit project heeft geen fotografie-asset, alleen het
 * geanimeerde merkmerk (HeroLogo). I.p.v. nep-fotografie te verzinnen
 * krijgt dat merkmerk hier het voorgeschreven beeldkader (4px-rand,
 * hairline-omlijsting) — een echte fotoshoot is vervolgwerk.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;

  return (
    <section className="relative flex items-center overflow-hidden">
      <Container
        width="wide"
        className="grid w-full gap-12 py-14 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:py-20"
      >
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6">
            {hero.title}
            <br />
            <span className="text-accent text-gold">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          {/*
            * Statuscapsules (REZA Digital Upgrade, 5 september 2026): de
            * vijf pijlers die verderop op de pagina staan (dictionary.home.
            * pillars) — feitelijke inhoud, geen verzonnen telemetrie/
            * gezondheidscijfer. Vlakke capsules (.status-chip-flat),
            * bewust geen pil-vorm of glow (richtlijn sectie 5).
            */}
          <ul
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
            aria-label={dictionary.home.pillars.eyebrow}
          >
            {dictionary.home.pillars.items.map((item, index) => (
              <li key={item.title} className="flex items-center gap-x-5">
                {index > 0 ? <span aria-hidden="true" className="h-3 w-px bg-border" /> : null}
                {item.title}
              </li>
            ))}
          </ul>
          {/*
            * CTA-contract v1 (13-09-2026, gedeeld met Legal): de labels en
            * bestemmingen komen nu uit één bron (`getCtaContract`) i.p.v.
            * losse dictionary-strings, zodat een wijziging aan de belofte
            * niet op de twee sites los bijgehouden hoeft te worden.
            */}
          <CtaPair contract={getCtaContract(locale)} showFollowUp={false} className="mt-8" />
        </div>

        {/* Logo zonder kader (11-09-2026): het merkteken staat direct op de achtergrond. */}
        <div className="mx-auto w-full max-w-[18rem] lg:max-w-none">
          <HeroLogo />
        </div>
      </Container>
    </section>
  );
}
