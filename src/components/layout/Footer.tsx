import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { company, companyAddressLine } from "@/data/company";
import { ConsentSettingsLink } from "@/components/analytics/ConsentSettingsLink";
import { Button } from "@/components/ui/Button";

/**
 * Footer (redesign 14-10-2026): het volledige REZA-logo, één rustige
 * proefles-actie, drie linkgroepen en de vaste bedrijfsidentiteit uit
 * `src/data/company.ts`. Alle links ≥44px hoog op aanraakschermen.
 */
export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();
  const { nav, footer } = dictionary;

  const groups: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
    {
      title: footer.groups.practice,
      links: [
        { href: `/${locale}/begeleiding`, label: nav.begeleiding },
        { href: `/${locale}/werkwijze`, label: nav.werkwijze },
        { href: `/${locale}/over-reza`, label: nav.overReza },
        { href: `/${locale}/contact`, label: nav.contact },
      ],
    },
    {
      title: footer.groups.knowledge,
      links: [
        { href: `/${locale}/onderzoeken`, label: nav.onderzoeken },
        { href: `/${locale}/blog`, label: nav.blog },
        { href: `/${locale}/maaltijdbriefing`, label: nav.maaltijdbriefing },
        { href: `/${locale}/strength-log`, label: nav.strengthLog },
      ],
    },
    {
      title: footer.groups.legal,
      links: [
        { href: `/${locale}/privacy`, label: nav.privacy },
        { href: `/${locale}/cookies`, label: nav.cookies },
        { href: `/${locale}/disclaimer`, label: nav.disclaimer },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t border-rule bg-sheet">
      <div className="page-wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-20">
        <div className="max-w-sm">
          <Image src="/brand/reza-logo-nav.png" alt={dictionary.meta.siteName} width={112} height={112} className="h-20 w-20 sm:h-28 sm:w-28" />
          <p className="mt-5 text-small text-fg-muted">{footer.tagline}</p>
          <dl className="mt-6 text-small">
            <dt className="label">{footer.locationLabel}</dt>
            <dd className="mt-1 text-fg">{companyAddressLine}</dd>
            <dt className="label mt-3">{dictionary.contact.emailLabel}</dt>
            <dd className="mt-1">
              <a href={`mailto:${dictionary.contact.email}`} className="link [overflow-wrap:anywhere]">
                {dictionary.contact.email}
              </a>
            </dd>
          </dl>
          <Button href={`/${locale}/contact`} variant="secondary" className="mt-6" data-cta="primary" data-cta-surface="footer">
            {nav.cta}
          </Button>
        </div>
        <nav aria-label={dictionary.a11y.footerNav} className="grid grid-cols-1 gap-x-6 gap-y-8 min-[25rem]:grid-cols-2 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="label">{group.title}</p>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-small text-fg-muted transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {group.title === footer.groups.legal ? (
                  <li>
                    <ConsentSettingsLink
                      label={nav.cookieSettings}
                      className="inline-flex min-h-11 items-center text-small text-fg-muted underline decoration-rule-strong underline-offset-4 transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg"
                    />
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="page-wrap border-t border-rule py-6 text-meta text-fg-subtle">
        © {year} {company.name} · {footer.kvkLabel} {company.kvk} · {companyAddressLine}. {footer.rights}
      </div>
    </footer>
  );
}
