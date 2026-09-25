import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";

/*
 * Rustige, secundaire route naar het Performance Profile. Opent in
 * hetzelfde tabblad; `placement` wordt de `utm_content`. De persoonlijke
 * kennismaking blijft op elke pagina de primaire (gouden) actie.
 */
export function PerformanceProfileButton({
  placement,
  size = "lg",
  className,
  href,
}: {
  placement: string;
  size?: "md" | "lg";
  className?: string;
  /** Optionele vaste campagnelink (bv. per blogartikel); standaard de plaatsingslink. */
  href?: string;
}) {
  return (
    <Button
      href={href ?? performanceProfileUrl(placement)}
      variant="secondary"
      size={size}
      data-cta="secondary"
      data-cta-surface={placement}
      className={cn("h-auto min-h-11 whitespace-normal py-3 text-center", className)}
    >
      {PERFORMANCE_PROFILE.cta}
    </Button>
  );
}

/** Introductiekaart: kop, vijf pijlers, knop en een korte grens. */
export function PerformanceProfileCard({
  placement,
  title = "Wat begrenst uw vooruitgang nu?",
  className,
  href,
}: {
  placement: string;
  title?: string;
  className?: string;
  href?: string;
}) {
  return (
    <aside
      aria-label={PERFORMANCE_PROFILE.name}
      className={cn("border border-border bg-white/[0.02] p-6 sm:p-10", className)}
    >
      <p className="mono-label text-gold">{PERFORMANCE_PROFILE.name} · 4 minuten</p>
      <h2 className="mt-4 !text-3xl sm:!text-4xl">{title}</h2>
      <p className="text-lead mt-4 max-w-2xl">
        Training, voeding, gewoontes, prestatie en herstel werken op elkaar in. Het Performance
        Profile laat zien welke factor op dit moment het meest remt, met drie prioriteiten en een
        passende eerste stap die in uw week past.
      </p>
      <div className="mt-8">
        <PerformanceProfileButton placement={placement} href={href} />
      </div>
      <p className="mt-4 text-sm text-subtle-foreground">
        Algemene leefstijl- en trainingsinzichten, geen medische diagnose. Uw losse antwoorden worden
        alleen gebruikt om uw profiel te berekenen en niet bewaard of doorgestuurd.
      </p>
    </aside>
  );
}
