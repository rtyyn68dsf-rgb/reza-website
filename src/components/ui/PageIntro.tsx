import type { ReactNode } from "react";
import { Filamenten } from "@/components/diepte/Diepteveld";
import { cn } from "@/lib/cn";

/**
 * Paginakop voor binnenpagina's. Kantlijn: het paginalabel en de feiten die
 * voor deze pagina vaststaan (vorm, eerste stap, stand van de bibliotheek…);
 * op mobiel staan die feiten compact onder de lead. Hoofdkolom: H1 en lead.
 * Sluit af met een haarlijn. (Revisieronde 2: de kantlijn was eerst alleen een
 * label en las als lege kolom; de maatlat stond hier ook, maar verdunde zo de
 * signatuur.)
 */
export function PageIntro({
  label,
  title,
  lead,
  children,
  facts,
  className,
}: {
  label: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
  facts?: Array<{ label: string; value: ReactNode }>;
  className?: string;
}) {
  const factList = (variant: "margin" | "inline") =>
    facts && facts.length > 0 ? (
      <dl className={variant === "margin" ? "mt-6 hidden gap-4 lg:grid" : "mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-rule pt-4 lg:hidden"}>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="label">{fact.label}</dt>
            <dd className="mt-0.5 text-small text-fg">{fact.value}</dd>
          </div>
        ))}
      </dl>
    ) : null;

  return (
    <header className={cn("hero-diepte pt-10 sm:pt-16 lg:pt-20", className)}>
      <Filamenten />
      <div className="page-wrap">
        <div className="spread">
          <div className="min-w-0 lg:pt-3">
            <p className="label">{label}</p>
            {factList("margin")}
          </div>
          <div className="min-w-0">
            <h1 className="max-w-[20ch]">{title}</h1>
            {lead ? <div className="mt-5 measure text-lead text-fg-muted">{lead}</div> : null}
            {factList("inline")}
            {children}
          </div>
        </div>
        <div className="mt-10 border-t border-rule sm:mt-14" />
      </div>
    </header>
  );
}
