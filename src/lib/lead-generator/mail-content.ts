import { BRAND_RULES } from "@/lib/lead-generator/brand";
import type { Lead, LeadPriority } from "@/lib/lead-generator/contract";

/*
 * Tekst en HTML van de interne leadmail en de transactionele
 * bevestigingsmail. De tekstversie is de bron van waarheid; de HTML is
 * een eenvoudige, volledig ge-escapete weergave van dezelfde inhoud,
 * zonder trackingpixels, externe afbeeldingen of scripts.
 */

const PRIORITY_LABELS: Record<LeadPriority, string> = {
  high: "Hoog",
  standard: "Standaard",
  nurture: "Oriënterend (nurture)",
};

/** Regeleindes eruit en inkorten: voorkomt header-injectie. */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function label(map: Record<string, string>, code: string): string {
  return map[code] ? `${map[code]} (${code})` : code;
}

export function priorityLabel(priority: LeadPriority): string {
  return PRIORITY_LABELS[priority];
}

function attributionLines(lead: Lead): string[] {
  const entries = Object.entries(lead.attribution).sort(([a], [b]) => a.localeCompare(b));
  const lines = entries.map(([key, value]) => `${key}: ${value}`);
  if (lead.source) lines.push(`Bronpagina: ${lead.source}`);
  return lines.length ? lines : ["Geen bron- of UTM-gegevens meegegeven."];
}

export function buildInternalSubject(lead: Lead): string {
  return sanitizeHeaderValue(
    `${BRAND_RULES.internalSubjectPrefix} — ${priorityLabel(lead.intent.priority)} — ${lead.profile.title}`,
  );
}

type Section = { heading: string; lines: string[] };

export function buildInternalSections(lead: Lead): Section[] {
  const sections: Section[] = [
    { heading: "1. Contact", lines: [`Naam: ${lead.name}`, `E-mail: ${lead.email}`] },
    { heading: "2. Merk", lines: [`${BRAND_RULES.brandLabel} — ${BRAND_RULES.productName}`] },
    { heading: "3. Profiel", lines: [`${lead.profile.title} (profiel-ID: ${lead.profile.id})`, lead.profile.summary] },
    {
      heading: "4. Leadprioriteit en timing",
      lines: [
        `Prioriteit: ${priorityLabel(lead.intent.priority)}`,
        `Timing: ${label(BRAND_RULES.timingLabels, lead.intent.timing)}`,
      ],
    },
    {
      heading: "5. Gevraagde route",
      lines: [
        `${BRAND_RULES.routeHintLabel}: ${label(BRAND_RULES.routeHintLabels, lead.intent.routeHint)}`,
        lead.profile.route,
      ],
    },
    { heading: "6. Drie prioriteiten", lines: lead.profile.priorities.map((p, i) => `${i + 1}. ${p}`) },
    { heading: "7. Aanbevolen actie", lines: [lead.profile.action] },
    { heading: "8. Bron / UTM", lines: attributionLines(lead) },
    {
      heading: "9. Toestemming",
      lines: [
        "Privacytoestemming: ja",
        `Marketing-opt-in: ${lead.consent.marketingOptIn ? "ja" : "nee"}`,
        `Consentversie: ${lead.consent.version}`,
        `Tijdstip toestemming: ${lead.consent.timestamp}`,
        `Verzonden door generator: ${lead.submittedAt}`,
      ],
    },
    { heading: "10. Sessiereferentie", lines: [lead.sessionId] },
    { heading: "11. Boekings- / contactlink", lines: [`${lead.profile.bookingLabel}: ${lead.profile.bookingUrl}`] },
  ];

  if (BRAND_RULES.allowDiagnostics && (lead.answers || lead.scores)) {
    const lines: string[] = [];
    if (lead.scores) {
      lines.push(
        `Scores: ${Object.entries(lead.scores)
          .map(([k, v]) => `${k} ${v}/100`)
          .join(" · ")}`,
      );
    }
    if (lead.answers) {
      lines.push(
        `Antwoord-ID's: ${Object.entries(lead.answers)
          .map(([k, v]) => `${k}=${v}`)
          .join(" · ")}`,
      );
    }
    sections.push({ heading: "Intern diagnoseblok (indicatief, niet delen met de klant)", lines });
  }
  return sections;
}

