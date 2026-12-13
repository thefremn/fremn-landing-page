"use client";

import { useMemo, useState } from "react";
import { ChatPhone } from "@/sections/howItWorks/ChatPhone";
import { demoChatScripts, getDemoChatScript } from "@/sections/howItWorks/chatScripts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { generateDemoSnapshot } from "@/lib/demo-fake-data";
import { KpiGrid } from "./KpiGrid";
import { ReminderTabs } from "./ReminderTabs";
import { CallLogCard } from "./CallLogCard";
import { AppointmentsCard } from "./AppointmentsCard";
import type { DemoSnapshot } from "@/lib/demo-fake-data";
import { cn } from "@/lib/utils";

type DemoPanelsProps = {
  doctor: string;
  clinic: string;
  city?: string;
  phone?: string;
};

const DEFAULT_REMINDER_TIMING: "24h" | "2h" | "both" = "both";

export function DemoPanels({
  doctor,
  clinic,
  city,
  phone,
}: DemoPanelsProps) {
  const [reminderTiming, setReminderTiming] = useState<"24h" | "2h" | "both">(
    DEFAULT_REMINDER_TIMING,
  );
  const [activeScenario, setActiveScenario] = useState<string>(
    demoChatScripts[0].id,
  );

  const script = getDemoChatScript(activeScenario) ?? demoChatScripts[0];

  const snapshot: DemoSnapshot = useMemo(
    () =>
      generateDemoSnapshot({
        clinic,
        doctor,
        city,
        phone,
        reminderTiming,
      }),
    [clinic, doctor, city, phone, reminderTiming],
  );

  return (
    <div className="flex flex-col gap-6 min-w-0">
      {/* Top row: Phone on left, scenario buttons on right */}
      <div className="flex flex-col lg:flex-row gap-6 min-w-0">
        {/* Phone card — full height */}
        <Card className="flex-1 flex flex-col min-w-0 overflow-hidden shadow-lg">
          <CardContent className="p-0 flex-1 flex items-center justify-center py-4 sm:py-6 lg:min-h-[600px]">
            <ChatPhone
              script={script}
              clinicName={clinic}
              doctorName={doctor}
              phone={phone ?? ""}
              size="lg"
            />
          </CardContent>
        </Card>

        {/* Scenario buttons — right side of the phone */}
        <div
          className={cn(
            "flex flex-col gap-2 w-full min-w-0 lg:w-auto flex-shrink-0 lg:min-w-[200px]",
          )}
        >
          <div className="overflow-hidden border-b border-[#e5e7eb] pb-1 mb-3">
            <p className="text-[11px] font-semibold text-[#6b7280] uppercase tracking-wider">
              Conversation type
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-col lg:gap-1">
            {demoChatScripts.map((s) => {
              const pressed = activeScenario === s.id;
              return (
                <Button
                  key={s.id}
                  onClick={() => setActiveScenario(s.id)}
                  variant={pressed ? "default" : "outline"}
                  aria-pressed={pressed}
                  className="h-auto min-h-11 whitespace-normal text-sm font-medium text-left justify-start touch-manipulation lg:min-h-9"
                >
                  {s.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dashboard section: What your team sees */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="overflow-hidden border-b border-[#e5e7eb] pb-2 mb-3">
          <h2 className="text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1">
            What your team sees
          </h2>
          <p className="text-[11px] text-[#4b5563]">
            Dashboard glimpse of what FREMN does for this clinic.
          </p>
        </div>

        <KpiGrid snapshot={snapshot} />

        <ReminderTabs
          reminderTiming={reminderTiming}
          onReminderTimingChange={(v) =>
            setReminderTiming(v as "24h" | "2h" | "both")
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          <CallLogCard callLog={snapshot.callLog} className="flex-1 min-w-0" />
          <div className="flex flex-col gap-4 flex-1 min-w-0">
            <AppointmentsCard appointments={snapshot.appointments} className="flex-1 min-w-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
