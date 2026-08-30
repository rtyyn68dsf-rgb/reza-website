import { type NextRequest, NextResponse } from "next/server";
import {
  studies,
  LIBRARY_LAST_UPDATED,
  EVIDENCE_PUBLICATION_VERSION,
  studyCountByPillar,
  toStudySummaries,
  getStudyBySlug,
  type Pillar,
  type Rating,
} from "@/data/studies";
import type { Locale } from "@/i18n/config";

export const dynamic = "force-static";

/**
 * Gedeelde publicatie-endpoint voor de REZA Evidence Library.
 * Exporteert de volledige gezaghebbende dataset (164 studies) met
 * publicatieversie, datumstempel en optionele filters.
 *
 * Cache: 1 uur in browser, 24 uur in CDN met stale-while-revalidate.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const pillar = searchParams.get("pillar") as Pillar | null;
    const rating = searchParams.get("rating") as Rating | null;
    const locale = searchParams.get("locale") as Locale | null;

    // Individuele studie lookup op slug
    if (slug) {
      const singleStudy = getStudyBySlug(slug);
      if (!singleStudy) {
        return NextResponse.json({ error: "Onderzoek niet gevonden." }, { status: 404 });
      }
      return NextResponse.json(
        {
          publicationVersion: EVIDENCE_PUBLICATION_VERSION,
          lastUpdated: LIBRARY_LAST_UPDATED,
          study: singleStudy,
        },
        {
          headers: {
            "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
            "x-reza-evidence-version": EVIDENCE_PUBLICATION_VERSION,
          },
        },
      );
    }

    // Gefilterde of volledige lijst
    let filteredStudies = [...studies];
    if (pillar && ["training", "voeding", "mentaal", "prestatie", "herstel"].includes(pillar)) {
      filteredStudies = filteredStudies.filter((s) => s.pillar === pillar);
    }
    if (rating && ["A", "B", "C", "D"].includes(rating)) {
      filteredStudies = filteredStudies.filter((s) => s.rating === rating);
    }

    const payload = {
      publicationVersion: EVIDENCE_PUBLICATION_VERSION,
      lastUpdated: LIBRARY_LAST_UPDATED,
      schemaVersion: "1.0.0",
      totalCount: studies.length,
      filteredCount: filteredStudies.length,
      countsByPillar: studyCountByPillar,
      studies: locale && ["nl", "en"].includes(locale)
        ? toStudySummaries(filteredStudies, locale)
        : filteredStudies,
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "x-reza-evidence-version": EVIDENCE_PUBLICATION_VERSION,
      },
    });
  } catch {
    // Veilige fallback bij runtime-fout
    return NextResponse.json(
      {
        publicationVersion: EVIDENCE_PUBLICATION_VERSION,
        lastUpdated: LIBRARY_LAST_UPDATED,
        totalCount: studies.length,
        countsByPillar: studyCountByPillar,
        studies,
        fallback: true,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
          "x-reza-evidence-version": EVIDENCE_PUBLICATION_VERSION,
        },
      },
    );
  }
}
