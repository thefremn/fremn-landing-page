"use client";

import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { AppointmentEntry } from "@/lib/demo-fake-data";

type AppointmentsCardProps = {
  appointments: AppointmentEntry[];
  className?: string;
};

function statusBadge(status: AppointmentEntry["status"]) {
  const base = "shrink-0 whitespace-nowrap text-[10px] border border-[1px] rounded-md px-2 py-0.5";
  switch (status) {
    case "Confirmed":
      return (
        <Badge
          className={`${base} bg-[#16a34a]/10 text-[#15803d] border-[#16a34a]/20`}
        >
          Confirmed
        </Badge>
      );
    case "Reminder sent":
      return (
        <Badge
          className={`${base} bg-[#2563eb]/10 text-[#1d4ed8] border-[#2563eb]/20`}
        >
          Reminder sent
        </Badge>
      );
    case "Awaiting reply":
      return (
        <Badge
          className={`${base} bg-[#f59e0b]/10 text-[#92400e] border-[#f59e0b]/20`}
        >
          Awaiting reply
        </Badge>
      );
    case "Refilled from waitlist":
      return (
        <Badge
          className={`${base} bg-[#16a34a]/10 text-[#15803d] border-[#16a34a]/20`}
        >
          Refilled from waitlist
        </Badge>
      );
  }
}

export function AppointmentsCard({ appointments, className }: AppointmentsCardProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="overflow-hidden border-b border-[#e5e7eb] pb-2 mb-3">
        <h2 className="text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1">
          Today’s appointments
        </h2>
        <p className="text-[11px] text-[#4b5563]">
          Upcoming slots and their reminder status.
        </p>
      </div>
      <ScrollArea className="h-[320px] rounded-lg border border-[#e5e7eb]">
        <ul className="divide-y divide-[#e5e7eb]">
          {appointments.map((ap, i) => (
            <li
              key={i}
              className="p-3 text-sm transition-colors duration-150 hover:bg-[#eff6ff]/50 hover:border-[#2563eb]/20 cursor-pointer border rounded-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-medium text-[#111827]">{ap.time}</span>
                  <span className="truncate text-xs text-[#6b7280]">{ap.name}</span>
                </div>
                {statusBadge(ap.status)}
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
