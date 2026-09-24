import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { JuridischBlok, JuridischDocumentData } from "@/data/juridisch/types";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const KLASSE =
  "underline decoration-gold/40 underline-offset-4 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

/** Zet [label](href) om in links; interne paden via next/link. */
export function metLinks(tekst: string): ReactNode[] {
  const delen: ReactNode[] = [];
  let laatste = 0;
  for (const m of tekst.matchAll(LINK)) {
    const [geheel, label, href] = m;
    const start = m.index ?? 0;
    if (start > laatste) delen.push(tekst.slice(laatste, start));
    delen.push(
      href.startsWith("/") || href.startsWith("#") ? (
        <Link key={start} href={href} className={KLASSE}>
          {label}
        </Link>
      ) : (
        <a key={start} href={href} className={KLASSE} rel="noopener noreferrer" target="_blank">
          {label}
        </a>
      ),
    );
    laatste = start + geheel.length;
  }
  if (laatste < tekst.length) delen.push(tekst.slice(laatste));
  return delen;
}

function Blok({ blok }: { blok: JuridischBlok }) {
  if ("p" in blok) return <p className="mt-4 max-w-prose text-muted-foreground">{metLinks(blok.p)}</p>;
  if ("let" in blok)
    return <p className="mt-5 max-w-prose border-l border-gold pl-5 text-foreground">{metLinks(blok.let)}</p>;
  if ("ul" in blok)
    return (
      <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-muted-foreground marker:text-subtle-foreground">
        {blok.ul.map((item) => (
          <li key={item}>{metLinks(item)}</li>
        ))}
      </ul>
    );
  return (
    <figure className="mt-5">
      {/* Telefoon: elke rij als blok met labels; vanaf sm: de tabel. */}
      <div className="space-y-4 sm:hidden">
        {blok.tabel.rijen.map((rij, i) => (
          <dl key={i} className="border border-border p-4 text-sm">
            {rij.map((cel, j) => (
              <div key={j} className={j === 0 ? "" : "mt-3"}>
                <dt className="text-xs uppercase tracking-[0.12em] text-subtle-foreground">{blok.tabel.kop[j]}</dt>
                <dd className={j === 0 ? "mt-1 font-medium text-foreground" : "mt-1 text-muted-foreground"}>{metLinks(cel)}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
      <div className="hidden sm:block overflow-x-auto rounded-[var(--radius-control)] border border-border">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              {blok.tabel.kop.map((k) => (
                <th key={k} scope="col" className="border-b border-border bg-surface px-4 py-3 font-medium text-foreground">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blok.tabel.rijen.map((rij, i) => (
              <tr key={i} className="align-top">
                {rij.map((cel, j) => (
                  <td key={j} className="border-b border-border px-4 py-3 text-muted-foreground">
                    {metLinks(cel)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {blok.bijschrift ? (
        <figcaption className="mt-2 text-xs text-subtle-foreground">{metLinks(blok.bijschrift)}</figcaption>
      ) : null}
    </figure>
  );
}

/** Juridisch document met inhoudsopgave; bewust zonder scroll-animaties. */
export function JuridischDocument({
  doc,
  labels,
}: {
  doc: JuridischDocumentData;
  labels: { inhoud: string; versie: string; bijgewerkt: string };
}) {
  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{doc.eyebrow}</Eyebrow>
          <h1 className="mt-3">{doc.titel}</h1>
          {doc.inleiding.map((a) => (
            <p key={a} className="text-lead mt-4">
              {metLinks(a)}
            </p>
          ))}
          <p className="mt-5 text-sm text-subtle-foreground">
            {labels.versie} {doc.versie} · {labels.bijgewerkt} {doc.bijgewerkt}
          </p>
        </Container>
      </Section>
      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <nav aria-labelledby="inhoud-kop" className="hairline pt-6">
            <h2 id="inhoud-kop" className="!text-base !normal-case !tracking-normal">
              {labels.inhoud}
            </h2>
            <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {doc.secties.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-gold">
                    {i + 1}. {s.titel}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-10 space-y-10">
            {doc.secties.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-kop`} className="hairline scroll-mt-28 pt-6">
                <h2 id={`${s.id}-kop`} className="!text-xl !normal-case !tracking-normal">
                  {i + 1}. {s.titel}
                </h2>
                {s.blokken.map((b, j) => (
                  <Blok key={j} blok={b} />
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
