export type ClientLeadStatus =
  | "received"
  | "blocked_consent"
  | "escalated"
  | "awaiting_slot"
  | "booked"
  | "human_handoff"
  | "failed";

export interface LeadConsent {
  readonly marketingOptIn: boolean;
  readonly optedOut: boolean;
  readonly capturedAt: string;
}

export interface AvailabilitySlot {
  readonly id: string;
  readonly date: string;
  readonly time: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly coachName: string;
  readonly location: string;
}

export interface Appointment {
  readonly id: string;
  readonly leadId: string;
  readonly slotId: string;
  readonly slotDetails: AvailabilitySlot;
  readonly confirmedAt: string;
}

export interface ClientLead {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly phone?: string;
  readonly source: "web" | "whatsapp" | "email" | "test";
  readonly consent: LeadConsent;
  readonly goal: string;
  readonly intakeNotes?: string;
  readonly status: ClientLeadStatus;
  readonly appointment?: Appointment;
  readonly createdAt: string;
}

export type ServiceStatus =
  | "received"
  | "classified"
  | "awaiting_information"
  | "appointment_proposed"
  | "work_order_draft"
  | "awaiting_confirmation"
  | "confirmed"
  | "cancelled"
  | "failed";

export type ServiceUrgency = "low" | "normal" | "high";

export interface WorkOrder {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly urgency: ServiceUrgency;
  readonly assignedSpecialist: string;
  readonly estimatedDuration: string;
  readonly requiredEquipment: readonly string[];
  readonly deliverables: readonly string[];
  readonly draftCreatedAt: string;
}

export interface ServiceRequest {
  readonly id: string;
  readonly requesterName: string;
  readonly requesterEmail: string;
  readonly description: string;
  readonly category?: string;
  readonly urgency?: ServiceUrgency;
  readonly missingFields?: readonly string[];
  readonly proposedSlot?: AvailabilitySlot;
  readonly workOrder?: WorkOrder;
  readonly status: ServiceStatus;
  readonly createdAt: string;
}

export interface AuditEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly action: string;
  readonly flow: "ClientFlow" | "ServiceFlow";
  readonly resourceId: string;
  readonly risk: "none" | "medical" | "security" | "operational";
  readonly outcome: "accepted" | "rejected" | "failed" | "pending";
  readonly details: string;
}
