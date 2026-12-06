"use client";

import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs";
import { TabsTrigger } from "@/components/ui/tabs";
import { TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

type ReminderTabsProps = {
  reminderTiming: "24h" | "2h" | "both";
  onReminderTimingChange: (value: string) => void;
};

const OPTIONS: Array<{
  value: "24h" | "2h" | "both";
  label: string;
}> = [
  { value: "24h", label: "24 hrs before" },
  { value: "2h", label: "2 hrs before" },
  { value: "both", label: "Both" },
];

export function ReminderTabs({
  reminderTiming,
  onReminderTimingChange,
}: ReminderTabsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden border-b border-[#e5e7eb] pb-2 mb-3">
        <h2 className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-1">
          Reminder timing
        </h2>
        <p className="text-[11px] text-[#6b7280]">
          Switch when reminders go out. Numbers are illustrative.
        </p>
      </div>
      <Tabs
        value={reminderTiming}
        onValueChange={onReminderTimingChange}
        className="w-full"
      >
        <TabsList>
          {OPTIONS.map((opt) => (
            <TabsTrigger
              key={opt.value}
              value={opt.value}
              className="text-sm font-medium whitespace-nowrap"
            >
              {opt.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="24h" className="pt-3">
          <p className="text-xs text-[#6b7280]">
            Reminders sent 24 hours before each appointment.
          </p>
        </TabsContent>
        <TabsContent value="2h" className="pt-3">
          <p className="text-xs text-[#6b7280]">
            Reminders sent 2 hours before each appointment.
          </p>
        </TabsContent>
        <TabsContent value="both" className="pt-3">
          <p className="text-xs text-[#6b7280]">
            Reminders sent both 24 hours and 2 hours before each appointment.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
