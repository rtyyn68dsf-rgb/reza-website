import { Container } from "@/components/ui/Container";

/** Minimalistische footer (Concept 3, sectie 4 punt 9) — geen navigatiegrid, alleen merk + jaar. */
export function LegalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="hairline mt-auto">
      <Container width="wide" className="py-8 text-[0.8125rem] text-subtle-foreground">
        © {year} REZA Legal.
      </Container>
    </footer>
  );
}
