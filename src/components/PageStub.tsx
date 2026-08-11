import Link from "next/link";

/**
 * Tijdelijke pagina-placeholder voor Fase 0 (project setup). Bevat bewust
 * geen merktekst, aanbod of claims — die komen pas in Fase 4-6 (homepage,
 * overige pagina's, content & copy) uit de REZA Website-briefing. Dit
 * bewijst alleen dat routing, i18n-structuur en het themabestand werken.
 */
export function PageStub({ titel, label }: { titel: string; label: string }) {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-1 flex-col items-start justify-center px-6 py-24">
      <p className="text-[0.8rem] uppercase tracking-[0.24em] text-gold">{label}</p>
      <h1 className="mt-3 text-3xl">{titel}</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Deze pagina is nog in ontwikkeling (Fase 0 — technisch fundament). Inhoud volgt in een
        latere bouwfase, conform het REZA Website Plan van Aanpak.
      </p>
      <div className="mt-8 hairline w-full pt-4">
        <Link href="/" className="text-gold underline underline-offset-4">
          Terug naar home
        </Link>
      </div>
    </main>
  );
}
