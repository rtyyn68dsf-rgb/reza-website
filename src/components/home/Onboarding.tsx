"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { BookingModal } from "@/components/ui/BookingModal";

/**
 * "In drie stappen naar uw doel" — de onboarding-/boekingssectie uit de
 * opdracht. Client component omdat hij de open/dicht-status van
 * BookingModal beheert; de drie stappen zelf zijn puur presentationeel.
 * Copy: zie `home.onboarding` in nl.ts/en.ts voor de herkomst van elke
 * regel (condensatie van de bestaande zes-stappen-werkwijze, niet nieuw
 * verzonnen).
 */
export function Onboarding({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { onboarding } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{onboarding.eyebrow}</Eyebrow>
          <h2 className="mt-3">{onboarding.title}</h2>
          <p className="text-lead mt-4">{onboarding.lead}</p>
        </div>

        <ol className="relative mt-14 grid list-none gap-10 pl-0 sm:grid-cols-3 sm:gap-6">
          {/* Verbindingslijn tussen de drie stappen op desktop — visualiseert
              het traject in plaats van drie losse kaarten naast elkaar. */}
          <div
            className="hairline-fade absolute left-0 right-0 top-6 hidden sm:block"
            aria-hidden="true"
          />

          {onboarding.steps.map((step, i) => (
            <Reveal key={step.title} delayMs={i * 70}>
              <li className="relative flex flex-col items-start">
                <span
                  className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-border bg-surface text-base font-semibold text-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 !text-lg !normal-case !tracking-normal">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delayMs={220} className="mt-12 flex justify-center">
          <Button type="button" variant="primary" size="lg" onClick={() => setModalOpen(true)}>
            {onboarding.ctaLabel}
          </Button>
        </Reveal>
      </Container>

      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} locale={locale} dictionary={dictionary} />
    </section>
  );
}
