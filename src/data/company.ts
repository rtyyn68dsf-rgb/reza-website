/*
 * REZA Health & Performance — centrale ondernemingsidentiteit (één bron
 * van waarheid).
 *
 * Vastgesteld en bevestigd door Roberto (eigenaar) op 29 augustus 2026:
 * KvK 42121379, vestigingsadres Databankenweg 26, 3821 AL Amersfoort.
 * De privacyverklaring op /[locale]/privacy en de vaste voetregels lezen
 * uit deze ene config.
 */
export const company = {
  name: "REZA Health & Performance",
  kvk: "42121379",
  street: "Databankenweg 26",
  postcode: "3821 AL",
  city: "Amersfoort",
} as const;

export const companyAddressLine = `${company.street}, ${company.postcode} ${company.city}` as const;
export const companyIdentityLine = `${company.name} · KvK ${company.kvk} · ${companyAddressLine}` as const;
