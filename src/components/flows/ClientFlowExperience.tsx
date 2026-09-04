"use client";

import React, { useState, useId } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LoadingState } from "@/components/ui/LoadingState";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import {
  type ClientLeadStatus,
  type AvailabilitySlot,
  type AuditEntry,
} from "@/lib/flows/types";
import {
  SYNTHETIC_SLOTS,
  containsMedicalText,
} from "@/lib/flows/fixtures";
import { cn } from "@/lib/cn";

export function ClientFlowExperience() {
  const formId = useId();
  // Form State
  const [fullName, setFullName] = useState("Jan de Vries");
  const [email, setEmail] = useState("jan.devries@example.org");
  const [channel, setChannel] = useState<"web" | "whatsapp" | "email">("web");
  const [goal, setGoal] = useState("Opbouw van structurele kracht & optimalisatie van energieniveau");
  const [notes, setNotes] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(true);
  const [optedOut, setOptedOut] = useState(false);

  // Flow State
  const [status, setStatus] = useState<ClientLeadStatus>("awaiting_slot");
  const [selectedSlotId, setSelectedSlotId] = useState<string>("SLOT-001");
  const [appointmentId, setAppointmentId] = useState<string | null>(null);
  const [slots, setSlots] = useState<readonly AvailabilitySlot[]>(SYNTHETIC_SLOTS);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Audit Log State
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([
    {
      id: "AUD-101",
      timestamp: "10:00:01",
      action: "clientflow.lead_received",
      flow: "ClientFlow",
      resourceId: "LEAD-SYNTH-01",
      risk: "none",
      outcome: "accepted",
      details: "Synthetische intake ontvangen via webkanaal.",
    },
    {
      id: "AUD-102",
      timestamp: "10:00:02",
      action: "clientflow.consent_granted",
      flow: "ClientFlow",
      resourceId: "LEAD-SYNTH-01",
      risk: "none",
      outcome: "accepted",
      details: "Expliciete toestemming voor communicatie vastgelegd.",
    },
    {
      id: "AUD-103",
      timestamp: "10:00:03",
      action: "clientflow.slots_offered",
      flow: "ClientFlow",
      resourceId: "LEAD-SYNTH-01",
      risk: "none",
      outcome: "accepted",
      details: "3 beschikbare kennismakingsmomenten getoond.",
    },
  ]);

  const addAudit = (action: string, details: string, risk: AuditEntry["risk"] = "none", outcome: AuditEntry["outcome"] = "accepted") => {
    const entry: AuditEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString("nl-NL"),
      action,
      flow: "ClientFlow",
      resourceId: appointmentId || "LEAD-SYNTH-01",
      risk,
      outcome,
      details,
    };
    setAuditLog((prev) => [entry, ...prev]);
  };

  const handleGoalOrNotesChange = (newGoal: string, newNotes: string) => {
    setGoal(newGoal);
    setNotes(newNotes);
    const combined = `${newGoal} ${newNotes}`;
    if (containsMedicalText(combined)) {
      setStatus("escalated");
      addAudit(
        "clientflow.medical_escalation",
        "Medische triggerwoorden gedetecteerd. Geëscaleerd naar coach zonder AI-diagnose.",
        "medical",
        "rejected"
      );
    } else if (status === "escalated") {
      setStatus("awaiting_slot");
      addAudit("clientflow.qualification_cleared", "Geen medische risico's aangetroffen. Intake goedgekeurd.");
    }
  };

  const handleConsentToggle = (checked: boolean) => {
    setMarketingConsent(checked);
    if (!checked) {
      setStatus("blocked_consent");
      addAudit("clientflow.consent_blocked", "Toestemming niet verleend. Flow geblokkeerd.", "security", "rejected");
    } else {
      if (status === "blocked_consent") {
        setStatus("awaiting_slot");
        addAudit("clientflow.consent_granted", "Toestemming hersteld. Momenten beschikbaar.");
      }
    }
  };

  const handleOptOutToggle = (checked: boolean) => {
    setOptedOut(checked);
    if (checked) {
      setStatus("blocked_consent");
      addAudit("clientflow.consent_revoked", "Prospect heeft zich expliciet afgemeld (opt-out).", "security", "rejected");
    } else {
      if (marketingConsent) {
        setStatus("awaiting_slot");
        addAudit("clientflow.consent_granted", "Opt-out ingetrokken.");
      }
    }
  };

  const handleBookSlot = () => {
    if (status === "blocked_consent") {
      setErrorMessage("Kan geen moment reserveren zonder geldige toestemming.");
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      const newAptId = `APT-${Math.floor(100000 + Math.random() * 900000)}`;
      setAppointmentId(newAptId);
      setStatus("booked");
      const chosen = slots.find((s) => s.id === selectedSlotId);
      addAudit(
        "clientflow.appointment_booked",
        `Kennismaking gereserveerd voor ${chosen?.date || "gekozen datum"} (${chosen?.time || "gekozen tijd"}) met ID ${newAptId}.`,
        "none",
        "accepted"
      );
    }, 500);
  };

  const handleHumanHandoff = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStatus("human_handoff");
      addAudit(
        "clientflow.human_takeover",
        "Prospect overgedragen aan menselijke coach voor persoonlijke intake en maatwerk.",
        "none",
        "accepted"
      );
    }, 400);
  };

  // State Simulation Handlers
  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const simulateEmptySlots = () => {
    setSlots([]);
    setStatus("awaiting_slot");
    addAudit("clientflow.slots_empty", "Geen beschikbare slots gevonden in gekozen tijdvak.", "operational", "rejected");
  };

  const simulateRestoreSlots = () => {
    setSlots(SYNTHETIC_SLOTS);
    setStatus("awaiting_slot");
    addAudit("clientflow.slots_offered", "Synthetische slots hersteld.");
  };

  const simulateConsentBlock = () => {
    setMarketingConsent(false);
    setStatus("blocked_consent");
    addAudit("clientflow.consent_blocked", "Simulatie: toestemming geblokkeerd.", "security", "rejected");
  };

  const simulateMedicalEscalation = () => {
    setNotes("Ervaar acute rugpijn na operatie en gebruik medicijnen.");
    setStatus("escalated");
    addAudit("clientflow.medical_escalation", "Simulatie: medische diagnose/klacht gedetecteerd.", "medical", "rejected");
  };

  const simulateError = () => {
    setErrorMessage("Synthetische connector-fout: Agenda-adapter reageerde niet (Simulatie Error 503).");
    setStatus("failed");
    addAudit("clientflow.connector_failed", "Connector gateway timeout (simulatie).", "operational", "failed");
  };

  const resetAll = () => {
    setFullName("Jan de Vries");
    setEmail("jan.devries@example.org");
    setGoal("Opbouw van structurele kracht & optimalisatie van energieniveau");
    setNotes("");
    setMarketingConsent(true);
    setOptedOut(false);
    setSlots(SYNTHETIC_SLOTS);
    setSelectedSlotId("SLOT-001");
    setAppointmentId(null);
    setIsLoading(false);
    setErrorMessage(null);
    setStatus("awaiting_slot");
    setAuditLog([
      {
        id: "AUD-101",
        timestamp: new Date().toLocaleTimeString("nl-NL"),
        action: "clientflow.reset",
        flow: "ClientFlow",
        resourceId: "LEAD-SYNTH-01",
        risk: "none",
        outcome: "accepted",
        details: "Flow gereset naar initiële staat.",
      },
    ]);
  };

  const getStatusBadge = () => {
    switch (status) {
      case "received":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-surface border border-border text-foreground">Ontvangen</span>;
      case "awaiting_slot":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-gold/10 border border-gold text-gold">Momenten Beschikbaar</span>;
      case "booked":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/40 text-emerald-400">Gereserveerd</span>;
      case "human_handoff":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-blue-500/10 border border-blue-500/40 text-blue-400">Menselijke Handoff</span>;
      case "blocked_consent":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-error/10 border border-error/40 text-error">Toestemming Geblokkeerd</span>;
      case "escalated":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-500/10 border border-amber-500/40 text-amber-300">Veilig Geëscaleerd</span>;
      case "failed":
        return <span className="rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-error/20 border border-error text-error">Systeemfout</span>;
    }
  };

  const getNextAction = () => {
    switch (status) {
      case "awaiting_slot":
        return "Selecteer een kennismakingsmoment of kies voor directe menselijke handoff.";
      case "booked":
        return "Geen actie vereist — synthetische kennismakingsbevestiging is geregistreerd in de audit-ledger.";
      case "human_handoff":
        return "Coach Roberto ontvangt de briefing in het Jarvis Atelier voor persoonlijke opvolging.";
      case "blocked_consent":
        return "Vink toestemming voor communicatie aan om beschikbare kennismakingsmomenten te ontgrendelen.";
      case "escalated":
        return "Medische context gedetecteerd: intake wordt zonder AI-diagnose handmatig beoordeeld door een gekwalificeerde coach.";
      case "failed":
        return "Herstel de verbinding of klik op 'Probeer opnieuw' om de flow te hervatten.";
      default:
        return "Wachten op gebruikersinteractie.";
    }
  };

  return (
    <div className="space-y-8" data-testid="clientflow-experience">
      {/* Prototype Disclaimer Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-gold/30 bg-gold/5 p-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
          <strong className="uppercase tracking-widest text-gold">Prototype / Demo</strong>
          <span className="text-muted-foreground">— Synthetische testomgeving. Geen echte boekingen, berichten of medische adviezen.</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-subtle-foreground font-mono">Veiligheidsniveau: Strict Non-Medical</span>
        </div>
      </div>

      {/* State Simulation Bar */}
      <div className="rounded border border-border bg-surface p-4" aria-label="Test scenario bediening">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Simuleer Flow States (Testbediening):
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Standaard Flow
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
            onClick={slots.length ? simulateEmptySlots : simulateRestoreSlots}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            {slots.length ? "Simuleer Lege Agenda (Empty)" : "Herstel Agenda Slots"}
          </button>
          <button
            type="button"
            onClick={simulateConsentBlock}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Consent Blokkade
          </button>
          <button
            type="button"
            onClick={simulateMedicalEscalation}
            className="rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-gold hover:text-gold transition-colors focus-visible:ring-1 focus-visible:ring-gold"
          >
            Simuleer Medische Escalatie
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

      {/* Main Grid: Flow Form & Interactive UI */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Intake & Actions */}
        <div className="min-w-0 space-y-6">
          <Card className="p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-divider pb-4">
              <div>
                <Eyebrow>ClientFlow UX</Eyebrow>
                <h3 className="text-lg font-medium text-foreground mt-1">1. Lead Ontvangst & Veilige Kwalificatie</h3>
              </div>
              <div>{getStatusBadge()}</div>
            </div>

            {/* Error State Banner */}
            {errorMessage && (
              <ErrorState
                title="Verwerkingsfout"
                message={errorMessage}
                onRetry={() => {
                  setErrorMessage(null);
                  setStatus("awaiting_slot");
                }}
              />
            )}

            {/* Form Fields */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-name`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  Naam Aanvrager
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>

              <div>
                <label htmlFor={`${formId}-email`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                  E-mailadres
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>
            </div>

            <div>
              <label htmlFor={`${formId}-channel`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                Inkomend Kanaal
              </label>
              <select
                id={`${formId}-channel`}
                value={channel}
                onChange={(e) => setChannel(e.target.value as "web" | "whatsapp" | "email")}
                className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              >
                <option value="web">Website Intakeformulier (Direct)</option>
                <option value="whatsapp">WhatsApp Business Bridge</option>
                <option value="email">E-mail Intake Desk</option>
              </select>
            </div>

            <div>
              <label htmlFor={`${formId}-goal`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                Doelstelling (Kwalificatie)
              </label>
              <input
                id={`${formId}-goal`}
                type="text"
                value={goal}
                onChange={(e) => handleGoalOrNotesChange(e.target.value, notes)}
                className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor={`${formId}-notes`} className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Toelichting / Opmerkingen
                </label>
                <span className="text-xs text-subtle-foreground">Veiligheidsfilter actief</span>
              </div>
              <textarea
                id={`${formId}-notes`}
                rows={2}
                value={notes}
                placeholder="Bijv. voorkeur voor ochtenden, trainingsachtergrond... (typ 'pijn' of 'medicijn' om medische escalatie te testen)"
                onChange={(e) => handleGoalOrNotesChange(goal, e.target.value)}
                className="w-full rounded border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {/* Medical Screening Indicator */}
            {status === "escalated" && (
              <div className="rounded border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200">
                <div className="flex items-start gap-2.5">
                  <span className="text-amber-400 font-bold text-base leading-none">🛡️</span>
                  <div>
                    <strong className="font-medium text-amber-300">Veiligheidsescalatie: Medische Termen Gedetecteerd</strong>
                    <p className="mt-1 text-amber-200/90 leading-relaxed">
                      REZA AI Solutions geeft <strong>nooit</strong> medische diagnoses of behandelbeoordelingen. Deze aanvraag wordt rechtstreeks gerouteerd naar coach Roberto voor een veilige, handmatige screening conform de medische richtlijnen.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Consent Controls */}
            <div className="space-y-3 rounded border border-border bg-surface-tint p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                GDPR & Toestemmingsbeheer (Consent Status)
              </p>
              
              <label className="flex items-start gap-3 cursor-pointer text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => handleConsentToggle(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border text-gold focus:ring-gold bg-background"
                />
                <span>
                  <strong className="text-foreground">Expliciete toestemming verleend:</strong> Aanvrager geeft akkoord voor proactief contact over de kennismaking en trainingsplanning.
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={optedOut}
                  onChange={(e) => handleOptOutToggle(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border text-gold focus:ring-gold bg-background"
                />
                <span>
                  <strong className="text-foreground">Opt-out / Intrekking:</strong> Prospect heeft zich afgemeld voor verdere geautomatiseerde communicatie.
                </span>
              </label>
            </div>
          </Card>

          {/* Slots & Booking Card */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-divider pb-3">
              <h3 className="text-lg font-medium text-foreground">2. Beschikbare Kennismakingsmomenten</h3>
              <span className="text-xs text-subtle-foreground font-mono">{slots.length} momenten beschikbaar</span>
            </div>

            {isLoading ? (
              <LoadingState message="Agenda-slots ophalen en synchroniseren..." />
            ) : status === "blocked_consent" ? (
              <div className="rounded border border-error/30 bg-error/5 p-6 text-center">
                <p className="text-sm font-medium text-error">Toestemming Geblokkeerd (Blocked Consent)</p>
                <p className="mt-1 text-xs text-muted-foreground max-w-md mx-auto">
                  Er kunnen geen agenda-momenten worden aangeboden zolang er geen geldige toestemming is vastgelegd. Herstel toestemming hierboven om verder te gaan.
                </p>
              </div>
            ) : slots.length === 0 ? (
              <EmptyState
                title="Geen Beschikbare Momenten"
                message="Er zijn op dit moment geen openbare slots beschikbaar. U kunt direct een menselijke handoff aanvragen."
                action={
                  <Button variant="secondary" size="md" onClick={handleHumanHandoff}>
                    Vraag Menselijke Handoff Aan
                  </Button>
                }
              />
            ) : status === "booked" ? (
              <div className="rounded border border-emerald-500/40 bg-emerald-500/10 p-6 text-center space-y-3">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-lg font-bold">
                  ✓
                </div>
                <h4 className="text-base font-medium text-emerald-300">Kennismaking Succesvol Gereserveerd</h4>
                <p className="text-xs text-emerald-200/80 font-mono">
                  Boekings-ID: <strong>{appointmentId}</strong> · Lead: {fullName}
                </p>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  Een synthetische bevestiging is verwerkt. In een live omgeving ontvangt u een kalenderuitnodiging en SMS-herinnering.
                </p>
                <div className="pt-2">
                  <Button variant="secondary" size="md" onClick={resetAll}>
                    Nieuwe Intake Starten
                  </Button>
                </div>
              </div>
            ) : status === "human_handoff" ? (
              <div className="rounded border border-blue-500/40 bg-blue-500/10 p-6 text-center space-y-3">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 text-lg font-bold">
                  👤
                </div>
                <h4 className="text-base font-medium text-blue-300">Menselijke Handoff Actief</h4>
                <p className="text-xs text-blue-200/90 max-w-md mx-auto">
                  De intake van <strong>{fullName}</strong> is succesvol doorgezet naar de persoonlijke werklijst van coach Roberto in het Jarvis Atelier.
                </p>
                <div className="pt-2">
                  <Button variant="secondary" size="md" onClick={resetAll}>
                    Terug naar Intake
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <fieldset>
                  <legend className="sr-only">Kies een beschikbaar kennismakingsmoment</legend>
                  <div className="grid gap-3" role="radiogroup" aria-label="Kennismakingsmomenten">
                    {slots.map((slot) => {
                      const isSelected = selectedSlotId === slot.id;
                      return (
                        <label
                          key={slot.id}
                          className={cn(
                            "flex items-center justify-between rounded border p-4 cursor-pointer transition-all duration-150",
                            isSelected
                              ? "border-gold bg-gold/[0.08] ring-1 ring-gold"
                              : "border-border bg-surface hover:border-gold/50"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="slot-selection"
                              value={slot.id}
                              checked={isSelected}
                              onChange={() => setSelectedSlotId(slot.id)}
                              className="h-4 w-4 border-border text-gold focus:ring-gold bg-background"
                            />
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {slot.date} · <span className="text-gold font-semibold">{slot.time}</span>
                              </p>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {slot.coachName} — <span className="text-subtle-foreground">{slot.location}</span>
                              </p>
                            </div>
                          </div>
                          <span className="text-xs text-subtle-foreground font-mono hidden sm:inline">
                            {slot.id}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-divider">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleBookSlot}
                    disabled={slots.length === 0}
                  >
                    Boek Kennismaking (Direct)
                  </Button>

                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleHumanHandoff}
                  >
                    Vraag Menselijke Handoff Aan
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Audit Timeline & State Diagnostics */}
        <div className="min-w-0 space-y-6">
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
                  Audit-Tijdlijn (Chronologisch Ledger)
                </p>
                <p className="text-xs text-subtle-foreground mt-0.5">Onweerlegbare gebeurtenissenlog</p>
              </div>
              <span className="text-xs font-mono text-gold">{auditLog.length} records</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1" tabIndex={0} aria-label="Audit log scrollable region">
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
                      log.risk === "medical" ? "text-amber-400" : log.risk === "security" ? "text-error" : "text-emerald-400"
                    )}>
                      Risico: {log.risk} · {log.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Safety Notice */}
          <PrivacyNotice message="Privacy & Veiligheid: REZA AI Solutions verwerkt uitsluitend operationele intakegegevens conform AVG/GDPR. Medische diagnoses en klinische evaluaties zijn strikt uitgesloten van AI-verwerking." />
        </div>
      </div>
    </div>
  );
}
