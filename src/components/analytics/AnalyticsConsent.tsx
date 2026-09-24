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

/**
 * gtag.js verwerkt alleen `arguments`-objecten in de dataLayer; een gewone
 * array (zoals `(...args) => push(args)`) wordt stil genegeerd, waardoor er
 * geen cookie en geen pageview ontstaat. Daarom bewust een klassieke functie.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- de parameters typeren alleen de aanroep
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params -- zie hierboven: gtag.js eist `arguments`
  window.dataLayer.push(arguments);
}

export function loadAnalytics(measurementId: string) {
  if (document.querySelector(`script[data-reza-ga="${measurementId}"]`)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    // 13 maanden (395 dagen) i.p.v. de standaard 2 jaar; zie de cookieverklaring.
    cookie_expires: 60 * 60 * 24 * 395,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.dataset.rezaGa = measurementId;
  document.head.appendChild(script);
}

/**
 * Intrekken moet even eenvoudig zijn als toestemming geven (art. 7, lid 3,
 * AVG). Zet het verzamelen direct stil in de huidige pagina en ruimt de
 * Google Analytics-cookies op die na eerdere toestemming zijn geplaatst.
 */
function disableAnalytics(measurementId: string) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/** Opent de keuze opnieuw (footerlink "Cookie-instellingen"). */
export function openAnalyticsSettings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Opslag geblokkeerd: de balk verschijnt dan hoe dan ook bij elke weergave.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function meaningfulActionEvent(href: string): string | null {
  if (
    href.includes("profiel.rezahealthandperformance.nl") ||
    href.includes("reza-health-leadgenerator.vercel.app") ||
    href.includes("utm_campaign=performance_profile")
  ) {
    return "performance_profile_start";
  }
  if (href.includes("/quickscan")) return "quickscan_start";
  if (href.includes("/contact") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return "contact_start";
  }
  return null;
}

function trackMeaningfulAction(event: MouseEvent) {
  const anchor = (event.target as HTMLElement | null)?.closest("a");
  if (!anchor || !window.gtag) return;
  const href = anchor.getAttribute("href") || "";

  const eventName = meaningfulActionEvent(href);
  if (eventName) window.gtag("event", eventName);
}

export function AnalyticsConsent({ measurementId, privacyHref, brand }: Props) {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");
  const choice = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => null);

  useEffect(() => {
    if (choice === "granted") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = false;
      loadAnalytics(measurementId);
    } else if (choice === "denied") {
      disableAnalytics(measurementId);
    }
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
