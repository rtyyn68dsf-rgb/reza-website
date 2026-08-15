import type { HTMLAttributes } from "react";
import type { Rating } from "@/data/studies";
import { cn } from "@/lib/cn";

type EvidenceBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  rating: Rating;
  /** Volledige graad-omschrijving (bv. "Hoog vertrouwen", uit onderzoeken.ratings) — alleen zichtbaar vanaf sm, voor scanbaarheid zonder de compacte bibliografische rij op mobiel te verstoren. */
  label?: string;
};

/*
 * Evidence Level Badge — Science Space-verfijning (visuele-upgrade-
 * opdracht 15-08-2026). Voorheen toonde elke rating (A/B/C/D) exact
 * dezelfde vlakke gouden rand: scanbaar per rij, maar niet scanbaar
 * over de hele bibliotheek — het oog kon de sterkste bewijslast niet in
 * één blik onderscheiden van de zwakste. Deze toon-mapping lost dat op
 * zonder een tweede accentkleur toe te voegen (richtlijn: "geen tweede
 * accentkleur naast goud"): A/B/C variëren in dekking van hetzelfde
 * goud + neutrale randen (--gold, --gold-hairline, --border, aflopend
 * bewijsgewicht), D hergebruikt de al bestaande --error-token (systeem-
 * kleur voor "niet bruikbaar", geen nieuwe hue) — geen `text-eyebrow`
 * hier, want die utility forceert altijd gouden tekst en zou de
 * toon-mapping van B/C/D overschrijven.
 */
const toneByRating: Record<Rating, string> = {
  A: "border-gold text-gold bg-gold/[0.06]",
  B: "border-gold-hairline text-foreground",
  C: "border-border text-muted-foreground",
  D: "border-error/40 text-error",
};

export function EvidenceBadge({ rating, label, className, ...props }: EvidenceBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] border px-2 py-1",
        "text-[0.6875rem] font-semibold uppercase tracking-[0.08em]",
        toneByRating[rating],
        className,
      )}
      {...props}
    >
      <span className="tabular-nums">{rating}</span>
      {label && (
        <span className="hidden font-normal normal-case tracking-normal text-subtle-foreground sm:inline">{label}</span>
      )}
    </span>
  );
}
