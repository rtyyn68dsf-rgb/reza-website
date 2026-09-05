/*
 * REZA Health & Performance — centrale ondernemingsidentiteit (één bron
 * van waarheid).
 *
 * Bijgewerkt op instructie van Roberto (eigenaar) op 2 september 2026:
 * KvK 42121379, nieuw vestigingsadres Stadsring 201, 3817 BA Amersfoort.
 * De privacyverklaring op /[locale]/privacy en de vaste voetregels lezen
 * uit deze ene config.
 */
export const company = {
  name: "REZA Health & Performance",
  kvk: "42121379",
  street: "Stadsring 201",
  postcode: "3817 BA",
  city: "Amersfoort",
} as const;

export const companyAddressLine = `${company.street}, ${company.postcode} ${company.city}` as const;
export const companyIdentityLine = `${company.name} · KvK ${company.kvk} · ${companyAddressLine}` as const;
