import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/system/StatusPage";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * Next.js geeft not-found.tsx geen route-params mee, dus standaardtaal (NL) —
 * een randgeval, geen keuze om NL boven EN te stellen.
 */
export default function NotFound() {
  const dictionary = getDictionary(defaultLocale);
  return (
    <StatusPage
      label="404"
      title={dictionary.notFound.title}
      lead={dictionary.notFound.lead}
      actions={
        <>
          <Button href={`/${defaultLocale}`} variant="secondary">
            {dictionary.notFound.backHome}
          </Button>
          <Button href={`/${defaultLocale}/onderzoeken`} variant="text" arrow>
            {dictionary.nav.onderzoeken}
          </Button>
        </>
      }
    />
  );
}
