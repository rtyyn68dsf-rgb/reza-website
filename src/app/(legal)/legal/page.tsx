import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { LegalButton } from "@/components/legal/Button";

/*
 * REZA Legal — homepage, Fase 0 (design foundation + hero).
 *
 * Alleen content die al expliciet is vastgesteld in Notion wordt hier
 * gebruikt (⚖️ REZA Legal — Website Concept 3, 12 augustus 2026):
 * hero-copy, de drie kerngebieden en het expertise-label-grid staan
 * woordelijk of vrijwel woordelijk vast. De overige sectie van het
 * Concept 3-mockup (werkwijze, vertrouwen/certificering, insights,
 * kennismaking-CTA) volgen in een latere fase — die vereisen feiten
 * (certificeringen, contactkanaal) die er nu nog niet zijn. Niets
 * verzinnen is hier een bewuste keuze, geen omissie (zie Concept 3,
 * sectie 11 "Contentregels").
 */

const kerngebieden = [
  {
    title: "AI & Recht",
    description: "Juridische vraagstukken en verantwoord gebruik van AI.",
  },
  {
    title: "Compliance",
    description: "AI Act, privacy, governance en digitale regelgeving.",
  },
  {
    title: "Legal Intelligence",
    description: "Technologie inzetten om juridische dienstverlening slimmer te maken.",
  },
];

const expertise = ["AI & Recht", "Privacy & Data", "AI Governance", "Contracten", "Legal Strategy"];

export default function LegalHomePage() {
  return (
    <>
      <Section id="hero" className="pt-24 sm:pt-32">
        <Container width="wide">
          <Eyebrow>REZA LEGAL</Eyebrow>
          <h1 className="text-display mt-5 max-w-4xl">LAW × AI × INTELLIGENCE</h1>
          <p className="text-lead mt-6 max-w-2xl">
            Juridische expertise voor een wereld waarin technologie, AI en regelgeving steeds
            dichter bij elkaar komen.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <LegalButton href="#expertise" size="lg">
              Ontdek REZA Legal
            </LegalButton>
            <LegalButton href="#expertise" variant="secondary" size="lg">
              Onze expertise →
            </LegalButton>
          </div>
        </Container>
      </Section>

      <Section id="kerngebieden">
        <Container width="wide">
          <div className="grid gap-10 sm:grid-cols-3">
            {kerngebieden.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 60}>
                <h3>{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="hairline">
        <Container width="wide">
          <Reveal>
            <h2 className="max-w-3xl">The future of legal work is intelligent.</h2>
          </Reveal>
        </Container>
      </Section>

      <Section id="expertise">
        <Container width="wide">
          <Eyebrow>Expertise</Eyebrow>
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
            {expertise.map((label) => (
              <li
                key={label}
                className="hairline pt-4 text-lg text-surface-foreground first:border-t-0 sm:first:border-t"
              >
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
