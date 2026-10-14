import { cn } from "@/lib/cn";
import { LoopMark } from "@/components/system/LoopMark";

type Step = { title: string; description?: string; href?: string };

/**
 * De werkwijze als echte volgorde: stap 1–4 eenmalig op een maatlat, stap 5–6
 * als lus die blijft doorlopen. Compacte variant voor de homepage; de
 * werkwijzepagina gebruikt dezelfde opbouw met volledige teksten.
 */
export function MethodSteps({
  steps,
  onceLabel,
  loopLabel,
  className,
  headingLevel = "h3",
}: {
  steps: Step[];
  onceLabel: string;
  loopLabel: string;
  className?: string;
  /** "p" wanneer de stappen elders op de pagina al een eigen kop hebben (overzicht met ankerlinks). */
  headingLevel?: "h3" | "p";
}) {
  const once = steps.slice(0, 4);
  const loop = steps.slice(4);
  const Title = headingLevel;
  const title = (step: Step) =>
    step.href ? (
      <a href={step.href} className="inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold">
        {step.title}
      </a>
    ) : (
      step.title
    );
  return (
    <div className={cn("grid gap-8", className)}>
      <div>
        <p className="label">{onceLabel}</p>
        <div className="maatlat mt-3 text-rule-strong" aria-hidden="true" />
        <ol className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {once.map((step, i) => (
            <li key={step.title}>
              <p className="numerals text-small text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
              <Title className="mt-1 font-display text-h4 text-fg">{title(step)}</Title>
              {step.description ? <p className="mt-1 text-small text-fg-muted">{step.description}</p> : null}
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-[var(--radius-sheet)] border border-gold/60 p-5 sm:p-6">
        <p className="flex items-center gap-2 label !text-gold">
          <LoopMark className="h-4 w-4" />
          {loopLabel}
        </p>
        <ol start={5} className="mt-4 grid gap-6 sm:grid-cols-2">
          {loop.map((step, i) => (
            <li key={step.title}>
              <p className="numerals text-small text-fg-subtle">{String(i + 5).padStart(2, "0")}</p>
              <Title className="mt-1 font-display text-h4 text-fg">{title(step)}</Title>
              {step.description ? <p className="mt-1 text-small text-fg-muted">{step.description}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
