import Link from "next/link";
import { RezaMark } from "@/components/ui/RezaMark";
import { cn } from "@/lib/cn";

/**
 * Horizontale lockup (Brand Guidelines 2.0): het Sarcomere-beeldmerk in mat
 * goud, het woordmerk REZA in zware kapitalen met ruime spatiëring en de
 * descriptor HEALTH & PERFORMANCE klein en licht eronder. Vector, dus scherp
 * op elk scherm. De lockup blijft ruim boven de minimale 140px breedte.
 */
export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} aria-label={label} className="-m-1 inline-flex min-h-11 shrink-0 items-center gap-2.5 p-1 sm:gap-3">
      <RezaMark className="merk-gloed h-8 w-auto text-gold sm:h-9" />
      <Wordmark />
    </Link>
  );
}

export function Wordmark({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
  return (
    <span className={cn("grid leading-none", className)} aria-hidden="true">
      <span
        className={cn(
          "whitespace-nowrap font-extrabold uppercase text-fg",
          size === "sm" ? "text-[1.0625rem] tracking-[0.22em] sm:text-[1.1875rem] sm:tracking-[0.26em]" : "text-[1.75rem] tracking-[0.28em]",
        )}
      >
        REZA
      </span>
      <span
        className={cn(
          "whitespace-nowrap font-medium uppercase text-fg-subtle",
          size === "sm" ? "mt-[5px] text-[0.5rem] tracking-[0.19em] sm:text-[0.5625rem] sm:tracking-[0.235em]" : "mt-2 text-[0.75rem] tracking-[0.26em]",
        )}
      >
        Health &amp; Performance
      </span>
    </span>
  );
}

/** Lockup voor de footer: groter, zonder link. */
export function LogoLockup({ label, className }: { label: string; className?: string }) {
  return (
    <span role="img" aria-label={label} className={cn("inline-flex items-center gap-4", className)}>
      <RezaMark className="merk-gloed-groot h-14 w-auto text-gold" />
      <Wordmark size="lg" />
    </span>
  );
}
