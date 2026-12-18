import { Button } from "@/components/ui/Button";
import { StatusTag } from "@/components/ui/StatusTag";
import { cn } from "@/lib/cn";
import { PERFORMANCE_PROFILE, performanceProfileUrl } from "@/lib/performance-profile";

/*
 * Rustige, secundaire route naar het Performance Profile (alleen Nederlands).
 * Opent in hetzelfde tabblad; `placement` wordt de `utm_content`. Een
 * neutrale knop: goud blijft voor de primaire actie van de pagina. De grens
 * ("geen medische diagnose", antwoorden niet bewaard) staat er altijd bij.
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
      variant="outline"
      data-cta="secondary"
      data-cta-surface={placement}
      className={cn("h-auto whitespace-normal py-3", className)}
    >
      {PERFORMANCE_PROFILE.cta}
    </Button>
  );
}

/**
 * Introductieblok: kop, wat het laat zien, knop en de grens.
 * Sinds 18-12-2026 ook het slotblok "Wat betekent dit voor u?" onder elk
 * onderzoek en elke blog (alleen Nederlands): de lezer komt vaak via LinkedIn
 * of Instagram voor één onderzoek; dit is de rustige volgende stap.
 */
export function PerformanceProfileCard({
  placement,
  title = "Waar begint uw route naar een sterker lichaam?",
  lead,
  className,
  href,
}: {
  placement: string;
  title?: string;
  /** Optionele eerste zin die het blok aan de pagina koppelt. */
  lead?: string;
  className?: string;
  href?: string;
}) {
  return (
    <aside aria-label={PERFORMANCE_PROFILE.name} className={cn("border-t border-rule pt-8", className)}>
      <StatusTag status="fact">{PERFORMANCE_PROFILE.name} · ongeveer 6 minuten</StatusTag>
      <h2 className="mt-4 max-w-[22ch] text-h2">{title}</h2>
      {lead ? <p className="mt-4 measure text-lead text-fg">{lead}</p> : null}
      <p className="mt-4 measure text-fg-muted">
        Negentien vragen over uw doel, uw training, herstel, voeding en ritme. U ziet uw
        vermoedelijke vertrekpunt volgens de methode van Yin Yang Health, drie prioriteiten en de
        weg naar het gratis proeftraject.
      </p>
      <div className="mt-6">
        <PerformanceProfileButton placement={placement} href={href} />
      </div>
      <p className="mt-4 measure text-small text-fg-subtle">
        Algemene leefstijl- en trainingsinzichten, geen medische diagnose. Antwoorden over uw
        gezondheid verlaten uw apparaat niet; de overige antwoorden worden alleen gebruikt om uw
        profiel te berekenen en niet bewaard.
      </p>
    </aside>
  );
}
