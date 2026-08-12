import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

/*
 * REZA Legal-knop. Bewust terughoudender dan de REZA Health-knop: geen
 * gouden gloed-/glow-effecten (Concept 3, sectie 5: "geen gouden
 * gradients", "geen decoratieve elementen die de juridische inhoud
 * verdringen") — alleen een dunne platinum/gouden rand en kleurwissel.
 */
const base =
  "interactive-motion inline-flex items-center justify-center gap-2 font-medium tracking-[0.01em] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 " +
  "motion-safe:active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "border border-gold bg-gold text-background hover:bg-gold-light hover:border-gold-light",
  secondary:
    "border border-border bg-transparent text-foreground hover:border-gold hover:text-gold",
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

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonProps = ButtonAsButton | ButtonAsLink;

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Interne of externe link met knop-styling; render als `<Link>` zodra `href` is gezet. */
export function LegalButton({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return <Link href={href} className={classes(variant, size, className)} {...rest} />;
  }

  return <button className={classes(variant, size, className)} {...(props as ButtonAsButton)} />;
}
