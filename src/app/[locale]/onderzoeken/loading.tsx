"use client";

import { useParams } from "next/navigation";
import { ResearchLibrarySkeleton } from "@/components/research/ResearchLibrarySkeleton";

/** Laadtoestand tijdens het navigeren naar de bibliotheek of een studiepagina. */
export default function Loading() {
  const params = useParams<{ locale?: string }>();
  return <ResearchLibrarySkeleton loadingLabel={params?.locale === "en" ? "Loading the library…" : "De bibliotheek wordt geladen…"} />;
}
