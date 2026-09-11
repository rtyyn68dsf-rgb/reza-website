const HEALTH_BASE_URL = "https://rezahealthandperformance.nl";

function instagramUrl(path: string, content: string): string {
  const url = new URL(path, HEALTH_BASE_URL);
  url.search = new URLSearchParams({
    utm_source: "instagram",
    utm_medium: "social",
    utm_campaign: "roberto_profile",
    utm_content: content,
  }).toString();
  return url.toString();
}

/** Goedgekeurde Instagram-profielbestemmingen; tracking staat nooit in canonicals. */
export const INSTAGRAM_LANDING_URLS = {
  home: instagramUrl("/nl", "bio"),
  contact: instagramUrl("/nl/contact", "contact"),
} as const;
