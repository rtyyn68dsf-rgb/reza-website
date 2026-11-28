import type { Dictionary } from "@/i18n/dictionaries/nl";
import {
  bedragPerBetaling,
  formatEuro,
  FREQUENTIES,
  prijsPerLesPerPersoon,
  VORMEN,
  voordeelPerBetaling,
  type Formule,
  type Vorm,
} from "@/data/aanbod";

/*
 * Tarieventabel personal training (28-11-2026). Server Component: alle
 * bedragen komen uit src/data/aanbod.ts en staan volledig in de statische
 * HTML (geen schakelaar die JavaScript nodig heeft). Per vorm een vel met de
 * prijs per les, de bedragen 1-op-1 en 1-op-2 en het voordeel ten opzichte
 * van losse lessen. Neutrale vellen: massief goud blijft voor de ene primaire
 * actie (DESIGN.md §1).
 */
type Labels = Dictionary["personalTraining"]["pricing"];

function fill(template: string, bedrag: string) {
  return template.replace("{bedrag}", bedrag);
}

function Bedragen({ vorm, formule, locale, labels }: { vorm: Vorm; formule: Formule; locale: "nl" | "en"; labels: Labels }) {
  const eur = (cent: number) => formatEuro(cent, locale);
  if (vorm.soort === "rittenkaart") {
    return (
      <p className="text-fg">
        <span className="numerals">{eur(bedragPerBetaling(vorm, formule, 1))}</span> {labels.perCard}
      </p>
    );
  }
  return (
    <ul className="grid gap-1 text-fg">
      {FREQUENTIES.map((f) => (
        <li key={f}>
          <span className="text-fg-muted">{labels.timesPerWeek[f]}: </span>
          <span className="numerals">{eur(bedragPerBetaling(vorm, formule, f))}</span> {labels.perFourWeeks}
        </li>
      ))}
    </ul>
  );
}

export function Tarieven({ locale, labels }: { locale: "nl" | "en"; labels: Labels }) {
  const eur = (cent: number) => formatEuro(cent, locale);
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {VORMEN.map((vorm) => {
        const tekst = labels.vormen[vorm.id];
        const voordeel = voordeelPerBetaling(vorm, "1-op-1", 1);
        return (
          <li key={vorm.id} className="flex flex-col rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
            <h3 className="text-h4">{tekst.name}</h3>
            <p className="mt-2 text-small text-fg-muted">{tekst.detail}</p>
            <p className="mt-6 font-display text-h2 text-fg">
              <span className="numerals">{eur(vorm.perLesCent)}</span>{" "}
              <span className="font-sans text-small text-fg-muted">{labels.perLesson}</span>
            </p>
            <dl className="mt-6 grid gap-4 border-t border-rule pt-5 text-small">
              <div>
                <dt className="label">{labels.oneOnOne}</dt>
                <dd className="mt-1">
                  <Bedragen vorm={vorm} formule="1-op-1" locale={locale} labels={labels} />
                </dd>
              </div>
              <div>
                <dt className="label">
                  {labels.duo}, {labels.perPerson} ({eur(prijsPerLesPerPersoon(vorm.perLesCent, "1-op-2"))} {labels.perLesson})
                </dt>
                <dd className="mt-1">
                  <Bedragen vorm={vorm} formule="1-op-2" locale={locale} labels={labels} />
                </dd>
              </div>
            </dl>
            <p className="mt-auto pt-5 text-small font-semibold text-fg">
              {fill(vorm.soort === "abonnement" ? labels.savingPerFourWeeks : labels.saving, eur(voordeel))}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
