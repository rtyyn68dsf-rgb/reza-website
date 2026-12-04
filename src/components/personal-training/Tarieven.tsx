import type { Dictionary } from "@/i18n/dictionaries/nl";
import { bedrag, besparingProcent, formatEuro, FREQUENTIES, VORMEN, voordeel, type Formule, type Vorm } from "@/data/aanbod";

/*
 * Tarieven personal training (28-11-2026). Server Component: alle bedragen
 * komen uit src/data/aanbod.ts en staan volledig in de statische HTML (geen
 * schakelaar die JavaScript nodig heeft). Eerst de blokken van 4, 8 en 12
 * weken, daaronder de rittenkaarten. Neutrale vellen: massief goud blijft
 * voor de ene primaire actie (DESIGN.md §1).
 */
type Labels = Dictionary["personalTraining"]["pricing"];

function Bedragen({ vorm, formule, locale, labels }: { vorm: Vorm; formule: Formule; locale: "nl" | "en"; labels: Labels }) {
  const eur = (cent: number) => formatEuro(cent, locale);
  if (vorm.soort === "rittenkaart") {
    return (
      <p className="text-fg">
        <span className="numerals">{eur(bedrag(vorm, formule, 1))}</span>
      </p>
    );
  }
  return (
    <ul className="grid gap-1 text-fg">
      {FREQUENTIES.map((f) => (
        <li key={f}>
          <span className="text-fg-muted">{labels.timesPerWeek[f]}: </span>
          <span className="numerals">{eur(bedrag(vorm, formule, f))}</span>
        </li>
      ))}
    </ul>
  );
}

function Kaart({ vorm, locale, labels }: { vorm: Vorm; locale: "nl" | "en"; labels: Labels }) {
  const eur = (cent: number) => formatEuro(cent, locale);
  const tekst = labels.vormen[vorm.id];
  return (
    <li className="flex flex-col rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
      <h4 className="text-h4">{tekst.name}</h4>
      <p className="mt-2 text-small text-fg-muted">{tekst.detail}</p>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="numerals font-display text-h2 text-fg">{eur(bedrag(vorm, "1-op-1", 1))}</span>
        <span className="rounded-[var(--radius-control)] border border-gold/60 px-2 py-0.5 text-small font-semibold text-fg">
          {labels.discountTag.replace("{procent}", String(besparingProcent(vorm, 1)))}
        </span>
      </p>
      <p className="text-small text-fg-muted">{vorm.soort === "blok" ? labels.headlineBlock : labels.headlineCard}</p>
      <dl className="mt-6 grid gap-4 border-t border-rule pt-5 text-small">
        <div>
          <dt className="label">{labels.oneOnOne}</dt>
          <dd className="mt-1">
            <Bedragen vorm={vorm} formule="1-op-1" locale={locale} labels={labels} />
          </dd>
        </div>
        <div>
          <dt className="label">
            {labels.duo}, {labels.perPerson}
          </dt>
          <dd className="mt-1">
            <Bedragen vorm={vorm} formule="1-op-2" locale={locale} labels={labels} />
          </dd>
        </div>
      </dl>
      <p className="mt-auto pt-5 text-small font-semibold text-fg">
        {(vorm.soort === "blok" ? labels.savingBlock : labels.savingCard).replace("{bedrag}", eur(voordeel(vorm, "1-op-1", 1))).replace("{procent}", String(besparingProcent(vorm, 1)))}
      </p>
    </li>
  );
}

export function Tarieven({ locale, labels }: { locale: "nl" | "en"; labels: Labels }) {
  const blokken = VORMEN.filter((v) => v.soort === "blok");
  const kaarten = VORMEN.filter((v) => v.soort === "rittenkaart");
  return (
    <div className="grid gap-10">
      <section aria-labelledby="blokken-kop">
        <h3 id="blokken-kop" className="text-h4">
          {labels.blocksTitle}
        </h3>
        <ul className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blokken.map((v) => (
            <Kaart key={v.id} vorm={v} locale={locale} labels={labels} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="kaarten-kop">
        <h3 id="kaarten-kop" className="text-h4">
          {labels.cardsTitle}
        </h3>
        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          {kaarten.map((v) => (
            <Kaart key={v.id} vorm={v} locale={locale} labels={labels} />
          ))}
        </ul>
      </section>
    </div>
  );
}
