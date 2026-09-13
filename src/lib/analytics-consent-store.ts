"use client";

/*
 * REZA; gedeelde consent-store (13 september 2026).
 *
 * Dit bestand bestaat woordelijk identiek in REZA_Legal_Website en
 * REZA_Health_Website. Het is losgetrokken uit AnalyticsConsent omdat
 * sinds het gedeelde CTA-contract een tweede component dezelfde
 * toestand moet kunnen lezen: de mobiele CTA-balk mag niet over de
 * consentbalk heen staan, dus die moet weten of er nog een keuze
 * openstaat. Eén store i.p.v. twee componenten die los in localStorage
 * graaien.
 *
 * Bewust géén cookie en géén server-state: de keuze blijft in de browser
 * van de bezoeker en wordt nergens naartoe gestuurd.
 */

export type ConsentValue = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "reza_analytics_consent";
export const CONSENT_EVENT = "reza-analytics-consent";

export function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

/**
 * `null` betekent "nog geen keuze gemaakt"; dan staat de consentbalk in
 * beeld. Een browser die localStorage blokkeert (private mode, strikte
 * instellingen) gooit hier; dat telt als "geen keuze" en nooit als
 * toestemming.
 */
export function getConsentSnapshot(): ConsentValue | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) as ConsentValue | null;
  } catch {
    return null;
  }
}

/** Server-render en de eerste hydratie: nooit toestemming aannemen. */
export function getConsentServerSnapshot(): ConsentValue | null {
  return null;
}

export function storeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Opslag geweigerd; de keuze geldt dan alleen voor deze paginaweergave.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
