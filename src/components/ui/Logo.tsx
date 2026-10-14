import Image from "next/image";
import Link from "next/link";

/**
 * Merkmarkering in de header: het schild uit het REZA-logo (uitsnede van
 * brand-assets/raw/01-logo-transparent.png, niet hertekend) met het woordmerk in
 * HTML. Het volledige logo staat in de footer.
 */
export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} aria-label={label} className="-m-1 inline-flex min-h-11 items-center gap-3 p-1">
      <Image src="/brand/reza-shield-120.png" alt="" width={37} height={40} priority className="h-10 w-auto" />
      <span className="grid leading-none" aria-hidden="true">
        <span className="text-[1.0625rem] font-semibold tracking-[0.22em] text-fg">REZA</span>
        <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.08em] text-fg-subtle">Health &amp; Performance</span>
      </span>
    </Link>
  );
}
