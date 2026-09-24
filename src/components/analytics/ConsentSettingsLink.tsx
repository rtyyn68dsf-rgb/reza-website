"use client";

import { openAnalyticsSettings } from "@/components/analytics/AnalyticsConsent";

/**
 * Footerlink waarmee een bezoeker een eerder gegeven (of geweigerde)
 * toestemming voor statistieken op elk moment kan wijzigen of intrekken.
 */
export function ConsentSettingsLink({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={openAnalyticsSettings} className={className}>
      {label}
    </button>
  );
}
