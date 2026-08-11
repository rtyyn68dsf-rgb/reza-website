import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

/**
 * Tijdelijke pagina-placeholder voor Fase 0–3 (technisch fundament +
 * design system). Bevat bewust geen merktekst, aanbod of claims — die
 * komen pas in Fase 4-6 (homepage, overige pagina's, content & copy) uit
 * de REZA Website-briefing. Dit bewijst dat routing, het themabestand én
 * de Fase 3-designsysteemcomponenten (Container, Section, Eyebrow,
 * Button) werken en consistent zijn over alle routes.
 */
export function PageStub({ titel, label }: { titel: string; label: string }) {
  return (
    <Container width="article" className="flex min-h-[70vh] flex-1 flex-col justify-center">
      <Section rhythm="tight" className="!pb-0">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-3">{titel}</h1>
        <p className="text-lead mt-4 max-w-xl">
          Deze pagina is nog in ontwikkeling (Fase 0–3 — technisch fundament en design system).
          Inhoud volgt in een latere bouwfase, conform het REZA Website Plan van Aanpak.
        </p>
        <div className="hairline-fade mt-8" />
        <div className="mt-6">
          <Button href="/" variant="ghost">
            Terug naar home
          </Button>
        </div>
      </Section>
    </Container>
  );
}
