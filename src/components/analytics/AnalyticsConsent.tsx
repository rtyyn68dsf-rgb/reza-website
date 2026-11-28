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
/** Wordt door het wachtlijstformulier uitgestuurd na een geslaagde aanmelding; `detail` is de lijst ("app" of "2028"), nooit een e-mailadres. */
export const WAITLIST_EVENT = "reza-waitlist-signup";
/** Wordt door het kennismakingsformulier uitgestuurd nadat de server de aanvraag heeft bevestigd; zonder gegevens. */
export const KENNISMAKING_EVENT = "reza-kennismaking-request";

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
  // Doorverwijzingen (11-11-2026), herkend aan de campagne uit src/data/partners.ts.
  if (href.includes("utm_campaign=groepslessen")) return "group_class_referral";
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
    // Conversie pas na een bevestigde aanmelding, met alleen de naam van de lijst.
    const onSignup = (event: Event) => {
      const list = (event as CustomEvent<unknown>).detail;
      window.gtag?.("event", "waitlist_signup", { waitlist: list === "app" || list === "2028" ? list : "onbekend" });
    };
    window.addEventListener(WAITLIST_EVENT, onSignup);
    // Kennismaking personal training: alleen dát er een aanvraag is, nooit de inhoud.
    const onKennismaking = () => window.gtag?.("event", "form_submit", { form: "kennismaking_personal_training" });
    window.addEventListener(KENNISMAKING_EVENT, onKennismaking);
    return () => {
      window.removeEventListener(KENNISMAKING_EVENT, onKennismaking);
      document.removeEventListener("click", trackMeaningfulAction);
      window.removeEventListener(WAITLIST_EVENT, onSignup);
    };
  }, [choice]);

  function decide(value: ConsentValue) {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new Event(CONSENT_EVENT));
    if (value === "granted") loadAnalytics(measurementId);
  }

  if (choice !== null) return null;

  /*
   * Toestemmingsbalk in de huisstijl van dit merk (DESIGN.md): vlak vel,
   * haarlijn, geen schaduw; knoppen ≥44px. "Toestaan" en "Weigeren" wegen
   * visueel gelijk, zodat weigeren even makkelijk is als toestaan. `brand`
   * blijft als prop bestaan voor compatibiliteit met de gedeelde component.
   */
  void brand;
  const buttonClass =
    "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] border border-rule-strong px-4 text-[0.9375rem] font-semibold text-fg transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:border-fg-muted";

  return (
    <aside
      className="rise fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-5xl rounded-[var(--radius-sheet)] border border-rule-strong bg-raised px-4 py-3 [--rise-step:8] sm:inset-x-6 sm:bottom-4 sm:px-5 lg:flex lg:items-center lg:gap-6"
      aria-label={isEnglish ? "Analytics preferences" : "Analyticsvoorkeuren"}
    >
      <p className="text-meta text-fg-muted lg:flex-1">
        {isEnglish
          ? "Only with your permission do we measure how this website is used, with Google Analytics. No advertising profiles."
          : "Alleen met uw toestemming meten wij het gebruik van deze website, met Google Analytics. Geen advertentieprofielen."}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 lg:mt-0 lg:flex-nowrap">
        <button type="button" onClick={() => decide("granted")} className={buttonClass}>
          {isEnglish ? "Allow analytics" : "Statistieken toestaan"}
        </button>
        <button type="button" onClick={() => decide("denied")} className={buttonClass}>
          {isEnglish ? "Decline" : "Weigeren"}
        </button>
        <a className="link inline-flex min-h-11 items-center text-[0.9375rem]" href={privacyHref}>
          {isEnglish ? "Privacy statement" : "Privacyverklaring"}
        </a>
      </div>
    </aside>
  );
}
