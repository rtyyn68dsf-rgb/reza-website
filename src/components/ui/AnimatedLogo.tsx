"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import styles from "./AnimatedLogo.module.css";

/**
 * Eén bronbestand (getransparantiseerd PNG, zie brand-assets/), twee
 * gedragingen — zie AnimatedLogo.module.css voor de motion-redenering.
 */
export function HeroLogo({ className }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <span className={cn(styles.heroMark, className)} data-visible={visible}>
      <Image
        src="/brand/reza-logo-hero.png"
        alt="REZA Health & Performance"
        width={1000}
        height={1000}
        priority
        className="h-auto w-full"
      />
      <span className={styles.shimmer} aria-hidden="true" />
    </span>
  );
}

export function NavLogo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={`${styles.navMark} items-center gap-3`} aria-label={label}>
      <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/50 font-display text-base text-gold" aria-hidden="true">R</span>
      <span className="hidden leading-none sm:grid">
        <strong className="font-display text-lg font-normal tracking-[0.16em] text-foreground">REZA</strong>
        <span className="mt-1.5 font-mono text-[0.48rem] uppercase tracking-[0.15em] text-subtle-foreground">Health &amp; Performance</span>
      </span>
    </Link>
  );
}
