"use client";

import React, { useState, useId } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LoadingState } from "@/components/ui/LoadingState";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import {
  type ServiceStatus,
  type ServiceUrgency,
  type WorkOrder,
  type AvailabilitySlot,
  type AuditEntry,
} from "@/lib/flows/types";
import {
  SYNTHETIC_SLOTS,
  containsSensitiveServiceText,
} from "@/lib/flows/fixtures";
import { cn } from "@/lib/cn";

export function ServiceFlowExperience() {
  const formId = useId();
  // Form State
  const [requesterName, setRequesterName] = useState("Elena Rostova (Executive Client)");
  const [requesterEmail, setRequesterEmail] = useState("elena.r@example.org");
  const [category, setCategory] = useState("Performance Audit");
  const [description, setDescription] = useState(
    "Periodieke biomechanische kracht- en vermogensmeting (VALD ForceDecks) inplannen inclusief asymmetrie-analyse."
  );
  const [urgency, setUrgency] = useState<ServiceUrgency>("normal");

  // Missing info fields state
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [missingInfoInput, setMissingInfoInput] = useState("");

  // Flow & Work Order State
  const [status, setStatus] = useState<ServiceStatus>("work_order_draft");
  const [proposedSlot, setProposedSlot] = useState<AvailabilitySlot | null>(SYNTHETIC_SLOTS[0]);
  const [workOrder, setWorkOrder] = useState<WorkOrder | null>({
    id: "WB-2026-401",
    title: "VALD ForceDecks Biomechanische Audit & Analyse",
    category: "Performance Audit",
    urgency: "normal",
    assignedSpecialist: "Biomechanica Specialist / Roberto Djaló",
    estimatedDuration: "60 minuten",
    requiredEquipment: ["VALD ForceDecks FD4", "Dynamometer", "Hartslagvariabiliteitssensor"],
    deliverables: ["Vermogensprofiel PDF", "Kracht-symmetrie rapport", "Trainingsaanbevelingen"],
    draftCreatedAt: "2026-09-01T09:00:00Z",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Audit Log State
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([
    {
      id: "AUD-201",
      timestamp: "09:00:01",
      action: "service.received",
      flow: "ServiceFlow",
      resourceId: "SRV-401",
      risk: "none",
      outcome: "accepted",
      details: "Serviceaanvraag geregistreerd: Performance Audit.",
    },
    {
      id: "AUD-202",
      timestamp: "09:00:02",
      action: "service.classified",
      flow: "ServiceFlow",
      resourceId: "SRV-401",
      risk: "none",
      outcome: "accepted",
      details: "Automatische classificatie voltooid: Categorie Performance Audit.",
    },
    {
      id: "AUD-203",
      timestamp: "09:00:03",
      action: "service.urgency_assessed",
      flow: "ServiceFlow",
      resourceId: "SRV-401",
      risk: "none",
      outcome: "accepted",
      details: "Urgentie beoordeeld als: normal (binnen 48 uur).",
    },
    {
      id: "AUD-204",
      timestamp: "09:00:04",
      action: "service.appointment_proposed",
      flow: "ServiceFlow",
      resourceId: "SRV-401",
      risk: "none",
      outcome: "accepted",
      details: "Afspraakvoorstel gekoppeld aan slot SLOT-001.",
    },
    {
      id: "AUD-205",
      timestamp: "09:00:05",
      action: "service.work_order_drafted",
      flow: "ServiceFlow",
      resourceId: "WB-2026-401",
      risk: "none",
      outcome: "accepted",
      details: "Conceptwerkbon WB-2026-401 gegenereerd. Wachten op menselijke goedkeuring.",
    },
  ]);

  const addAudit = (action: string, details: string, risk: AuditEntry["risk"] = "none", outcome: AuditEntry["outcome"] = "accepted") => {
    const entry: AuditEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString("nl-NL"),
      action,
      flow: "ServiceFlow",
      resourceId: workOrder?.id || "SRV-401",
      risk,
      outcome,
      details,
    };
    setAuditLog((prev) => [entry, ...prev]);
  };

  const handleDescriptionChange = (text: string) => {
    setDescription(text);
    if (containsSensitiveServiceText(text)) {
      setStatus("awaiting_confirmation");
      addAudit(
        "service.escalated",
        "Gevoelige/medische termen gedetecteerd in serviceaanvraag. Doorgestuurd voor verplichte handmatige review.",
        "medical",
        "rejected"
      );
    }
  };

  const handleUrgencyChange = (newUrgency: ServiceUrgency) => {
    setUrgency(newUrgency);
    if (workOrder) {
      setWorkOrder({ ...workOrder, urgency: newUrgency });
    }
    addAudit(
      "service.urgency_assessed",
      `Urgentiemarkering bijgewerkt naar: ${newUrgency}.`,
      newUrgency === "high" ? "operational" : "none",
      "accepted"
    );
  };

  const handleResolveMissingInfo = () => {
    if (!missingInfoInput.trim()) return;
    setMissingFields([]);
    setMissingInfoInput("");
    setStatus("appointment_proposed");
    setProposedSlot(SYNTHETIC_SLOTS[0]);
    addAudit(
      "service.info_received",
      `Ontbrekende informatie aangeleverd: "${missingInfoInput.trim()}". Afspraakvoorstel klaargezet.`,
      "none",
      "accepted"
    );
  };

  const handleGenerateWorkOrder = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const wbId = `WB-2026-${Math.floor(100 + Math.random() * 900)}`;
      const newWb: WorkOrder = {
        id: wbId,
        title: `${category} Serviceopdracht`,
        category,
        urgency,
        assignedSpecialist: "Biomechanica & Performance Team",
        estimatedDuration: urgency === "high" ? "45 minuten (Spoed)" : "60 minuten",
        requiredEquipment: ["Gekalibreerde meetsystemen", "Digitaal inspectieprotocol"],
        deliverables: ["Rapportage van uitgevoerde werkzaamheden", "Klantadviesdocument"],
        draftCreatedAt: new Date().toISOString(),
      };
      setWorkOrder(newWb);
      setStatus("work_order_draft");
      addAudit(
        "service.work_order_drafted",
        `Conceptwerkbon ${wbId} gegenereerd. Wacht op menselijke bevestiging.`,
        "none",
        "accepted"
      );
    }, 500);
  };

  const handleHumanConfirm = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStatus("confirmed");
      addAudit(
        "service.confirmed",
        `Menselijke bevestiging ontvangen: Werkbon ${workOrder?.id || "WB-2026-401"} definitief geaccordeerd.`,
        "none",
        "accepted"
      );
    }, 500);
  };

  const handleCancel = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStatus("cancelled");
      addAudit(
        "service.cancelled",
        `Serviceaanvraag en conceptwerkbon ${workOrder?.id || "WB-2026-401"} geannuleerd.`,
        "none",
        "rejected"
      );
    }, 400);
  };

  // State Simulation Handlers
  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const simulateEmptyState = () => {
    setWorkOrder(null);
    setProposedSlot(null);
    setStatus("received");
    addAudit("service.empty", "Geen actieve serviceorders in wachtrij.", "none", "accepted");
  };

  const simulateMissingInfo = () => {
    setMissingFields(["Voorkeurstijdvak van klant", "Serienummer/identificatie van meetapparatuur"]);
    setStatus("awaiting_information");
    addAudit(
      "service.info_requested",
      "Ontbrekende informatie gemarkeerd: Tijdvak en apparaatidentificatie vereist.",
      "operational",
      "rejected"
    );
  };

  const simulateHighUrgency = () => {
    handleUrgencyChange("high");
  };

  const simulateApprovalGate = () => {
    setStatus("awaiting_confirmation");
    addAudit(
      "service.approval_pending",
      "Goedkeuringsgate geactiveerd: human-in-the-loop verificatie vereist.",
      "none",
      "pending"
    );
  };

  const simulateError = () => {
    setErrorMessage("Synthetische backend-fout: ERP/Werkbonnenkoppeling niet bereikbaar (Simulatie Error 500).");
    setStatus("failed");
    addAudit("service.failed", "Systeemfout tijdens werkbon-generatie.", "operational", "failed");
  };

  const resetAll = () => {
    setRequesterName("Elena Rostova (Executive Client)");
    setRequesterEmail("elena.r@example.org");
    setCategory("Performance Audit");
    setDescription("Periodieke biomechanische kracht- en vermogensmeting (VALD ForceDecks) inplannen inclusief asymmetrie-analyse.");
    setUrgency("normal");
    setMissingFields([]);
    setProposedSlot(SYNTHETIC_SLOTS[0]);
    setWorkOrder({
      id: "WB-2026-401",
      title: "VALD ForceDecks Biomechanische Audit & Analyse",
      category: "Performance Audit",
      urgency: "normal",
      assignedSpecialist: "Biomechanica Specialist / Roberto Djaló",
      estimatedDuration: "60 minuten",
      requiredEquipment: ["VALD ForceDecks FD4", "Dynamometer", "Hartslagvariabiliteitssensor"],
      deliverables: ["Vermogensprofiel PDF", "Kracht-symmetrie rapport", "Trainingsaanbevelingen"],
      draftCreatedAt: new Date().toISOString(),
    });
    setIsLoading(false);
    setErrorMessage(null);
    setStatus("work_order_draft");
    setAuditLog([
      {
        id: "AUD-201",
        timestamp: new Date().toLocaleTimeString("nl-NL"),
        action: "service.reset",
        flow: "ServiceFlow",
        resourceId: "SRV-401",
        risk: "none",
        outcome: "accepted",
        details: "ServiceFlow gereset naar initiële staat.",
      },
    ]);
  };

  const getStatusBadge = () => {
    switch (status) {
      case "received":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-surface border border-border text-foreground">Ontvangen</span>;
      case "classified":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 border border-cyan-500/40 text-cyan-300">Geclassificeerd</span>;
      case "awaiting_information":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-500/10 border border-amber-500/40 text-amber-300">Info Vereist</span>;
      case "appointment_proposed":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-gold/10 border border-gold text-gold">Voorstel Klaar</span>;
      case "work_order_draft":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-purple-500/10 border border-purple-500/40 text-purple-300">Conceptwerkbon</span>;
      case "awaiting_confirmation":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-500/20 border border-amber-500 text-amber-200">Goedkeuring Nodig</span>;
      case "confirmed":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/40 text-emerald-400">Bevestigd & Akkoord</span>;
      case "cancelled":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-error/10 border border-error/40 text-error">Geannuleerd</span>;
      case "failed":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-error/20 border border-error text-error">Fout</span>;
    }
  };

  const getUrgencyBadge = (u: ServiceUrgency) => {
    switch (u) {
      case "low":
        return <span className="rounded px-2 py-0.5 text-xs font-medium bg-surface border border-border text-muted-foreground">Laag (Regulier)</span>;
      case "normal":
        return <span className="rounded px-2 py-0.5 text-xs font-medium bg-gold/10 border border-gold/40 text-gold">Normaal (48u)</span>;
      case "high":
        return <span className="rounded px-2 py-0.5 text-xs font-semibold bg-error/15 border border-error text-error animate-pulse">Hoog / Urgent (24u)</span>;
    }
  };

  const getNextAction = () => {
    switch (status) {
      case "received":
        return "Classificeer de aanvraag en beoordeel de urgentie.";
      case "awaiting_information":
        return "Vul de ontbrekende details aan om de conceptwerkbon op te kunnen stellen.";
      case "appointment_proposed":
        return "Genereer de conceptwerkbon voor specialistische review.";
      case "work_order_draft":
      case "awaiting_confirmation":
        return "Menselijke controle vereist: Controleer specificaties en klik op 'Bevestig & Accordeer Werkbon'.";
      case "confirmed":
        return "Geen openstaande acties — Serviceorder is definitief vastgelegd in het werkbonnenregister.";
      case "cancelled":
        return "Aanvraag is gearchiveerd. Geen verdere actie nodig.";
      case "failed":
        return "Verhelp de storing en probeer de actie opnieuw.";
      default:
        return "Wachten op operator...";
    }
  };

  return (
    <div className="space-y-8" data-testid="serviceflow-experience">
      {/* Prototype Disclaimer Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-gold/30 bg-gold/5 p-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
          <strong className="uppercase tracking-widest text-gold">Prototype / Demo</strong>
          <span className="text-muted-foreground">— Synthetische testomgeving. Geen echte werkbonnen, facturen of service-orders.</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-subtle-foreground font-mono">Governance: Human Approval Gate</span>
        </div>
      </div>

      {/* State Simulation Bar */}
      <div className="rounded border border-border bg-surface p-4" aria-label="Test scenario bediening">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Simuleer ServiceFlow States (Testbediening):
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Standaard Werkbon Flow
          </button>
          <button
            type="button"
            onClick={simulateLoading}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Loading
          </button>
          <button
            type="button"
            onClick={simulateEmptyState}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Lege Status (Empty)
          </button>
          <button
            type="button"
            onClick={simulateMissingInfo}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Info Vereist (Blocked)
          </button>
          <button
            type="button"
            onClick={simulateHighUrgency}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Hoge Urgentie
          </button>
          <button
            type="button"
            onClick={simulateApprovalGate}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Approval Gate
          </button>
          <button
            type="button"
            onClick={simulateError}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Fout (Error)
          </button>
        </div>
      </div>

      {/* Main Grid: Service Intake & Conceptwerkbon */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Service Request Form & Missing Info */}
        <div className="min-w-0 space-y-6">
          <Card className="p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-divider pb-4">
              <div>
                <Eyebrow>ServiceFlow UX</Eyebrow>
                <h3 className="text-lg font-medium text-foreground mt-1">1. Serviceaanvraag & Urgentiemarkering</h3>
              </div>
              <div>{getStatusBadge()}</div>
            </div>

            {/* Error State */}
            {errorMessage && (
              <ErrorState
                title="Systeemfout ServiceFlow"
                message={errorMessage}
                onRetry={() => {
                  setErrorMessage(null);
                  setStatus("work_order_draft");
                }}
              />
            )}

            {/* Form Fields */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-requester`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  Aanvrager / Cliënt
                </label>
                <input
                  id={`${formId}-requester`}
                  type="text"
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>

              <div>
                <label htmlFor={`${formId}-email`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  Contact E-mail
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  value={requesterEmail}
                  onChange={(e) => setRequesterEmail(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-category`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  Service Categorie
                </label>
                <select
                  id={`${formId}-category`}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                >
                  <option value="Performance Audit">Performance Audit & Metingen</option>
                  <option value="Apparatuur & Faciliteit">Apparatuur Kalibratie & Onderhoud</option>
                  <option value="Schema & Begeleiding">Periodieke Trajectevaluatie</option>
                  <option value="Voeding & Herstel">Maaltijdbriefing & Herstelconfiguratie</option>
                </select>
              </div>

              <div>
                <label htmlFor={`${formId}-urgency`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  Urgentiemarkering
                </label>
                <div className="flex items-center gap-2">
                  <select
                    id={`${formId}-urgency`}
                    value={urgency}
                    onChange={(e) => handleUrgencyChange(e.target.value as ServiceUrgency)}
                    className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                  >
                    <option value="low">Laag (Reguliere planning)</option>
                    <option value="normal">Normaal (Binnen 48 uur)</option>
                    <option value="high">Hoog / Urgent (Binnen 24 uur)</option>
                  </select>
                  <div className="shrink-0">{getUrgencyBadge(urgency)}</div>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor={`${formId}-description`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                Omschrijving van Servicebehoefte
              </label>
              <textarea
                id={`${formId}-description`}
                rows={3}
                value={description}
                onChange={(e) => handleDescriptionChange(e.target.value)}
                className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {/* Missing Information Banner */}
            {status === "awaiting_information" && missingFields.length > 0 && (
              <div className="rounded border border-amber-500/40 bg-amber-500/10 p-4 text-xs space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-medium">
                  <span>ℹ️</span>
                  <span>Ontbrekende Informatie Gedetecteerd</span>
                </div>
                <p className="text-amber-200/90 leading-relaxed">
                  Om de conceptwerkbon te voltooien zijn de volgende gegevens nodig:
                </p>
                <ul className="list-disc list-inside space-y-1 text-amber-200/90 pl-1 font-mono">
                  {missingFields.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Voer ontbrekende specificatie in..."
                    value={missingInfoInput}
                    onChange={(e) => setMissingInfoInput(e.target.value)}
                    className="flex-1 rounded border border-amber-500/40 bg-background px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-gold"
                  />
                  <Button variant="primary" size="md" onClick={handleResolveMissingInfo}>
                    Aanvullen
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Afspraakvoorstel Card */}
          {proposedSlot && (
            <Card className="p-5 space-y-3 border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-divider pb-2.5">
                <h4 className="text-sm font-medium text-foreground">Afspraakvoorstel voor Service-uitvoering</h4>
                <span className="text-xs font-mono text-gold">{proposedSlot.id}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Voorgesteld tijdvak: <strong>{proposedSlot.date}</strong> om <strong className="text-foreground">{proposedSlot.time}</strong>
              </p>
              <p className="text-xs text-subtle-foreground">
                Specialist: {proposedSlot.coachName} · Locatie: {proposedSlot.location}
              </p>
            </Card>
          )}
        </div>

        {/* Right Column: Conceptwerkbon & Human Confirmation */}
        <div className="min-w-0 space-y-6">
          {/* Conceptwerkbon Card */}
          <Card className="p-6 space-y-5 border border-gold/40 bg-surface relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-divider pb-3">
              <div>
                <Eyebrow>Document / Preview</Eyebrow>
                <h3 className="text-lg font-medium text-foreground mt-0.5">Conceptwerkbon (Draft Work Order)</h3>
              </div>
              {workOrder && (
                <span className="rounded bg-gold/10 px-2.5 py-1 text-xs font-mono text-gold border border-gold/30">
                  {workOrder.id}
                </span>
              )}
            </div>

            {isLoading ? (
              <LoadingState message="Werkbon en specificaties laden..." />
            ) : !workOrder ? (
              <EmptyState
                title="Geen Actieve Werkbon"
                message="Er is nog geen conceptwerkbon gegenereerd voor deze aanvraag."
                action={
                  <Button variant="primary" size="md" onClick={handleGenerateWorkOrder}>
                    Genereer Werkbon
                  </Button>
                }
              />
            ) : (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3 rounded bg-background p-3.5 border border-border">
                  <div>
                    <span className="text-muted-foreground block text-[0.7rem] uppercase">Titel</span>
                    <strong className="text-foreground text-xs font-medium">{workOrder.title}</strong>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[0.7rem] uppercase">Urgentie</span>
                    <span className="mt-0.5 inline-block">{getUrgencyBadge(workOrder.urgency)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[0.7rem] uppercase">Toegewezen Specialist</span>
                    <span className="text-foreground">{workOrder.assignedSpecialist}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[0.7rem] uppercase">Geschatte Duur</span>
                    <span className="text-gold font-mono">{workOrder.estimatedDuration}</span>
                  </div>
                </div>

                <div>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Benodigde Meetapparatuur & Tools:
                  </p>
                  <ul className="space-y-1 text-muted-foreground list-disc list-inside bg-background p-3 rounded border border-border">
                    {workOrder.requiredEquipment.map((eq) => (
                      <li key={eq} className="text-foreground">{eq}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Gedefinieerde Deliverables:
                  </p>
                  <ul className="space-y-1 text-muted-foreground list-disc list-inside bg-background p-3 rounded border border-border">
                    {workOrder.deliverables.map((del) => (
                      <li key={del} className="text-foreground">{del}</li>
                    ))}
                  </ul>
                </div>

                {/* Human Approval Gate Box */}
                <div className="rounded border border-gold/30 bg-gold/[0.04] p-4 space-y-3 pt-3">
                  <div className="flex items-center justify-between">
                    <strong className="text-xs text-gold uppercase tracking-wider">
                      Menselijke Goedkeuring (Approval Gate)
                    </strong>
                    {status === "confirmed" ? (
                      <span className="text-xs font-semibold text-emerald-400">✓ Geaccordeerd</span>
                    ) : status === "cancelled" ? (
                      <span className="text-xs font-semibold text-error">✕ Geannuleerd</span>
                    ) : (
                      <span className="text-xs font-semibold text-amber-300 animate-pulse">Wacht op akkoord</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    AI genereert uitsluitend het concept. Een bevoegde operator of specialist moet de specificaties expliciet accorderen voordat de werkbon definitief wordt doorgevoerd.
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {status !== "confirmed" && status !== "cancelled" ? (
                      <>
                        <Button
                          variant="primary"
                          size="md"
                          onClick={handleHumanConfirm}
                          disabled={status === "awaiting_information"}
                        >
                          Bevestig & Accordeer Werkbon
                        </Button>
                        <Button
                          variant="secondary"
                          size="md"
                          onClick={handleCancel}
                        >
                          Annuleer Aanvraag
                        </Button>
                      </>
                    ) : (
                      <Button variant="secondary" size="md" onClick={resetAll}>
                        Nieuwe Serviceaanvraag
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Next Action Card */}
          <Card className="p-5 border-l-4 border-l-gold bg-surface space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Volgende Operationele Actie
            </p>
            <p className="text-sm text-foreground font-medium">
              {getNextAction()}
            </p>
          </Card>

          {/* Audit Timeline */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-divider pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Audit-Tijdlijn (Service Ledger)
                </p>
                <p className="text-xs text-subtle-foreground mt-0.5">Vastgelegde processtappen</p>
              </div>
              <span className="text-xs font-mono text-gold">{auditLog.length} records</span>
            </div>

            <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1" tabIndex={0} aria-label="Service audit log scrollable region">
              {auditLog.map((log) => (
                <div
                  key={log.id}
                  className="rounded border border-border bg-background p-3 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-gold font-medium">{log.action}</span>
                    <span className="text-subtle-foreground font-mono">{log.timestamp}</span>
                  </div>
                  <p className="text-muted-foreground text-[0.8125rem]">{log.details}</p>
                  <div className="flex items-center justify-between text-[0.7rem] text-subtle-foreground pt-1 border-t border-divider/60">
                    <span>Resource: {log.resourceId}</span>
                    <span className={cn(
                      "font-semibold uppercase tracking-wider",
                      log.risk === "medical" ? "text-amber-400" : log.risk === "operational" ? "text-amber-300" : "text-emerald-400"
                    )}>
                      Risico: {log.risk} · {log.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
