import { cn } from "@/lib/cn";

/**
 * Het diepteveld (13-12-2026, maatlat van 5 december vertaald naar Health): een vaste laag
 * achter de pagina met een lichtval en het filamentenpatroon uit het beeldmerk. De inhoud
 * schuift eroverheen; er beweegt niets. Alle vormgeving staat in `src/app/diepte.css`.
 */
export function Diepteveld() {
  return (
    <div className="diepteveld" aria-hidden="true">
      <div className="diepteveld-gloed" />
      <Filamenten />
    </div>
  );
}

/** Het filamentenveld los, voor een vlak dat het diepteveld afdekt (hero, footer, sheet). */
export function Filamenten({ className }: { className?: string }) {
  return (
    <div className={cn("diepteveld-raster", className)} aria-hidden="true">
      <div className="sarcomeer" />
    </div>
  );
}
