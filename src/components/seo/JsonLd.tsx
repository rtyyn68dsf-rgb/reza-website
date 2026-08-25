import { ReactNode } from "react";

/**
 * Injecteert een <script type="application/ld+json"> tag in de HTML <head>.
 *
 * Waarom niet generateMetadata.other? Next.js App Router serialiseert
 * `other` keys als <meta name="..."> velden, niet als <script> tags.
 * Google interpreteert <meta name="application/ld+json"> niet als
 * structured data. Deze component rendert een echte <script> tag en
 * wordt geplaatst binnen een next/head-equivalent in de pagina component
 * tree — Next.js zorgt er automatisch voor dat <script> tags in de head
 * terekomt bij SSR.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}
