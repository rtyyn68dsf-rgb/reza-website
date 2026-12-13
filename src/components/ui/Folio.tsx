import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { StatusTag, type Status } from "@/components/ui/StatusTag";

/*
 * Het Performance Folio — signatuur van het ontwerpsysteem (DESIGN.md
 * "Signatuur"). Een vel met een maatlat als bovenrand, een kop met
 * statusregel en daaronder rijen "label — waarde". Uitsluitend voor feiten die
 * vaststaan (aanbod, appstatus, bibliotheekstand) of voor een expliciet als
 * zodanig gemarkeerd voorbeeld. Nooit voor sfeer, nooit voor verzonnen cijfers.
 */
export function Folio({
  title,
  status,
  statusLabel,
  children,
  footer,
  footerClassName,
  className,
  as: Tag = "section",
  labelledBy,
}: {
  title: string;
  status: Status;
  statusLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Extra klassen voor de voetregel (bv. alleen vanaf een breakpoint tonen). */
  footerClassName?: string;
  className?: string;
  as?: "section" | "aside" | "div";
  labelledBy?: string;
}) {
  const headingId = labelledBy ?? `folio-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <Tag
      aria-labelledby={Tag === "div" ? undefined : headingId}
      className={cn("plaat-folio rounded-[var(--radius-sheet)] bg-raised text-small", className)}
    >
      <div className="maatlat text-fg-subtle" aria-hidden="true" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 pt-4 pb-3 sm:px-6">
        <p id={headingId} className="font-display text-[1.1875rem] leading-snug text-fg">
          {title}
        </p>
        <StatusTag status={status}>{statusLabel}</StatusTag>
      </div>
      <div className="px-5 pb-5 sm:px-6 sm:pb-6">{children}</div>
      {footer ? <div className={cn("rule-t px-5 py-4 text-fg-subtle sm:px-6", footerClassName)}>{footer}</div> : null}
    </Tag>
  );
}

/**
 * Feitenrijen binnen een folio. Met `href` linkt het rijlabel naar de pagina waar het over gaat;
 * die link is 44px hoog (de rij zelf wordt er niet hoger van: de marge vangt het verschil op).
 */
export function FolioRows({ rows, className }: { rows: Array<{ label: string; value: ReactNode; className?: string; href?: string }>; className?: string }) {
  return (
    <dl className={cn("divide-y divide-rule border-t border-rule", className)}>
      {rows.map((row) => (
        <div key={row.label} className={cn("grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-x-4 py-3", row.className)}>
          <dt className="label">
            {row.href ? (
              <Link href={row.href} className="-my-3 inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold">
                {row.label}
              </Link>
            ) : (
              row.label
            )}
          </dt>
          <dd className="text-fg">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
