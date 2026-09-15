import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

/*
 * REZA-knop — Concept 1: The Private Atelier (14-08-2026-pivot, zie
 * DESIGN.md). Drie varianten, bewust geen vijfde/zesde variant erbij
 * verzinnen (sectie 9: niet over-abstraheren) — primary/secondary/ghost
 * dekt de drie knoptypen uit de richtlijn (sectie 3 hero-CTA / sectie 3
 * navigatie-CTA / sectie 5 "pure text button met uitklappende underline").
 *
 * Forbidden styles (richtlijn sectie 5) — bewust NIET meer aanwezig:
 * geen gradient-vulling, geen box-shadow-gloed, geen rounded-full/pil-
 * vorm. Alles is 100% vlak mat goud (--gold) met een 1px-rand, gebouwd op
 * --radius-control (2px, zie globals.css).
 *
 * Press-feedback: scale(0.99) op :active, 160ms ease-out — subtieler dan
 * voorheen (was 0.97), consistent met "extreme restraint" i.p.v. een
 * uitbundige tactiele terugkoppeling. `motion-safe:` respecteert
 * prefers-reduced-motion (transform valt weg, kleurfeedback blijft staan).
 */
/*
 * Design foundation (11 september 2026): knoppen in gewone schrijfwijze,
 * rechthoekig, nooit afbrekend. Primair is massief mat goud met donkere
 * tekst — de enige plek waar goud een vlak vult; secundair is een
 * neutrale hairline zodat goud zijn signaalwaarde houdt.
 */
const base =
  "interactive-motion inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] " +
  "font-medium tracking-[0.015em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none " +
  "disabled:opacity-50";

/*
 * Primary: de hero-/pagina-CTA uit richtlijn sectie 3 — transparante
 * achtergrond, 1px vlakke mat-gouden rand (--gold), tekst in --foreground
 * (been-wit), niet in goud (richtlijn: "uppercase text in --text-primary").
 * Hover verschuift de achtergrond naar een nauwelijks zichtbare gouden
 * was (8% dekking) i.p.v. een kleurflip.
 *
 * Secondary: de subtielere navigatie-/inline-CTA uit richtlijn sectie 3
 * ("1px border --border-subtle, text --accent-gold") — een bijna
 * onzichtbare 12%-gouden hairline-rand (--gold-hairline) die pas bij
 * hover naar de volle --gold-rand gaat.
 *
 * Ghost: de "pure text button met 1px gouden underline die bij hover
 * uitklapt" uit richtlijn sectie 5 — een pseudo-element i.p.v. de
 * standaard `text-decoration`, zodat de lijn van 0 naar volle breedte kan
 * schalen (transition-all duration-300, exact zoals de richtlijn vraagt).
 */
const variants: Record<Variant, string> = {
  primary:
    "border border-gold bg-gold text-background shadow-[0_4px_20px_rgb(194_166_117_/_0.12)] " +
    "hover:-translate-y-0.5 hover:bg-[#ceb486] hover:shadow-[0_8px_26px_rgb(194_166_117_/_0.2)]",
  secondary:
    "border border-border bg-white/[0.02] text-foreground hover:-translate-y-0.5 hover:border-sage/40 hover:bg-white/[0.04] " +
    "focus-visible:border-sage",
  ghost:
    "relative border-0 bg-transparent px-0 text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 " +
    "after:h-px after:origin-left after:scale-x-0 after:bg-sage after:transition-transform after:duration-300 " +
    "after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.875rem]",
  md: "h-12 px-5 text-[0.9375rem]",
  lg: "h-[3.25rem] px-7 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], variant !== "ghost" && sizes[size], className);
}

/** Interne of externe link met knop-styling; render als `<Link>` zodra `href` is gezet. */
export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return <Link href={href} className={classes(variant, size, className)} {...rest} />;
  }

  return <button className={classes(variant, size, className)} {...(props as ButtonAsButton)} />;
}
