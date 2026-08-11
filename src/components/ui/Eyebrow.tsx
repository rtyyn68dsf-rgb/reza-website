import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Klein gouden label boven een kop, bv. "PERSONAL TRAINING" boven een pijler-titel. */
export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-eyebrow", className)} {...props} />;
}
