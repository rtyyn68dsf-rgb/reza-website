import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AppLoginScreen } from "./AppLoginScreen";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { Locale } from "@/i18n/config";

/*
 * Aankondiging van de REZA-app (4 september 2026, verzoek van Roberto:
 * dezelfde prominente aankondiging als op REZA Legal, hier onder het kopje
 * Strength Log, met een iPhone die het inlogscherm toont).
 *
 * Twee onderdelen:
 *   - `AppLaunchBand`    smalle balk voor de homepage, zodat de datum ook
 *                        daar in beeld komt.
 *   - `AppLaunchSection` het hoofdstuk met de telefoon, op /strength-log.
 *
 * Alle tekst komt uit het woordenboek; de pagina blijft tweetalig. Er
 * staan geen storelinks in, want die bestaan nog niet, en er wordt geen
 * appfunctie genoemd die nog niet vaststaat.
 */

/** Telefoonbehuizing; hier lokaal gehouden omdat alleen dit hoofdstuk hem gebruikt. */
function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div className="rounded-[44px] border border-gold-hairline bg-surface p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
        <div className="flex min-h-[600px] flex-col justify-between overflow-hidden rounded-[36px] border border-border bg-background px-4">
          <div className="flex items-center justify-between pt-3 text-[10px] font-medium text-subtle-foreground select-none">
            <span>09:41</span>
            <span className="h-4 w-16 rounded-full bg-foreground/10" />
            <span>5G</span>
          </div>
          <div className="flex-1">{children}</div>
          <div className="flex justify-center py-2 select-none">
            <span className="h-1 w-24 rounded-full bg-foreground/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

type Props = { t: Dictionary["appLaunch"]; locale: Locale };

export function AppLaunchBand({ t, locale }: Props) {
  return (
    <section className="section-y-tight">
      <Container width="wide">
        <Link
          href={`/${locale}/strength-log#app`}
          className="interactive-motion group flex flex-col gap-2 rounded-sm border border-gold-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-3">
            <span className="text-eyebrow">{t.badge}</span>
            <span className="text-[0.9375rem] text-surface-foreground">
              {t.title}
            </span>
          </div>
          <span className="text-sm text-muted-foreground group-hover:text-gold">
            {t.ctaSecondary} &rarr;
          </span>
        </Link>
      </Container>
    </section>
  );
}

export function AppLaunchSection({ t, locale }: Props) {
  return (
    <section id="app" className="section-y-tight hairline">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <Reveal>
            <span className="text-eyebrow">{t.eyebrow}</span>
            <h2 className="mt-3 max-w-2xl">{t.title}</h2>
            <p className="text-lead mt-4 max-w-xl">{t.lead}</p>

            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div className="hairline pt-4">
                <dt className="text-eyebrow">{t.dateLabel}</dt>
                <dd className="mt-2 text-surface-foreground">{t.dateValue}</dd>
              </div>
              <div className="hairline pt-4">
                <dt className="text-eyebrow">{t.platformLabel}</dt>
                <dd className="mt-2 text-surface-foreground">
                  {t.platformValue}
                </dd>
              </div>
            </dl>

            <p className="mt-6 max-w-xl text-sm text-subtle-foreground">
              {t.disclaimer}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button href={`/${locale}/contact`}>{t.ctaPrimary} &rarr;</Button>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <PhoneShell>
              <AppLoginScreen t={t} />
            </PhoneShell>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