export function buildInternalText(lead: Lead): string {
  const body = buildInternalSections(lead)
    .map((s) => [s.heading, ...s.lines].join("\n"))
    .join("\n\n");
  return `${body}\n\nBeantwoorden gaat rechtstreeks naar de invuller van de scan.\n`;
}

export function buildInternalHtml(lead: Lead): string {
  const sections = buildInternalSections(lead)
    .map(
      (s) =>
        `<h3 style="margin:20px 0 6px;font-size:14px">${escapeHtml(s.heading)}</h3>` +
        s.lines.map((l) => `<p style="margin:0 0 4px">${escapeHtml(l)}</p>`).join(""),
    )
    .join("");
  return `<!doctype html><html lang="nl"><body style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#111">${sections}<p style="margin-top:20px;color:#555">Beantwoorden gaat rechtstreeks naar de invuller van de scan.</p></body></html>`;
}

function firstName(name: string): string {
  return sanitizeHeaderValue(name).split(" ")[0] ?? "";
}

export function buildConfirmationText(lead: Lead): string {
  const c = BRAND_RULES.confirmation;
  const voornaam = firstName(lead.name);
  return [
    voornaam ? `Beste ${voornaam},` : "Goedendag,",
    "",
    c.intro,
    "",
    `Uw profiel: ${lead.profile.title}`,
    "",
    "Uw drie prioriteiten:",
    ...lead.profile.priorities.map((p, i) => `${i + 1}. ${p}`),
    "",
    `${c.actionHeading}:`,
    lead.profile.action,
    "",
    c.followUp,
    `${lead.profile.bookingLabel}: ${lead.profile.bookingUrl}`,
    "",
    c.disclaimer,
    "",
    ...c.signature,
    "",
    "—",
    `${c.footer} ${BRAND_RULES.privacyUrl}`,
  ].join("\n");
}

export function buildConfirmationHtml(lead: Lead): string {
  const c = BRAND_RULES.confirmation;
  const voornaam = firstName(lead.name);
  const p = (text: string, style = "margin:0 0 14px") => `<p style="${style}">${escapeHtml(text)}</p>`;
  const priorities = lead.profile.priorities.map((item) => `<li style="margin:0 0 6px">${escapeHtml(item)}</li>`).join("");
  return [
    `<!doctype html><html lang="nl"><body style="margin:0;padding:24px;background:#ffffff;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.6;color:#1a1a1a">`,
    `<div style="max-width:560px;margin:0 auto">`,
    p(voornaam ? `Beste ${voornaam},` : "Goedendag,"),
    p(c.intro),
    `<p style="margin:0 0 4px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#6b5a2e">Uw profiel</p>`,
    `<p style="margin:0 0 18px;font-size:20px"><strong>${escapeHtml(lead.profile.title)}</strong></p>`,
    `<p style="margin:0 0 6px"><strong>Uw drie prioriteiten</strong></p>`,
    `<ol style="margin:0 0 18px;padding-left:20px">${priorities}</ol>`,
    `<p style="margin:0 0 6px"><strong>${escapeHtml(c.actionHeading)}</strong></p>`,
    p(lead.profile.action, "margin:0 0 18px"),
    p(c.followUp),
    `<p style="margin:0 0 24px"><a href="${escapeHtml(lead.profile.bookingUrl)}" style="display:inline-block;padding:12px 20px;background:#1a1a1a;color:#ffffff;text-decoration:none;border-radius:6px;font-family:Arial,sans-serif;font-size:15px">${escapeHtml(lead.profile.bookingLabel)}</a></p>`,
    p(c.disclaimer, "margin:0 0 18px;font-size:14px;color:#555"),
    `<p style="margin:0 0 24px">${c.signature.map((line) => escapeHtml(line)).join("<br>")}</p>`,
    `<p style="margin:0;font-size:12px;color:#777">${escapeHtml(c.footer)} <a href="${escapeHtml(BRAND_RULES.privacyUrl)}" style="color:#777">${escapeHtml(BRAND_RULES.privacyUrl)}</a></p>`,
    `</div></body></html>`,
  ].join("");
}
