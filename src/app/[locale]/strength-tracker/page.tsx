import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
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

      <Chapter aria-label={t.ctaPrimary}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.closing}</p>
            <CtaRow
              className="mt-8"
              surface="strength_tracker"
              primary={{ href: `/${locale}/onderzoeken`, label: t.ctaPrimary }}
              secondary={{ href: `/${locale}/blog`, label: t.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}
