import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Chapter } from "@/components/ui/Chapter";
import { StatusTag } from "@/components/ui/StatusTag";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { waitlistLabels } from "@/components/waitlist/waitlist-labels";
import type { WaitlistTopic } from "@/lib/waitlist";

/**
 * Wat eraan komt (11-11-2026): de REZA Strength Tracker (zomer 2027), sinds
 * 12-11-2026 met de vier omgevingen en de coachkoppeling erbij (geen kale
 * "app die herhalingen telt"), en, in het verschiet, Indoor High Performance Training (alleen het jaar 2028,
 * bewust zonder naam, datum of details). Beide met een eerlijke status en een
 * eigen wachtlijst (ankers #wachtlijst-app en #wachtlijst-2028, bruikbaar als
 * link vanaf Instagram).
 */
function Waitlist({ locale, dictionary, topic }: { locale: Locale; dictionary: Dictionary; topic: WaitlistTopic }) {
  const labels = waitlistLabels(dictionary.waitlist, topic);
  const headingId = `wachtlijst-${topic}-kop`;
  return (
    <div id={`wachtlijst-${topic}`} className="mt-8 scroll-mt-24 plaat rounded-[var(--radius-sheet)] bg-sheet p-5 sm:p-6" role="group" aria-labelledby={headingId}>
      <p className="label">{labels.copy.eyebrow}</p>
      <h3 id={headingId} className="mt-2 font-display text-h4 text-fg">
        {labels.copy.title}
      </h3>
      <p className="mt-2 text-small text-fg-muted">{labels.copy.lead}</p>
      <WaitlistForm locale={locale} topic={topic} labels={labels} className="mt-5" />
    </div>
  );
}
export function Ahead({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { app, next } = dictionary.home;
  return (
    <Chapter ruled aria-label={`${app.title} · ${next.title}`}>
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-2">
        <section aria-labelledby="strength-tracker">
          <p className="label">{app.eyebrow}</p>
          <h2 id="strength-tracker" className="mt-3 max-w-[16ch]">
            {app.title}
          </h2>
          <StatusTag status="pending" className="mt-4">
            {app.status}
          </StatusTag>
          <p className="mt-5 font-display text-h4 text-fg">{app.tagline}</p>
          <p className="mt-3 measure text-fg-muted">{app.lead}</p>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-sheet)] border border-rule bg-rule sm:grid-cols-2">
            {app.pillars.map((pillar) => (
              <div key={pillar.title} className="vak bg-background p-4">
                <dt className="text-small font-semibold text-fg">{pillar.title}</dt>
                <dd className="mt-1 text-small text-fg-muted">{pillar.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-small font-semibold text-fg">{app.coachLine}</p>
          <Link
            href={`/${locale}/strength-tracker`}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-fg underline decoration-rule-strong underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold"
          >
            {app.linkLabel} <span aria-hidden="true">→</span>
          </Link>
          <Waitlist locale={locale} dictionary={dictionary} topic="app" />
        </section>
        <section aria-labelledby="in-het-verschiet" className="border-t border-rule pt-10 lg:border-l lg:border-t-0 lg:pl-20 lg:pt-0">
          {/* De linkerkolom is veel langer; vanaf 1024px schuift dit blok mee, zodat er geen lege kolom ontstaat (14-12-2026). */}
          <div className="lg:sticky lg:top-28">
            <p className="label">{next.eyebrow}</p>
            <h2 id="in-het-verschiet" className="mt-3 max-w-[16ch]">
              {next.title}
            </h2>
            <StatusTag status="pending" className="mt-4">
              {next.status}
            </StatusTag>
            <p className="mt-4 measure text-fg-muted">{next.lead}</p>
            <Waitlist locale={locale} dictionary={dictionary} topic="2028" />
          </div>
        </section>
      </div>
    </Chapter>
  );
}
