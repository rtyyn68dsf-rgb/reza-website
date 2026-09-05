"use client";

import { useState } from "react";
import { DumbbellIcon, EditPencilIcon, FootprintsIcon, MessageSquareIcon, UtensilsIcon } from "./Icons";
import { PhoneMockup } from "./PhoneMockup";
import { TrainingScreen } from "./screens/TrainingScreen";
import { WalkingScreen } from "./screens/WalkingScreen";
import { MealBriefingScreen } from "./screens/MealBriefingScreen";
import { MealCorrectionScreen } from "./screens/MealCorrectionScreen";
import { CoachFeedbackScreen } from "./screens/CoachFeedbackScreen";
import { cn } from "@/lib/cn";

type TabId = "training" | "wandelen" | "voeding" | "correctie" | "coach";

interface TabConfig {
  id: TabId;
  label: string;
  icon: typeof DumbbellIcon;
  badge: string;
  badgeType: "beta" | "concept";
  title: string;
  subtitle: string;
  bullets: string[];
  screen: React.ReactNode;
}

const TABS: TabConfig[] = [
  {
    id: "training",
    label: "1. Trainingen & PRs",
    icon: DumbbellIcon,
    badge: "Actueel in bèta",
    badgeType: "beta",
    title: "Exacte trainingsbelasting en progressieve opbouw",
    subtitle:
      "Vastleggen van sets, herhalingen, gewichten en RPE per oefening. Geen ingewikkelde schema’s, maar directe herleidbaarheid van krachtontwikkeling.",
    bullets: [
      "Automatische 1RM-schatting en volumeberekening per training.",
      "Directe detectie van persoonlijke records (PRs) zonder handmatige berekening.",
      "Herstelhistorie en periodisering direct inzichtelijk voor uw coach.",
    ],
    screen: <TrainingScreen />,
  },
  {
    id: "wandelen",
    label: "2. Wandelen & Beweging",
    icon: FootprintsIcon,
    badge: "Actueel in bèta / Native gepland",
    badgeType: "beta",
    title: "Dagelijkse activiteit zonder valse precisie",
    subtitle:
      "Houd gerichte wandelingen en duurtraining bij. Eerlijk over browsergrenzen en native mogelijkheden.",
    bullets: [
      "Actieve sessiemeting: tijdsduur, kilometers, stappenschatting en cadans.",
      "Eerlijke techniek: browser registreert actieve sessies; native achtergrondsensor-sync volgt per 1 januari 2027.",
      "Koppeling aan herstelscore en trainingsbelasting.",
    ],
    screen: <WalkingScreen />,
  },
  {
    id: "voeding",
    label: "3. Maaltijdbriefing",
    icon: UtensilsIcon,
    badge: "Vooruitblik • Conceptscherm",
    badgeType: "concept",
    title: "Voedingsfoto met indicatieve bandbreedte",
    subtitle:
      "Een foto van uw bord geeft inzicht in eiwit en energie, met zichtbare onzekerheidsmarges. Geen grammen tellen of obsessieve calorietracking.",
    bullets: [
      "Indicatieve schatting van calorieën en macronutriënten (±15% bandbreedte).",
      "Heldere onzekerheidsaanduiding: ondersteunend voor bewustwording, geen klinisch dieetadvies.",
      "Herkenning van maaltijdcomponenten met individuele betrouwbaarheidsscores.",
    ],
    screen: <MealBriefingScreen />,
  },
  {
    id: "correctie",
    label: "4. Portiecorrectie",
    icon: EditPencilIcon,
    badge: "Vooruitblik • Conceptscherm",
    badgeType: "concept",
    title: "Zelfcontrole en foutloze invoer",
    subtitle:
      "Pas herkenningsfouten, sauzen en afwijkende gewichten in twee seconden aan voordat uw coach meekijkt.",
    bullets: [
      "Eenvoudig handmatig corrigeren van porties en grammages.",
      "Toevoegen van onzichtbare ingrediënten zoals olijfolie of dressings.",
      "Contextstempels (thuis, kantoor, horeca) voor een eerlijk weekbeeld.",
    ],
    screen: <MealCorrectionScreen />,
  },
  {
    id: "coach",
    label: "5. 1-op-1 Begeleiding",
    icon: MessageSquareIcon,
    badge: "Actueel in bèta",
    badgeType: "beta",
    title: "Directe afstemming met uw coach",
    subtitle:
      "Uw coach kijkt met uw uitdrukkelijke toestemming mee en stuurt gericht bij op basis van feiten, niet op basis van aannames.",
    bullets: [
      "Transparant toestemmingsbeheer conform AVG Art. 9.",
      "Wederzijdse feedback over training, maaltijdbriefings en herstelritme.",
      "Strikte scheiding: interne coachnotities blijven privé; u ziet uitsluitend gerichte adviezen.",
    ],
    screen: <CoachFeedbackScreen />,
  },
];

export function InteractiveAppShowcase() {
  const [activeTabId, setActiveTabId] = useState<TabId>("training");
  const activeTab = TABS.find((t) => t.id === activeTabId) ?? TABS[0];

  return (
    <div className="space-y-8 w-full max-w-full overflow-hidden">
      {/* Tab Navigation Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={cn(
                "interactive-motion flex items-center gap-1.5 sm:gap-2 rounded-[var(--radius-control)] px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isActive
                  ? "bg-gold text-[#0B0C0E] font-semibold shadow-md"
                  : "border border-border bg-surface/80 text-muted-foreground hover:border-gold-hairline hover:text-foreground",
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage: Side by Side on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Feature Details & Bullets */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-left order-2 lg:order-1">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "px-2.5 py-0.5 sm:py-1 rounded text-[0.6875rem] font-semibold uppercase tracking-[0.12em] border",
                activeTab.badgeType === "beta"
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-300 border-amber-500/30",
              )}
            >
              {activeTab.badge}
            </span>
            <span className="text-xs text-muted-foreground">• Module {activeTab.label.split(".")[0]}</span>
          </div>

          <h2 className="!text-xl sm:!text-2xl lg:!text-3xl font-normal text-foreground leading-snug">
            {activeTab.title}
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {activeTab.subtitle}
          </p>

          <div className="hairline-fade" />

          <ul className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
            {activeTab.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 sm:pt-3 text-[11px] sm:text-xs text-subtle-foreground flex flex-wrap items-center gap-2">
            <span className="font-mono">GEPLANDE UITROL: 1 JANUARI 2027</span>
            <span>•</span>
            <span>BÈTA VOOR CLIËNTEN</span>
          </div>
        </div>

        {/* Right Column: High-fidelity Phone Mockup */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <PhoneMockup badge={activeTab.badge} badgeType={activeTab.badgeType}>
            {activeTab.screen}
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
}
