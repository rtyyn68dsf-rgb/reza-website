/**
 * Teksten van de foutschermen (`app/[locale]/error.tsx` en `app/global-error.tsx`).
 *
 * Een apart, klein bestand omdat beide foutgrenzen Client Components moeten
 * zijn. Importeerden zij het hele woordenboek, dan zat dat (±55 kB) in de
 * JavaScript van élke pagina, ook als er nooit een fout optreedt. `nl.ts` en
 * `en.ts` nemen deze teksten hier over, zodat er één bron blijft.
 */
export const errorCopy = {
  siteName: "REZA Health & Performance",
  nl: {
    title: "Er ging iets mis",
    lead: "Deze pagina kon niet worden geladen. Probeer het opnieuw, of ga terug naar de homepage.",
    retry: "Probeer opnieuw",
    backHome: "Terug naar home",
  },
  en: {
    title: "Something went wrong",
    lead: "This page couldn't be loaded. Try again, or go back to the homepage.",
    retry: "Try again",
    backHome: "Back to home",
  },
};
