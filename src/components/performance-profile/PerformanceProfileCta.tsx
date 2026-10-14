import { Button } from "@/components/ui/Button";
import { StatusTag } from "@/components/ui/StatusTag";
import { cn } from "@/lib/cn";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";

/*
 * Rustige, secundaire route naar het Performance Profile (alleen Nederlands).
 * Opent in hetzelfde tabblad; `placement` wordt de `utm_content`. De gratis
 * proefles blijft op elke pagina de enige gouden actie; dit is een neutrale
 * knop. De grens ("geen medische diagnose", antwoorden niet bewaard) staat er
 * altijd bij.
 */
export function PerformanceProfileButton({
  placement,
  className,
  href,
}: {
  placement: string;
  className?: string;
  /** Optionele vaste campagnelink (bv. per blogartikel); standaard de plaatsingslink. */
  href?: string;
}) {
  return (
    <Button
      href={href ?? performanceProfileUrl(placement)}
      variant="secondary"
      data-cta="secondary"
      data-cta-surface={placement}
      className={cn("h-auto whitespace-normal py-3", className)}
    >
      {PERFORMANCE_PROFILE.cta}
    </Button>
  );
}

/** Introductieblok: kop, wat het laat zien, knop en de grens. */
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
    <aside aria-label={PERFORMANCE_PROFILE.name} className={cn("border-t border-rule pt-8", className)}>
      <StatusTag status="fact">{PERFORMANCE_PROFILE.name} · ongeveer 4 minuten</StatusTag>
      <h2 className="mt-4 max-w-[22ch] text-h2">{title}</h2>
      <p className="mt-4 measure text-fg-muted">
        Training, voeding, gewoontes, prestatie en herstel werken op elkaar in. Het Performance
        Profile laat zien welke factor op dit moment het meest remt, met drie prioriteiten en een
        passende eerste stap die in uw week past.
      </p>
      <div className="mt-6">
        <PerformanceProfileButton placement={placement} href={href} />
      </div>
      <p className="mt-4 measure text-small text-fg-subtle">
        Algemene leefstijl- en trainingsinzichten, geen medische diagnose. Uw losse antwoorden worden
        alleen gebruikt om uw profiel te berekenen en niet bewaard of doorgestuurd.
      </p>
    </aside>
  );
}
