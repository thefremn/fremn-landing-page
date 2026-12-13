"use client";

import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardDescription } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Info } from "lucide-react";
import type { DemoSnapshot } from "@/lib/demo-fake-data";

type KpiGridProps = {
  snapshot: DemoSnapshot;
};

const KPI = [
  {
    key: "missedCallsAnsweredToday" as const,
    title: "Missed calls answered today",
    caption: "replied on WhatsApp in under 60 sec.",
    value: (s: DemoSnapshot) => s.missedCallsAnsweredToday,
    suffix: "",
    describe:
      "FREMN replies to every missed call on WhatsApp within about a minute.",
    tint: "bg-[#eff6ff] border-[#bfdbfe]/50 hover:border-[#2563eb]/50",
    text: "text-[#1d4ed8]",
  },
  {
    key: "revenueMade" as const,
    title: "Revenue made",
    caption: "₹500 per consultation",
    value: (s: DemoSnapshot) => s.appointmentsBookedThisWeek * 500,
    suffix: "",
    describe: "₹500 per consultation × appointments booked this week.",
    tint: "bg-[#f0fdf4] border-[#bbf7d0]/50 hover:border-[#16a34a]/50",
    text: "text-[#15803d]",
  },
  {
    key: "appointmentsBookedThisWeek" as const,
    title: "Appointments booked this week",
    caption: "by FREMN",
    value: (s: DemoSnapshot) => s.appointmentsBookedThisWeek,
    suffix: "",
    describe: "New appointment slots booked through WhatsApp conversations.",
    tint: "bg-[#f0fdf4] border-[#bbf7d0]/50 hover:border-[#16a34a]/50",
    text: "text-[#15803d]",
  },
  {
    key: "remindersSentThisWeek" as const,
    title: "Reminders sent this week",
    caption: "24 h / 2 h before appointments",
    value: (s: DemoSnapshot) => s.remindersSentThisWeek,
    suffix: "",
    describe: "Automated reminders sent ahead of upcoming appointments.",
    tint: "bg-[#faf5ff] border-[#e9d5ff]/50 hover:border-[#a855f7]/50",
    text: "text-[#7c3aed]",
  },
  {
    key: "patientsConfirmed" as const,
    title: "Patients confirmed",
    caption: "of reminders received a reply",
    value: (s: DemoSnapshot) => `${s.patientsConfirmed} of ${s.remindersSentThisWeek}`,
    suffix: "",
    describe: "Patients who confirmed, rescheduled, or did not respond.",
    tint: "bg-[#eff6ff] border-[#bfdbfe]/50 hover:border-[#2563eb]/50",
    text: "text-[#1d4ed8]",
  },
  {
    key: "cancelledSlotsRefilled" as const,
    title: "Cancelled slots refilled",
    caption: "from the waitlist this week",
    value: (s: DemoSnapshot) => s.cancelledSlotsRefilled,
    suffix: "",
    describe: "Freed slots offered to the next patient and booked automatically.",
    tint: "bg-[#fffbeb] border-[#fde68a]/50 hover:border-[#f59e0b]/50",
    text: "text-[#92400e]",
  },
];

export function KpiGrid({ snapshot }: KpiGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {KPI.map((item) => {
          const value = item.value(snapshot);
          return (
            <Card
              key={item.key}
              className={cn(
                "border-[#e5e7eb] shadow-sm transition-all duration-200 hover:shadow-md hover:border-[#2563eb]/40",
                item.tint,
              )}
            >
              <CardHeader className="pb-1">
                <CardTitle className={cn("text-xs font-semibold text-[#6b7280]", item.text)}>
                  {item.title}
                </CardTitle>
                {item.caption && (
                  <CardDescription className="text-[11px] text-[#6b7280]">
                    {item.caption}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="pt-1">
                <div className="flex flex-wrap items-center gap-1">
                  {item.key === "revenueMade" && (
                    <span className={item.text}>₹</span>
                  )}
                  <span className={cn("text-2xl font-bold text-[#111827]", item.text)}>
                    {value}{item.suffix}
                  </span>
                  {/* Popover (not tooltip) so it opens on tap as well as click. */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        aria-label={`What does ${item.title.toLowerCase()} mean?`}
                        className="ml-auto -my-2 -mr-2 inline-flex size-10 items-center justify-center touch-manipulation text-[#6b7280] hover:text-[#2563eb] focus-visible:ring-2 focus-visible:ring-[#2563eb]/50 rounded-full transition-colors"
                      >
                        <Info size={14} aria-hidden="true" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent side="top" className="w-64 max-w-[calc(100vw-2rem)] text-xs leading-relaxed">
                      {item.describe}
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>
          );
        })}
    </div>
  );
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
