import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContactForm } from "@/components/contact/ContactForm";

/**
 * Proefles-formulier op de homepage (6 oktober 2026). Het anker
 * `#proefles` is het doel van alle proefles-knoppen op deze pagina.
 * Zelfde formulier en aflevering als /contact (variant "trial").
 */
export function TrialForm({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cta } = dictionary.home;
  const { reassurance } = dictionary.contact;

  return (
    <section id="proefles" className="section-y scroll-mt-[72px] bg-surface/40">
      <Container width="wide" className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div>
          <Eyebrow>{dictionary.home.trial.eyebrow}</Eyebrow>
          <h2 className="mt-3">{cta.title}</h2>
          <p className="text-lead mt-4 max-w-lg">{cta.lead}</p>

          <ul className="mt-10 grid gap-5">
            {reassurance.points.map((point) => (
              <li key={point.title} className="hairline pt-4">
                <p className="font-medium text-foreground">{point.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted-foreground">{point.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <Card className="relative overflow-hidden">
          <ContactForm locale={locale} dictionary={dictionary} variant="trial" />
        </Card>
      </Container>
    </section>
  );
}
