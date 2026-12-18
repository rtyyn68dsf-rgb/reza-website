import { LogoLockup } from "@/components/ui/Logo";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { company, companyAddressLine } from "@/data/company";
import { ConsentSettingsLink } from "@/components/analytics/ConsentSettingsLink";
import { Button } from "@/components/ui/Button";
import { Filamenten } from "@/components/diepte/Diepteveld";
import { strengthGuidePath, strengthGuideTitle } from "@/lib/strength-guide";
import { robertoElders, robertoEldersUrl } from "@/data/roberto-elders";

/**
 * Footer (11-11-2026): het volledige REZA-logo, één rustige actie naar de
 * artikelen, drie linkgroepen (kennis, REZA, juridisch) en de vaste
 * bedrijfsidentiteit uit `src/data/company.ts`. Alle links ≥44px hoog op
 * aanraakschermen.
 */
export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();
  const { nav, footer } = dictionary;

  const groups: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
    {
      title: footer.groups.knowledge,
      links: [
        { href: `/${locale}/blog`, label: nav.blog },
        { href: `/${locale}/onderzoeken`, label: nav.onderzoeken },
        { href: `/${locale}${strengthGuidePath}`, label: strengthGuideTitle[locale] },
      ],
    },
    {
      title: footer.groups.reza,
      links: [
        { href: `/${locale}/personal-training`, label: nav.personalTraining },
        { href: `/${locale}/groepslessen`, label: nav.groepslessen },
        { href: `/${locale}/over-reza`, label: nav.overReza },
        { href: `/${locale}/contact`, label: nav.contact },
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
    <footer className="vlak-diepte haarlijn-goud mt-auto border-t border-rule bg-sheet">
      <Filamenten />
      <div className="page-wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-20">
        <div className="max-w-sm">
          <LogoLockup label={dictionary.meta.siteName} />
          <p className="mt-5 text-small text-fg-muted">{footer.tagline}</p>
          {/* 18-12-2026: waar Roberto verder werkt, als rustige tekstregel. */}
          <p className="mt-3 text-small text-fg-subtle">
            {footer.elders.label}:{" "}
            {(["legal", "solutions"] as const).map((key, index) => (
              <span key={key}>
                {index > 0 ? " · " : null}
                <a href={robertoEldersUrl(key, `footer_${key}`)} className="link -my-3 inline-flex min-h-11 items-center">
                  {robertoElders[key].name}
                </a>
              </span>
            ))}
          </p>
          <dl className="mt-6 text-small">
            <dt className="label">{footer.locationLabel}</dt>
            <dd className="mt-1 text-fg">{companyAddressLine}</dd>
            <dt className="label mt-3">{dictionary.contact.emailLabel}</dt>
            <dd className="mt-1">
              <a href={`mailto:${dictionary.contact.email}`} className="link -my-3 inline-flex min-h-11 items-center [overflow-wrap:anywhere]">
                {dictionary.contact.email}
              </a>
            </dd>
          </dl>
          <Button href={`/${locale}/blog`} variant="secondary" className="mt-6" data-cta="primary" data-cta-surface="footer">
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
