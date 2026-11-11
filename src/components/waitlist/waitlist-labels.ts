import type { Dictionary } from "@/i18n/dictionaries/nl";
import type { WaitlistTopic } from "@/lib/waitlist";

/**
 * Het deel van het woordenboek dat het wachtlijstformulier nodig heeft. Los
 * bestand: een functie uit een "use client"-module kan de server niet aanroepen,
 * en het formulier krijgt zo alleen de teksten van zijn eigen lijst mee.
 */
export type WaitlistLabels = Omit<Dictionary["waitlist"], "app" | "horizon"> & { copy: Dictionary["waitlist"]["app"] };

export function waitlistLabels(waitlist: Dictionary["waitlist"], topic: WaitlistTopic): WaitlistLabels {
  const { app, horizon, ...common } = waitlist;
  return { ...common, copy: topic === "app" ? app : horizon };
}
