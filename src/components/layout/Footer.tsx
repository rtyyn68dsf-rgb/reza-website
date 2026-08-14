import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Container } from "@/components/ui/Container";

export function Footer({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const year = new Date().getFullYear();

  const links: Array<{ href: string; label: string }> = [
    { href: `/${locale}/over-reza`, label: dictionary.nav.overReza },
    { href: `/${locale}/begeleiding`, label: dictionary.nav.begeleiding },
    { href: `/${locale}/werkwijze`, label: dictionary.nav.werkwijze },
    { href: `/${locale}/onderzoeken`, label: dictionary.nav.onderzoeken },
    { href: `/${locale}/strength-log`, label: dictionary.nav.strengthLog },
    { href: `/${locale}/contact`, label: dictionary.nav.contact },
  ];

  return (
    <footer className="hairline mt-auto">
      <Container width="wide" className="grid gap-10 py-14 sm:grid-cols-[1.1fr_0.9fr_1fr] sm:py-16">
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
        {/*
         * Locatie- en contactblok (klantreview 14-08-2026, punt P0-1/P0-2;
         * gegevens uit Masterdocument V2 §3). Nieuw sitebreed via de
         * footer i.p.v. alleen op de contactpagina, zodat het op elke
         * pagina zichtbaar is.
         */}
        <div>
          {/* p, geen h2: footer herhaalt op elke pagina en zou anders
              elke pagina-koppenstructuur op dezelfde manier "vervuilen". */}
          <p className="text-eyebrow !text-[0.7rem] text-subtle-foreground">{dictionary.footer.contactTitle}</p>
          <p className="mt-3 max-w-[16rem] text-[0.875rem] leading-relaxed text-muted-foreground">
            {dictionary.footer.locationLine}
          </p>
          <ul className="mt-4 grid gap-1.5 text-[0.875rem]">
            <li>
              <a href={dictionary.footer.phoneHref} className="text-muted-foreground transition-colors duration-150 ease-out hover:text-gold">
                {dictionary.footer.phoneLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${dictionary.footer.email}`} className="text-muted-foreground transition-colors duration-150 ease-out hover:text-gold">
                {dictionary.footer.email}
              </a>
            </li>
            <li>
              <a
                href={dictionary.footer.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors duration-150 ease-out hover:text-gold"
              >
                {dictionary.footer.whatsappLabel}
              </a>
            </li>
          </ul>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-3 sm:justify-items-end" aria-label="Footer-navigatie">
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
        © {year} REZA Health & Performance. {dictionary.footer.rights}
      </Container>
    </footer>
  );
}
