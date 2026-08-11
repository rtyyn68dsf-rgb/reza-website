import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** "article" = leesbreedte voor tekst/formulieren, "wide" = volledige sectiebreedte. */
  width?: "article" | "wide";
};

/**
 * Centrale breedte-begrenzer met consistente horizontale marge. Eén plek
 * om de pagina-breedte te bepalen i.p.v. `max-w-*` los in iedere pagina
 * te herhalen (sectie 9: componentlogica overzichtelijk houden).
 */
export function Container({ width = "wide", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-8",
        width === "article" ? "max-w-3xl" : "max-w-6xl",
        className,
      )}
      {...props}
    />
  );
}
