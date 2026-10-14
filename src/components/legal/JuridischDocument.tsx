import Link from "next/link";
import type { ReactNode } from "react";
import { Spread } from "@/components/ui/Spread";
import type { JuridischBlok, JuridischDocumentData } from "@/data/juridisch/types";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const KLASSE = "link";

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
  if ("p" in blok) return <p className="mt-4 text-fg-muted">{metLinks(blok.p)}</p>;
  if ("let" in blok) return <p className="mt-5 border-l-2 border-gold pl-5 text-fg">{metLinks(blok.let)}</p>;
  if ("ul" in blok)
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-fg-muted marker:text-fg-subtle">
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
          <dl key={i} className="border-t border-rule pt-3 text-small">
            {rij.map((cel, j) => (
              <div key={j} className={j === 0 ? "" : "mt-2"}>
                <dt className="label">{blok.tabel.kop[j]}</dt>
                <dd className={j === 0 ? "mt-0.5 font-semibold text-fg" : "mt-0.5 text-fg-muted"}>{metLinks(cel)}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
      <div className="hidden overflow-x-auto border-y border-rule sm:block">
        <table className="w-full min-w-[40rem] border-collapse text-left text-small">
          <thead>
            <tr>
              {blok.tabel.kop.map((k) => (
                <th key={k} scope="col" className="border-b border-rule bg-raised px-4 py-3 font-semibold text-fg">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blok.tabel.rijen.map((rij, i) => (
              <tr key={i} className="align-top">
                {rij.map((cel, j) => (
                  <td key={j} className="border-b border-rule px-4 py-3 text-fg-muted">
                    {metLinks(cel)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {blok.bijschrift ? <figcaption className="mt-2 text-meta text-fg-subtle">{metLinks(blok.bijschrift)}</figcaption> : null}
    </figure>
  );
}

/**
 * Juridisch document (redesign 14-10-2026): alleen de leesweergave is nieuw.
 * Inhoudsopgave in de kantlijn (desktop, blijft in beeld) of boven de tekst
 * (mobiel); de tekst op leesbreedte. Geen scroll-animaties. De inhoud komt
 * ongewijzigd uit src/data/juridisch/*.ts.
 */
export function JuridischDocument({
  doc,
  labels,
}: {
  doc: JuridischDocumentData;
  labels: { inhoud: string; versie: string; bijgewerkt: string };
}) {
  return (
    <>
      <header className="pt-10 sm:pt-16 lg:pt-20">
        <div className="page-wrap">
          <Spread margin={<p className="label lg:pt-3">{doc.eyebrow}</p>}>
            <h1 className="max-w-[20ch]">{doc.titel}</h1>
            {doc.inleiding.map((a) => (
              <p key={a} className="mt-5 measure text-lead text-fg-muted [overflow-wrap:anywhere]">
                {metLinks(a)}
              </p>
            ))}
            <p className="mt-5 text-small text-fg-subtle">
              {labels.versie} {doc.versie} · {labels.bijgewerkt} {doc.bijgewerkt}
            </p>
          </Spread>
          <div className="mt-10 border-t border-rule sm:mt-14" />
        </div>
      </header>
      <section className="py-[calc(var(--chapter-y)*0.6)]">
        <div className="page-wrap">
          <Spread
            sticky
            margin={
              <nav aria-labelledby="inhoud-kop">
                <h2 id="inhoud-kop" className="label">
                  {labels.inhoud}
                </h2>
                <ol className="mt-3 grid gap-0.5 border-l border-rule text-small [overflow-wrap:anywhere]">
                  {doc.secties.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px flex min-h-10 items-center border-l border-transparent py-1 pl-4 text-fg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg">
                        {i + 1}. {s.titel}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            }
          >
            <div className="measure space-y-12 [overflow-wrap:anywhere]">
              {doc.secties.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-kop`} className="scroll-mt-24 border-t border-rule pt-6 first:border-t-0 first:pt-0">
                  <h2 id={`${s.id}-kop`} className="text-h3">
                    {i + 1}. {s.titel}
                  </h2>
                  {s.blokken.map((b, j) => (
                    <Blok key={j} blok={b} />
                  ))}
                </section>
              ))}
            </div>
          </Spread>
        </div>
      </section>
    </>
  );
}
