import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Centrale paginabreedte (76rem) met vloeiende zijmarge — één plek, nergens losse `max-w-*`. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("page-wrap", className)} {...props} />;
}
