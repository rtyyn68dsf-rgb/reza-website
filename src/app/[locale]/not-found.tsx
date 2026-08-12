import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Next.js kan not-found.tsx niet van route-params voorzien, dus deze
 * gebruikt de standaardtaal (NL) — een randgeval, geen actieve keuze om
 * NL boven EN te stellen.
 */
export default function NotFound() {
  const dictionary = getDictionary(defaultLocale);

  return (
    <Container width="article" className="flex min-h-[70vh] flex-1 flex-col items-center justify-center text-center">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-3">{dictionary.notFound.title}</h1>
      <p className="text-lead mt-4 max-w-md">{dictionary.notFound.lead}</p>
      <Button href={`/${defaultLocale}`} variant="ghost" className="mt-6">
        {dictionary.notFound.backHome}
      </Button>
    </Container>
  );
}
