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
    <Link href={href} className={styles.navMark} aria-label={label}>
      <Image
        src="/brand/reza-logo-nav.png"
        alt=""
        width={40}
        height={40}
        priority
        className="h-9 w-9 sm:h-10 sm:w-10"
      />
    </Link>
  );
}
