import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { Button } from "@/components/ui/Button";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { waitlistLabels } from "@/components/waitlist/waitlist-labels";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { AppPreview, AppStatusFolio } from "@/components/app-launch/AppLaunch";
import { renderWithLinks } from "@/components/blog/ArticleText";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/strength-tracker", title: d.strengthTracker.meta.title, description: d.strengthTracker.meta.description, siteName: d.meta.siteName });
}

/**
 * Woordgroepen die naar hun bestemming linken (13-12-2026): de wachtlijst
 * onderaan deze pagina en de onderzoeksbibliotheek. De zinnen zelf staan in
 * het woordenboek.
 */
const textLinks = {
  nl: [
    { phrase: "Zet uzelf op de wachtlijst", path: "/strength-tracker#wachtlijst" },
    { phrase: "dezelfde onderzoeksbibliotheek als op deze website", path: "/onderzoeken" },
  ],
  en: [
    { phrase: "Join the waitlist", path: "/strength-tracker#wachtlijst" },
    { phrase: "the same research library as on this website", path: "/onderzoeken" },
  ],
};

/**
 * REZA Strength Tracker (11-11-2026, was Strength Log; /strength-log verwijst
 * permanent door). Sinds 12-11-2026 (besluit Roberto) als "het
 * gezondheidscentrum in uw broekzak": de vier omgevingen (Training, Voeding,
 * Wandelen, Gezondheid), de coachkoppeling als onderscheidend punt, waarom
 * vastleggen ertoe doet, privacy, wie eraan bouwt en een eerlijke status
 * (verwacht in de zomer van 2027, nog niet beschikbaar) met een vooruitblik.
 */
export default async function StrengthTracker({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.strengthTracker;
  const app = dictionary.appLaunch;
  const waitlist = waitlistLabels(dictionary.waitlist, "app");
  const links = textLinks[locale].map((link) => ({ phrase: link.phrase, href: `/${locale}${link.path}` }));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.strengthTracker, path: "/strength-tracker" },
        ])}
      />
      <PageIntro label={t.eyebrow} title={t.title} lead={t.lead} facts={[{ label: dictionary.facts.statusLabel, value: dictionary.home.app.status }]}>
        <p className="mt-5">
          <a href="#wachtlijst" className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
            {waitlist.copy.submit} <span aria-hidden="true">↓</span>
          </a>
        </p>
      </PageIntro>

      <Chapter aria-labelledby="omgevingen-kop">
        <p className="label">{t.pillarsEyebrow}</p>
        <h2 id="omgevingen-kop" className="mt-3 max-w-[18ch]">
          {t.pillarsTitle}
        </h2>
        <p className="mt-5 measure text-fg-muted">{t.pillarsLead}</p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-sheet)] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {t.pillars.map((pillar, i) => (
            <li key={pillar.title} className="bg-background p-6">
              <p className="numerals text-small text-gold" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-h3">{pillar.title}</h3>
              <p className="mt-3 text-small text-fg-muted">{renderWithLinks(pillar.body, links)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-meta text-fg-subtle">{t.scopeNote}</p>
      </Chapter>

      <Chapter tone="sheet" aria-labelledby="coach-kop">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <p className="label">{t.coach.eyebrow}</p>
            <h2 id="coach-kop" className="mt-3 max-w-[16ch]">
              {t.coach.title}
            </h2>
            <p className="mt-5 measure text-lead text-fg">{t.coach.lead}</p>
            {t.coach.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 measure text-fg-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="self-start rounded-[var(--radius-sheet)] border border-rule-strong bg-background p-6 sm:p-8">
            <p className="label">{t.coach.itemsLabel}</p>
            <ul className="mt-4 divide-y divide-rule">
              {t.coach.items.map((item) => (
                <li key={item} className="flex gap-3 py-3 text-fg">
                  <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Chapter>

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
                    {renderWithLinks(paragraph, links)}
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
            <div className="plaat mt-8 rounded-[var(--radius-sheet)] bg-sheet p-5 sm:p-8">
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
