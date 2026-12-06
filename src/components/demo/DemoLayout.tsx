"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MessageSquare,
  Timeline,
  BarChart,
  SlidersHorizontal,
  Clock,
  Copy,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { DemoHeader } from "./DemoHeader";
import { ConversationSimulator } from "./ConversationSimulator";
import { MissedCallTimeline } from "./MissedCallTimeline";
import { NoShowAnalytics } from "./NoShowAnalytics";
import { DemoControls } from "./DemoControls";
import { StaffTimeCard } from "./StaffTimeCard";
import { DemoFooterCta } from "./DemoFooterCta";
import type { Controls } from "@/lib/demo-model";
import type { SanitizedDemoParams, Tab } from "./types";
import {
  computeTimeline,
  computeKPIs,
  computeWeeklyRates,
  computeStaffTimeSaved,
  computeHighRiskPatients,
  simulateReminder,
} from "@/lib/demo-model";

const DEFAULT_CONTROLS: Controls = {
  appointmentValue: 600,
  currency: "₹",
  openingHour: 9,
  closingHour: 19,
  callsPerDay: 40,
  missedCallRate: 25,
  includeAfterHours: true,
  showStaffTimeSaved: true,
  minutesPerCall: 4,
  reminderTiming: "both",
};

const TABS: Tab[] = [
  { id: "conversation", label: "Live conversation", icon: <MessageSquare size={16} /> },
  { id: "timeline", label: "Missed call timeline", icon: <Timeline size={16} /> },
  { id: "no-shows", label: "No-show analytics", icon: <BarChart size={16} /> },
  { id: "controls", label: "Controls", icon: <SlidersHorizontal size={16} /> },
  { id: "staff", label: "Staff time saved", icon: <Clock size={16} /> },
];

export default function DemoLayout({
  doctor,
  clinic,
  city,
  phone,
  searchQuery,
}: SanitizedDemoParams & { city?: string; phone?: string; searchQuery: string }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const [activeTab, setActiveTab] = useState<"conversation" | "timeline" | "no-shows" | "controls" | "staff">("conversation");
  const [shareUrl, setShareUrl] = useState("");
  const [controls, setControls] = useState<Controls>(DEFAULT_CONTROLS);

  const model = useMemo(() => {
    const timeline = computeTimeline(clinic, controls);
    const kpis = computeKPIs(clinic, controls);
    const weekly = computeWeeklyRates(clinic, controls);
    const staff = computeStaffTimeSaved(controls);
    const highRisk = computeHighRiskPatients(clinic);
    const reminder = simulateReminder(clinic, controls.reminderTiming);
    return { timeline, kpis, weekly, staff, highRisk, reminder };
  }, [clinic, controls]);

  useEffect(() => {
    setShareUrl(`${window.location.origin}${pathname}?${searchQuery}`);
  }, [pathname, searchQuery]);

  const setControl = (key: keyof Controls, value: Controls[keyof Controls]) =>
    setControls((prev) => ({ ...prev, [key]: value }));

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#f9fafb]">
      <DemoHeader
        doctor={doctor}
        clinic={clinic}
        city={city ?? undefined}
        onShare={() => {
          navigator.clipboard.writeText(shareUrl);
        }}
        shareUrl={shareUrl}
      />

      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
        {/* sub-nav: sticky on desktop, scrollable tab bar on mobile */}
        <div
          className={cn(
            isMobile
              ? "overflow-x-auto pb-2 scrollbar-hide w-full"
              : "sticky top-4 z-20 bg-[#f9fafb]/90 backdrop-blur border-b border-[#e5e7eb]",
          )}
          role="navigation"
          aria-label="Demo sections"
        >
          <div className={cn(isMobile ? "gap-4 min-w-max flex" : "gap-8 flex flex-wrap")}>
            {TABS.map((tab) => {
              const pressed = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-pressed={pressed}
                  aria-selected={pressed}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors border",
                    pressed
                      ? "bg-[#2563eb] text-white border-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#111827] hover:bg-[#f9fafb]",
                    isMobile ? "whitespace-nowrap" : "px-6 py-3",
                  )}
                >
                  {tab.icon} <span className="ml-2">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Separator className="mb-8" />

        {activeTab === "conversation" && (
          <section>
            <ConversationSimulator
              doctor={doctor}
              clinic={clinic}
              phone={phone}
            />
          </section>
        )}
        {activeTab === "timeline" && (
          <section>
            <MissedCallTimeline timeline={model.timeline} clinic={clinic} />
          </section>
        )}
        {activeTab === "no-shows" && (
          <section>
            <NoShowAnalytics
              clinic={clinic}
              controls={controls}
              kpis={model.kpis}
              weekly={model.weekly}
              reminder={model.reminder}
              highRisk={model.highRisk}
            />
          </section>
        )}
        {activeTab === "controls" && (
          <section>
            <DemoControls
              controls={controls}
              onChange={setControl}
              kpis={model.kpis}
            />
          </section>
        )}
        {activeTab === "staff" && (
          <section>
            <StaffTimeCard staff={model.staff} show={controls.showStaffTimeSaved} />
          </section>
        )}
      </div>

      <DemoFooterCta clinic={clinic} shareUrl={shareUrl} />
    </main>
  );
}
