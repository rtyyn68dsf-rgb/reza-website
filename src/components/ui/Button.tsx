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
 *
 * `--radius-control`: klein, consistent afrondingsritme i.p.v. volledig
 * scherpe hoeken — directe klantfeedback (11 aug 2026): de gele en
 * "zwarte" knop op de homepage oogden "heel standaard", mochten
 * eleganter en warmer (zie globals.css voor de token-rationale).
 */
const base =
  "interactive-motion inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] " +
  "font-medium tracking-[0.02em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none " +
  "disabled:opacity-50 motion-safe:active:scale-[0.97]";

/*
 * Primary: was een platte `bg-gold`-vlek, nu dezelfde gouden gradient als
 * het logo/de hero-gloed (--gradient-gold, zie globals.css) plus een
 * dun binnenlicht bovenaan (inset highlight) — dat geeft de knop een
 * warm, licht metallic karakter i.p.v. een vlak geverfd blok, en laat
 * knop en logo optisch uit hetzelfde "materiaal" bestaan (11 aug
 * 2026-feedback: "mooiere overloop met logo"). `hover:brightness` i.p.v.
 * een tweede losse kleur, zodat de gradient zelf intact blijft.
 *
 * Secondary ("zwarte knop"): was volledig transparant met een dun randje
 * — tegen het zwarte canvas oogde dat als een kale outline zonder eigen
 * materiaal. Een vaag warme surface-vulling + backdrop-blur geeft hem
 * gewicht (Apple-materials-principe: een knop is een laag, geen lijntje)
 * zonder de gouden primary te beconcurreren.
 *
 * Beide lagen zitten in dezelfde interactive-motion-transitie
 * (box-shadow/kleur), dus reduced-motion-gedrag blijft consistent met de
 * rest van de knop-feedback.
 */
const variants: Record<Variant, string> = {
  primary:
    "border border-transparent bg-[image:var(--gradient-gold)] bg-[length:170%_170%] bg-[position:20%_20%] text-background " +
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_rgba(212,175,55,0)] " +
    "hover:bg-[position:80%_80%] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_32px_-6px_rgba(226,190,76,0.65)] " +
    "focus-visible:bg-[position:80%_80%] focus-visible:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_32px_-6px_rgba(226,190,76,0.65)]",
  secondary:
    "border border-gold-border/70 bg-surface/70 text-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm " +
    "hover:border-gold hover:bg-gold/10 " +
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_22px_-8px_rgba(212,175,55,0.45)] " +
    "focus-visible:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_22px_-8px_rgba(212,175,55,0.45)]",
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
