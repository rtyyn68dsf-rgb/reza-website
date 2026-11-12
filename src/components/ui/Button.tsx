import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "silver" | "secondary" | "text";
type Size = "md" | "lg";

/*
 * Knop (redesign 14-10-2026, DESIGN.md "Bediening"). Drie varianten:
 *
 * - primary: massief champagnegoud met donkere tekst. Uitsluitend voor de
 *   primaire actie van een pagina (sinds 11-11-2026: de artikelen, of op
 *   Groepslessen de locaties) — goud houdt zo zijn signaalwaarde.
 * - silver: massief platina met donkere tekst (12-11-2026). Uitsluitend voor
 *   de onderzoeksbibliotheek, naast de gouden blogknop: de bibliotheek is de
 *   kern van REZA en hoort niet als tekstlink ondergeschikt te ogen.
 * - secondary: neutrale rand (≥3:1), voor de tweede route op een pagina.
 * - text: onderstreepte tekstlink met pijl, voor verdieping.
 *
 * Geen schaduw, geen lift, geen schaalanimatie; alleen kleurfeedback (160ms) en
 * een pijl die 3px opschuift, en alleen bij een fijne aanwijzer. Minimaal 48px hoog: ruim boven 44×44.
 */
const base =
  "group inline-flex items-center justify-center gap-2 text-center font-semibold " +
  "transition-[background-color,border-color,color] duration-[160ms] ease-[var(--ease-out)] " +
  "disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "rounded-[var(--radius-control)] bg-gold text-background [@media(hover:hover)_and_(pointer:fine)]:hover:bg-gold-hover",
  silver:
    "rounded-[var(--radius-control)] bg-silver text-background [@media(hover:hover)_and_(pointer:fine)]:hover:bg-silver-hover",
  secondary:
    "rounded-[var(--radius-control)] border border-rule-strong text-fg [@media(hover:hover)_and_(pointer:fine)]:hover:border-fg-muted",
  text:
    "min-h-11 justify-start px-0 font-semibold text-fg",
};

/* De pijl schuift 3px op bij hover (12-11-2026): richting, geen lift of schaal. */
const arrowClass =
  "inline-block transition-transform duration-200 ease-[var(--ease-out)] " +
  "[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px]";

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-base",
  lg: "min-h-[3.25rem] px-6 text-[1.0625rem]",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; arrow?: boolean };
type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], variant !== "text" && sizes[size], className);
}

/** Interne of externe link met knopvorm; rendert als `<Link>` zodra `href` is gezet. */
export function Button({ variant = "primary", size = "md", className, arrow, children, ...props }: ButtonProps) {
  const content =
    variant === "text" ? (
      <>
        <span className="underline decoration-rule-strong decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:group-hover:decoration-gold">
          {children}
        </span>
        {arrow ? <span aria-hidden="true" className={arrowClass}>→</span> : null}
      </>
    ) : (
      <>
        {children}
        {arrow ? <span aria-hidden="true" className={arrowClass}>→</span> : null}
      </>
    );
  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a href={href} className={classes(variant, size, className)} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes(variant, size, className)} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button className={classes(variant, size, className)} {...(props as ButtonAsButton)}>
      {content}
    </button>
  );
}

type ButtonProps = ButtonAsButton | ButtonAsLink;
