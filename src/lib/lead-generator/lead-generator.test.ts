import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { parseLeadPayload, safeBookingUrl, type Lead } from "@/lib/lead-generator/contract";
import {
  buildConfirmationHtml,
  buildConfirmationText,
  buildInternalHtml,
  buildInternalSubject,
  buildInternalText,
} from "@/lib/lead-generator/mail-content";
import { deliverLead, resetLeadDeliveryForTests } from "@/lib/lead-generator/delivery";

const base = {
  brand: "health",
  name: "Jan <i>Jansen</i>",
  email: "Jan@Example.test",
  profile: {
    id: "rhythm",
    title: "Ritme vóór intensiteit",
    summary: "Samenvatting.",
    priorities: ["Een <script>x</script>", "Twee", "Drie"],
    action: "Plan drie vaste trainingsmomenten.",
    route: "Aanbevolen route: 1-op-2 begeleiding",
    bookingLabel: "Plan een persoonlijke kennismaking",
    bookingUrl: "https://rezahealthandperformance.nl/nl/contact?bron=performance-profile",
  },
  intent: { priority: "standard", timing: "month", routeHint: "two" },
  attribution: { last_utm_source: "instagram", last_utm_content: "bio" },
  sessionId: "sessie-1",
  source: "https://profiel.rezahealthandperformance.nl/",
  consent: { privacyAccepted: true, marketingOptIn: false, version: "2026-09-24-v1", timestamp: "2026-09-24T10:00:00Z" },
  submittedAt: "2026-09-24T10:00:01Z",
  // Mogen nooit doorkomen:
  answers: { sleep: "slecht-slapen-marker", protein: "laag" },
  scores: { recovery: 12, nutrition: 30 },
};

function lead(): Lead {
  const r = parseLeadPayload(base);
  if (!r.ok) throw new Error(r.code);
  return r.lead;
}

describe("Health-contract", () => {
  it("laat ruwe antwoorden en dimensiescores altijd vallen", () => {
    const l = lead();
    expect(l.answers).toBeUndefined();
    expect(l.scores).toBeUndefined();
    expect(JSON.stringify(l)).not.toContain("slecht-slapen-marker");
  });

  it("staat alleen links naar het eigen domein en Yin Yang Health toe", () => {
    expect(safeBookingUrl("https://rezalegal.nl/contact")).toBe("https://rezahealthandperformance.nl/nl/personal-training");
    expect(safeBookingUrl("https://evil.example/yinyanghealth.nl")).toBe("https://rezahealthandperformance.nl/nl/personal-training");
    const proeftraject =
      "https://yinyanghealth.nl/gratis-proeftraject?utm_source=rezahealthandperformance&utm_medium=referral&utm_campaign=performance_profile&letter=C";
    expect(safeBookingUrl(proeftraject)).toBe(proeftraject);
  });
});

describe("Health-mails", () => {
  it("interne mail: vast onderwerp, begeleidingsvoorkeur, geen antwoorden of scores", () => {
    const l = lead();
    expect(buildInternalSubject(l)).toBe("Nieuw Performance Profile — Standaard — Ritme vóór intensiteit");
    const all = buildInternalText(l) + buildInternalHtml(l);
    expect(all).toContain("Gewenste begeleidingsvorm: 1-op-2 begeleiding (two)");
    expect(all).toContain("Binnen één tot twee maanden");
    expect(all).not.toContain("slecht-slapen-marker");
    expect(all).not.toMatch(/diagnoseblok|Scores:|Antwoord-ID/);
  });

  it("bevestiging in de u-vorm met medische disclaimer, zonder tracking", () => {
    const l = lead();
    const text = buildConfirmationText(l);
    const html = buildConfirmationHtml(l);
    expect(text).toContain("Beste Jan,");
    expect(text).toContain("Dank u");
    expect(text).not.toMatch(/\b(je|jij|jouw)\b/i);
    expect(text).toContain("geen medische diagnose of behandeling");
    expect(text).toContain("3. Drie");
    expect(html).not.toContain("<script>");
    expect(html).not.toMatch(/<img/i);
  });
});

describe("Health-aflevering", () => {
  it("bevestiging pas na bevestigde interne aflevering; interne fout = geen bevestiging", async () => {
    resetLeadDeliveryForTests();
    const confirm = vi.fn();
    await expect(
      deliverLead(lead(), {
        notify: async () => {
          throw new Error("provider weigert ontvanger");
        },
        confirm,
      }),
    ).rejects.toThrow();
    expect(confirm).not.toHaveBeenCalled();
  });
});
