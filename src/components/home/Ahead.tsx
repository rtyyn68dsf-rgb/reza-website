import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Chapter } from "@/components/ui/Chapter";
import { StatusTag } from "@/components/ui/StatusTag";

/**
 * Wat eraan komt (11-11-2026): de REZA Strength Tracker (zomer 2027) en, in
 * het verschiet, indoor high performance training (alleen het jaar 2028,
 * bewust zonder naam, datum of details). Beide met een eerlijke status.
 */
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
          <p className="mt-4 measure text-fg-muted">{app.lead}</p>
          <Link
            href={`/${locale}/strength-tracker`}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-fg underline decoration-rule-strong underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold"
          >
            {app.linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </section>
        <section aria-labelledby="in-het-verschiet" className="border-t border-rule pt-10 lg:border-l lg:border-t-0 lg:pl-20 lg:pt-0">
          <p className="label">{next.eyebrow}</p>
          <h2 id="in-het-verschiet" className="mt-3 max-w-[16ch]">
            {next.title}
          </h2>
          <StatusTag status="pending" className="mt-4">
            {next.status}
          </StatusTag>
          <p className="mt-4 measure text-fg-muted">{next.lead}</p>
        </section>
      </div>
    </Chapter>
  );
}
