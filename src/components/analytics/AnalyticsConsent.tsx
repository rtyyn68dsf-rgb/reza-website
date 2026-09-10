"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

type ConsentValue = "granted" | "denied";
type Props = {
  measurementId: string;
  privacyHref: string;
  brand: "legal" | "health";
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "reza_analytics_consent";
const CONSENT_EVENT = "reza-analytics-consent";

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): ConsentValue | null {
  return window.localStorage.getItem(STORAGE_KEY) as ConsentValue | null;
}

function loadAnalytics(measurementId: string) {
  if (document.querySelector(`script[data-reza-ga="${measurementId}"]`)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.dataset.rezaGa = measurementId;
  document.head.appendChild(script);
}

function trackMeaningfulAction(event: MouseEvent) {
  const anchor = (event.target as HTMLElement | null)?.closest("a");
  if (!anchor || !window.gtag) return;
  const href = anchor.getAttribute("href") || "";

  if (href.includes("/quickscan")) {
    window.gtag("event", "quickscan_start");
  } else if (href.includes("/contact") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    window.gtag("event", "contact_start");
  }
}

export function AnalyticsConsent({ measurementId, privacyHref, brand }: Props) {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");
  const choice = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => null);

  useEffect(() => {
    if (choice === "granted") loadAnalytics(measurementId);
  }, [choice, measurementId]);

  useEffect(() => {
    if (choice !== "granted") return;
    document.addEventListener("click", trackMeaningfulAction);
    const onSubmit = () => window.gtag?.("event", "form_submit");
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", trackMeaningfulAction);
      document.removeEventListener("submit", onSubmit);
    };
  }, [choice]);

  function decide(value: ConsentValue) {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new Event(CONSENT_EVENT));
    if (value === "granted") loadAnalytics(measurementId);
  }

  if (choice !== null) return null;

  const accent =
    brand === "legal"
      ? "border-[#C5A059]/40 bg-[#061E14] text-white"
      : "border-[#D4AF37]/40 bg-[#0B0C10] text-white";

  return (
    <aside
      className={`fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-2xl rounded-2xl border p-5 shadow-2xl ${accent}`}
      role="dialog"
      aria-label={isEnglish ? "Analytics preferences" : "Analyticsvoorkeuren"}
    >
      <p className="text-sm leading-6 text-white/85">
        {isEnglish
          ? "We use privacy-friendly analytics only with your permission to improve this website. No advertising profiles."
          : "We gebruiken alleen met uw toestemming privacyvriendelijke statistieken om deze website te verbeteren. Geen advertentieprofielen."}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => decide("granted")}
          className="rounded-xl bg-[#C5A059] px-4 py-2 text-sm font-semibold text-[#061E14]"
        >
          {isEnglish ? "Allow analytics" : "Statistieken toestaan"}
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className="rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold text-white"
        >
          {isEnglish ? "Decline" : "Weigeren"}
        </button>
        <a className="text-sm underline underline-offset-4" href={privacyHref}>
          {isEnglish ? "Privacy statement" : "Privacyverklaring"}
        </a>
      </div>
    </aside>
  );
}
