import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";
import { company, companyAddressLine } from "@/data/company";
import { ConsentSettingsLink } from "@/components/analytics/ConsentSettingsLink";

export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();

  const links: Array<{ href: string; label: string }> = [
    { href: `/${locale}/over-reza`, label: dictionary.nav.overReza },
    { href: `/${locale}/begeleiding`, label: dictionary.nav.begeleiding },
    { href: `/${locale}/werkwijze`, label: dictionary.nav.werkwijze },
    { href: `/${locale}/onderzoeken`, label: dictionary.nav.onderzoeken },
    { href: `/${locale}/strength-log`, label: dictionary.nav.strengthLog },
    { href: `/${locale}/maaltijdbriefing`, label: dictionary.nav.maaltijdbriefing },
    { href: `/${locale}/blog`, label: dictionary.nav.blog },
    { href: `/${locale}/privacy`, label: dictionary.nav.privacy },
    { href: `/${locale}/cookies`, label: locale === "en" ? "Cookie statement" : "Cookieverklaring" },
    { href: `/${locale}/disclaimer`, label: "Disclaimer" },
    { href: `/${locale}/contact`, label: dictionary.nav.contact },
  ];

  return (
    <footer className="hairline mt-auto">
      <Container width="wide" className="grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr] sm:py-16">
        <div>
          <Image
            src="/brand/reza-logo-nav.png"
            alt={dictionary.meta.siteName}
            width={48}
            height={48}
            className="h-11 w-11"
          />
          <p className="text-lead mt-4 max-w-sm !text-[0.9375rem]">{dictionary.footer.tagline}</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-3 sm:justify-items-end" aria-label={dictionary.a11y.footerNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] text-muted-foreground transition-colors duration-150 ease-out hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
      <Container width="wide" className="hairline pb-10 pt-6 text-[0.8125rem] text-subtle-foreground">
        © {year} {company.name} · KvK {company.kvk} · {companyAddressLine}. {dictionary.footer.rights}{" "}
        <ConsentSettingsLink
          label={locale === "en" ? "Cookie settings" : "Cookie-instellingen"}
          className="underline underline-offset-4 transition-colors duration-150 ease-out hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        />
      </Container>
    </footer>
  );
}
