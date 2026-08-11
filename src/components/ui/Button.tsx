import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

/*
 * REZA-knop. Drie varianten, bewust geen vijfde/zesde variant erbij
 * verzinnen (sectie 9: niet over-abstraheren) — primary/secondary/ghost
 * dekt hero-CTA, secundaire CTA en inline tekstlinks (sectie 10 CTA-
 * strategie: "Plan een kennismaking" / "Ontdek onze werkwijze" / "Bekijk
 * onze onderzoeken").
 *
 * Press-feedback: scale(0.97) op :active, 160ms ease-out — rechtstreeks
 * uit de emil-design-eng skill ("Buttons must feel responsive"). Geen
 * scale(0)-achtige entree-animatie nodig: een knop verschijnt niet apart,
 * hij is onderdeel van de paginarender.
 * `motion-safe:` respecteert prefers-reduced-motion (transform valt weg,
 * kleurfeedback op hover/focus blijft staan).
 */
const base =
  "interactive-motion inline-flex items-center justify-center gap-2 font-medium tracking-[0.02em] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 " +
  "motion-safe:active:scale-[0.97]";

/*
 * Zachte gouden gloed op hover/focus (primary/secondary) — subtiel, één
 * laag, geen stapeling van effecten. Onderdeel van dezelfde
 * interactive-motion-transitie (box-shadow zit in die transition-property-
 * lijst), dus dit volgt automatisch dezelfde duur/easing en
 * reduced-motion-regels als de rest van de knop-feedback.
 */
const variants: Record<Variant, string> = {
  primary:
    "border border-transparent bg-gold text-background shadow-[0_0_0_rgba(212,175,55,0)] " +
    "hover:bg-gold-light hover:shadow-[0_0_28px_-6px_rgba(212,175,55,0.55)] " +
    "focus-visible:shadow-[0_0_28px_-6px_rgba(212,175,55,0.55)]",
  secondary:
    "border border-gold-border bg-transparent text-gold shadow-[0_0_0_rgba(212,175,55,0)] " +
    "hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_20px_-8px_rgba(212,175,55,0.4)]",
  ghost:
    "border-0 bg-transparent px-0 text-gold underline decoration-gold-border underline-offset-4 hover:decoration-gold",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[0.9375rem]",
  lg: "px-8 py-4 text-base",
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
