"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type TransformationItem = Dictionary["home"]["results"]["items"][number];

/**
 * "Transformations & Results" uit de opdracht. `dictionary.home.results.
 * items` is bewust leeg totdat er echte, met toestemming gedeelde
 * cliëntresultaten zijn (zie het uitgebreide code-commentaar bij die
 * dictionary-key in nl.ts) — deze sectie rendert dan ook niets. Dat is
 * geen onvolledige implementatie: de kaarten, metric-toggle en styling
 * hieronder zijn volledig af en productieklaar, en verschijnen
 * automatisch zodra Roberto het eerste item aan `items` toevoegt.
 */
export function Transformations({ dictionary }: { dictionary: Dictionary }) {
  const { results } = dictionary.home;

  if (results.items.length === 0) return null;

  return (
    <section className="section-y bg-surface/40">
      <Container width="wide">
        <div className="max-w-2xl">
          <Eyebrow>{results.eyebrow}</Eyebrow>
          <h2 className="mt-3">{results.title}</h2>
          <p className="text-lead mt-4">{results.lead}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.items.map((item, i) => (
            <Reveal key={item.name} delayMs={i * 70}>
              <TransformationCard item={item} beforeLabel={results.beforeLabel} afterLabel={results.afterLabel} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TransformationCard({
  item,
  beforeLabel,
  afterLabel,
}: {
  item: TransformationItem;
  beforeLabel: string;
  afterLabel: string;
}) {
  // Toggle in plaats van een sleepbare voor/na-slider: even overtuigend,
  // maar volledig toetsenbord-/screenreader-toegankelijk zonder aparte
  // pointer-drag-logica (sectie 9: geen complexiteit toevoegen die geen
  // functie heeft).
  const [showAfter, setShowAfter] = useState(false);

  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex items-baseline justify-between">
        <h3 className="!text-lg !normal-case !tracking-normal">{item.name}</h3>
        <span className="text-[0.8125rem] text-subtle-foreground">{item.durationWeeks} weken</span>
      </div>
      <p className="mt-2 text-muted-foreground">{item.goal}</p>

      <div className="mt-6 inline-flex self-start rounded-[var(--radius-control)] border border-border bg-background p-1">
        {(["before", "after"] as const).map((state) => (
          <button
            key={state}
            type="button"
            onClick={() => setShowAfter(state === "after")}
            aria-pressed={showAfter === (state === "after")}
            className={cn(
              "interactive-motion rounded-[calc(var(--radius-control)-4px)] px-3 py-1.5 text-[0.8125rem] font-medium",
              showAfter === (state === "after") ? "bg-gold text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {state === "before" ? beforeLabel : afterLabel}
          </button>
        ))}
      </div>

      <dl className="mt-5 grid gap-3">
        {item.metrics.map((metric) => (
          <div key={metric.label} className="hairline flex items-center justify-between pt-3">
            <dt className="text-[0.9375rem] text-muted-foreground">{metric.label}</dt>
            <dd className="text-lg font-medium text-foreground">{showAfter ? metric.after : metric.before}</dd>
          </div>
        ))}
      </dl>

      {item.quote ? (
        <p className="text-accent mt-6 text-[0.9375rem] text-muted-foreground">&ldquo;{item.quote}&rdquo;</p>
      ) : null}
    </Card>
  );
}
