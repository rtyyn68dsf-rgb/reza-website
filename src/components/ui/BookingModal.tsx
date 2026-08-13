"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { ContactForm } from "@/components/contact/ContactForm";
import { cn } from "@/lib/cn";

/*
 * De "boeking-modal" uit de opdracht. Er bestaat geen Calendly-/Cal.com-
 * account voor REZA (bevestigd: .env.example bevat alleen ZOHO_SMTP_*,
 * geen boekingstool) — een iframe naar een niet-bestaand account zou een
 * kapotte/lege embed tonen, en een verzonnen publieke boekingslink is
 * precies het soort verzonnen contactkanaal dat het brand-voice-
 * uitgangspunt uitsluit. In plaats daarvan hergebruikt de modal het
 * bestaande, geteste contactformulier (ContactForm — zelfde validatie,
 * honeypot, rate-limiting en Zoho-koppeling als op /contact) zodat de
 * modal vandaag al volledig werkt.
 *
 * `NEXT_PUBLIC_BOOKING_EMBED_URL` is een optionele ontsnappingsroute voor
 * zodra Roberto wél een Calendly/Cal.com-agenda inricht: is de variabele
 * gezet, dan toont de modal die agenda-embed in plaats van het formulier.
 * Tot die tijd blijft dit pad inactief — zelfde "wacht op configuratie"-
 * patroon als ZOHO_SMTP_* in lib/mailer.ts.
 */
const embedUrl = process.env.NEXT_PUBLIC_BOOKING_EMBED_URL;

export function BookingModal({
  open,
  onClose,
  locale,
  dictionary,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { modal } = dictionary.home.onboarding;

  // Focus het sluitknopje bij openen (duidelijk startpunt voor
  // toetsenbord-/screenreader-gebruikers), Escape sluit, en Tab blijft
  // binnen de dialoog cirkelen zolang hij open is (WCAG 2.4.3).
  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    // Achtergrond niet laten meescrollen terwijl de modal open staat.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto p-4 py-10 sm:p-6"
      role="presentation"
    >
      <div
        className="motion-safe:animate-[reza-modal-backdrop_200ms_var(--ease-out)] fixed inset-0 bg-background/85 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className={cn(
          "motion-safe:animate-[reza-modal-panel_200ms_var(--ease-out)] relative w-full max-w-lg",
          "rounded-[var(--radius-surface)] border border-border bg-surface p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_24px_60px_-20px_rgba(0,0,0,0.6)] sm:p-8",
        )}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={modal.closeLabel}
          className="interactive-motion absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <h2 id="booking-modal-title" className="!text-2xl pr-8">
          {modal.title}
        </h2>
        <p className="mt-3 text-muted-foreground">{dictionary.contact.hero.lead}</p>

        <div className="mt-6">
          {embedUrl ? (
            <>
              <p className="text-eyebrow !text-[0.7rem] mb-3">{modal.embedLabel}</p>
              <iframe
                src={embedUrl}
                title={modal.title}
                loading="lazy"
                className="h-[640px] w-full rounded-[var(--radius-control)] border border-border"
              />
            </>
          ) : (
            <ContactForm locale={locale} dictionary={dictionary} />
          )}
        </div>
      </div>
    </div>
  );
}
