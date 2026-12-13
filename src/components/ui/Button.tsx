import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "secondary" | "text";
type Size = "sm" | "md" | "lg";

/*
 * Knop (herzien 26-11-2026, DESIGN.md "Bediening"). Eén gevuld vlak per
 * scherm; de rest is lijn en tekst.
 *
 * - primary: mat goud (#CFAF78) met obsidiaan tekst. Alleen de primaire actie.
 * - outline: warme goudrand (52%, ≥3:1), ivoren tekst; bij hover een goudtint en een
 *   volle rand. De tweede route naast goud (vervangt het platina "silver").
 * - secondary: alias van outline (oude aanroepen blijven werken).
 * - text: onderstreepte tekstlink, optioneel met pijl, voor verdieping.
 *
 * Beweging: kleur 200ms; bij indrukken zakt de knop 1px (fysieke bevestiging,
 * geen lift of schaal). Minimaal 44px hoog; de header gebruikt `sm`.
 */
const base =
  "group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap text-center font-semibold tracking-[0.005em] " +
  "transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] " +
  "active:translate-y-px motion-reduce:active:translate-y-0 " +
  "disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: cn(
    "knop-metaal rounded-[var(--radius-control)] bg-gold text-background",
    "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-gold-hover",
  ),
  outline: cn(
    "knop-lijn rounded-[var(--radius-control)] border border-gold-line bg-transparent text-fg",
    "[@media(hover:hover)_and_(pointer:fine)]:hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:hover:bg-gold-wash",
  ),
  /* Zelfde vorm als outline: één knoptaal op de hele site (26-11-2026). */
  secondary: cn(
    "knop-lijn rounded-[var(--radius-control)] border border-gold-line bg-transparent text-fg",
    "[@media(hover:hover)_and_(pointer:fine)]:hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:hover:bg-gold-wash",
  ),
  text: "min-h-11 justify-start whitespace-normal! px-0 text-left font-semibold text-fg",
};

/* De pijl schuift 3px op bij hover: richting, geen lift of schaal. */
const arrowClass =
  "inline-block transition-transform duration-200 ease-[var(--ease-out)] " +
  "[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px]";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-[0.9375rem]",
  md: "min-h-12 px-5 text-[0.96875rem]",
  lg: "min-h-[3.25rem] px-6 text-base",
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
        <span className="underline decoration-rule-strong decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:decoration-gold">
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
    const external = /^(https?:\/\/|mailto:)/.test(href);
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
