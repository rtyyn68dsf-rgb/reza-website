import type { AvailabilitySlot, ClientLead, ServiceRequest } from "./types";

export const SYNTHETIC_SLOTS: readonly AvailabilitySlot[] = [
  {
    id: "SLOT-001",
    date: "2026-09-03",
    time: "10:00 - 10:45",
    startsAt: "2026-09-03T10:00:00Z",
    endsAt: "2026-09-03T10:45:00Z",
    coachName: "Roberto Djaló (Lead Performance Coach)",
    location: "REZA Private Studio Amsterdam",
  },
  {
    id: "SLOT-002",
    date: "2026-09-04",
    time: "14:00 - 14:45",
    startsAt: "2026-09-04T14:00:00Z",
    endsAt: "2026-09-04T14:45:00Z",
    coachName: "Roberto Djaló (Lead Performance Coach)",
    location: "REZA Private Studio Amsterdam",
  },
  {
    id: "SLOT-003",
    date: "2026-09-05",
    time: "16:30 - 17:15",
    startsAt: "2026-09-05T16:30:00Z",
    endsAt: "2026-09-05T17:15:00Z",
    coachName: "Roberto Djaló (Lead Performance Coach)",
    location: "Online Video Consultation (Veilig / Encrypted)",
  },
];

export const INITIAL_SYNTHETIC_LEADS: readonly ClientLead[] = [
  {
    id: "LEAD-8921",
    fullName: "Jan de Vries",
    email: "jan.devries@example.org",
    phone: "+31 6 12345678",
    source: "web",
    consent: {
      marketingOptIn: true,
      optedOut: false,
      capturedAt: "2026-09-01T08:30:00Z",
    },
    goal: "Opbouw van structurele kracht & optimalisatie van werk-energieniveau",
    intakeNotes: "Geen fysieke beperkingen, focus op 1-op-1 intensieve begeleiding.",
    status: "awaiting_slot",
    createdAt: "2026-09-01T08:30:00Z",
  },
  {
    id: "LEAD-8922",
    fullName: "Sophie van den Berg",
    email: "sophie.vandenberg@example.org",
    source: "whatsapp",
    consent: {
      marketingOptIn: true,
      optedOut: false,
      capturedAt: "2026-09-01T09:15:00Z",
    },
    goal: "Herstel na acute kniepijn en doktersbehandeling",
    intakeNotes: "⚠️ Bevat medische triggerwoorden: doorgestuurd naar specialist.",
    status: "escalated",
    createdAt: "2026-09-01T09:15:00Z",
  },
  {
    id: "LEAD-8923",
    fullName: "Marcus Mulder",
    email: "m.mulder@example.org",
    source: "email",
    consent: {
      marketingOptIn: false,
      optedOut: true,
      capturedAt: "2026-09-01T09:40:00Z",
    },
    goal: "Informatie over 1-op-2 duo-traject",
    status: "blocked_consent",
    createdAt: "2026-09-01T09:40:00Z",
  },
];

export const INITIAL_SYNTHETIC_SERVICES: readonly ServiceRequest[] = [
  {
    id: "SRV-401",
    requesterName: "Elena Rostova (Executive Client)",
    requesterEmail: "elena.r@example.org",
    description: "Periodieke biomechanische kracht- en vermogensmeting (VALD ForceDecks) inplannen.",
    category: "Performance Audit",
    urgency: "normal",
    status: "work_order_draft",
    workOrder: {
      id: "WB-2026-401",
      title: "VALD ForceDecks Biomechanische Audit & Analyse",
      category: "Performance Audit",
      urgency: "normal",
      assignedSpecialist: "Biomechanica Specialist / Roberto Djaló",
      estimatedDuration: "60 minuten",
      requiredEquipment: ["VALD ForceDecks FD4", "Dynamometer", "Hartslagvariabiliteitssensor"],
      deliverables: ["Vermogensprofiel PDF", "Kracht-symmetrie rapport", "Trainingsaanbevelingen"],
      draftCreatedAt: "2026-09-01T09:00:00Z",
    },
    proposedSlot: SYNTHETIC_SLOTS[0],
    createdAt: "2026-09-01T08:45:00Z",
  },
  {
    id: "SRV-402",
    requesterName: "Studio Beheer Amsterdam",
    requesterEmail: "beheer@rezahealthandperformance.nl",
    description: "Noodkalibratie van Keiser pneumatische pulley wegens drukafwijking.",
    category: "Apparatuur & Faciliteit",
    urgency: "high",
    status: "classified",
    createdAt: "2026-09-01T09:30:00Z",
  },
  {
    id: "SRV-403",
    requesterName: "Daan Kuipers",
    requesterEmail: "daan.k@example.org",
    description: "Vraag over aanpassing van voedingsschema en supplementen.",
    status: "awaiting_information",
    missingFields: ["Huidig doelstellingenprofiel", "Laatste 7 dagen logboek"],
    createdAt: "2026-09-01T09:50:00Z",
  },
];

export function containsMedicalText(body: string): boolean {
  return /diagnos|medicatie|medicijn|pijn|blessure|symptoom|behandeling|ziekte|arts|medisch|operatie|klacht|revalidatie|ontsteking/i.test(
    body
  );
}

export function containsSensitiveServiceText(description: string): boolean {
  return /pijn|medisch|diagnose|medicatie|symptoom|behandeling/i.test(description);
}
