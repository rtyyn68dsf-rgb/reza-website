import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { Button } from "@/components/ui/Button";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { waitlistLabels } from "@/components/waitlist/waitlist-labels";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { AppPreview, AppStatusFolio } from "@/components/app-launch/AppLaunch";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/strength-tracker", title: d.strengthTracker.meta.title, description: d.strengthTracker.meta.description, siteName: d.meta.siteName });
}

/**
 * REZA Strength Tracker (11-11-2026, was Strength Log; /strength-log verwijst
 * permanent door): waarom vastleggen ertoe doet, wie eraan bouwt (met REZA
 * Legal en REZA AI Solutions) en een eerlijke status van de app (verwacht in
 * de zomer van 2027, nog niet beschikbaar) met een geannoteerde vooruitblik.
 */
export default async function StrengthTracker({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.strengthTracker;
  const app = dictionary.appLaunch;
  const waitlist = waitlistLabels(dictionary.waitlist, "app");

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.strengthTracker },
        ])}
      />
      <PageIntro label={t.eyebrow} title={t.title} lead={t.lead} facts={[{ label: dictionary.facts.statusLabel, value: dictionary.home.app.status }]} />

      <Chapter aria-label={t.sections[0].title}>
        <Spread sticky divider={false} margin={<AppStatusFolio t={app} />} marginClassName="order-2 mt-8 lg:order-none lg:mt-0">
          <div className="measure">
            {t.sections.map((section, i) => (
              <section key={section.title} aria-labelledby={`sl-${i}`} className={i > 0 ? "mt-14" : undefined}>
                <h2 id={`sl-${i}`} className="text-h2">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-fg-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Spread>
      </Chapter>

      <Chapter id="app" tone="sheet" aria-labelledby="app-kop">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-20">
          <div>
            <p className="label">{app.eyebrow}</p>
            <h2 id="app-kop" className="mt-3 max-w-[18ch]">
              {app.title}
            </h2>
            <p className="mt-5 measure text-fg-muted">{app.lead}</p>
          </div>
          <AppPreview t={app} />
        </div>
      </Chapter>

      {/* Wachtlijst (11-11-2026): de primaire actie van deze pagina, dus de gouden knop. Anker #wachtlijst voor Instagram. */}
      <Chapter id="wachtlijst" className="scroll-mt-16" aria-labelledby="wachtlijst-kop">
        <Spread>
          <div className="max-w-[40rem]">
            <p className="label">{waitlist.copy.eyebrow}</p>
            <h2 id="wachtlijst-kop" className="mt-3 max-w-[18ch]">
              {waitlist.copy.title}
            </h2>
            <p className="mt-5 text-fg-muted">{waitlist.copy.lead}</p>
            <div className="mt-8 rounded-[var(--radius-sheet)] bg-sheet p-5 sm:p-8">
              <WaitlistForm locale={locale} topic="app" labels={waitlist} emphasis />
            </div>
          </div>
        </Spread>
      </Chapter>

      <Chapter ruled aria-label={t.ctaPrimary}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.closing}</p>
            <div className="mt-8 flex flex-col items-start gap-x-6 gap-y-2 sm:flex-row sm:items-center">
              <Button href={`/${locale}/onderzoeken`} variant="secondary">
                {t.ctaPrimary}
              </Button>
              <Button href={`/${locale}/blog`} variant="text" arrow>
                {t.ctaSecondary}
              </Button>
            </div>
          </div>
        </Spread>
      </Chapter>
    </>
  );
}
