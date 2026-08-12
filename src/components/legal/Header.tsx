import Link from "next/link";
import { Container } from "@/components/ui/Container";

/*
 * Fase 0 — alleen het wordmark. Geen navigatielinks naar pagina's die nog
 * niet bestaan (REZA Legal heeft momenteel alleen deze homepage); een
 * volledige hoofdnavigatie hoort bij een latere fase zodra er meer
 * pagina's zijn (Concept 3, sectie 4 "Homepage-structuur", punt 1).
 */
export function LegalHeader() {
  return (
    <header className="hairline">
      <Container width="wide" className="flex h-20 items-center">
        <Link href="/legal" className="text-sm font-semibold tracking-[0.3em] text-foreground">
          REZA <span className="text-gold">LEGAL</span>
        </Link>
      </Container>
    </header>
  );
}
