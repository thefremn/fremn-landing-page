"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { CallEntry } from "@/lib/demo-fake-data";
import { cn } from "@/lib/utils";

type CallLogCardProps = {
  callLog: CallEntry[];
  className?: string;
};

const BADGE_BASE =
  "whitespace-nowrap shrink-0 text-[11px] font-medium rounded-md border px-2 py-0.5";

const STATUS_STYLES: Record<string, string> = {
  "Whatsapp sent": "bg-[#eff6ff] text-[#1d4ed8] border-[#2563eb]/20",
  "need callback": "bg-[#fee2e2] text-[#991b1b] border-[#fca5a5]/20",
  booked: "bg-[#f0fdf4] text-[#15803d] border-[#16a34a]/20",
};

export function CallLogCard({ callLog, className }: CallLogCardProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="border-b border-[#e5e7eb] pb-2 mb-3">
        <h2 className="text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1">
          Call log, today
        </h2>
        <p className="text-[11px] text-[#4b5563]">
          Inbound calls handled by FREMN today (IST).
        </p>
      </div>

      <ScrollArea className="h-[320px] rounded-lg border border-[#e5e7eb]">
        <Table className="min-w-full" aria-label="Call log for today">
          <TableCaption className="mt-0 mb-2 text-left text-[11px] text-[#4b5563]">
            Today’s calls: time, caller, and status.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20 whitespace-nowrap">Time</TableHead>
              <TableHead className="w-40 whitespace-nowrap">Caller</TableHead>
              <TableHead className="whitespace-nowrap">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {callLog.map((row, i) => (
              <TableRow
                key={i}
                className="transition-colors duration-150 hover:bg-[#eff6ff]/50 hover:border-[#2563eb]/20"
              >
                <TableCell className="whitespace-nowrap font-mono text-xs text-[#6b7280]">
                  {row.time}
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-[#111827]">
                  {row.caller}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      BADGE_BASE,
                      STATUS_STYLES[row.status] ?? STATUS_STYLES["booked"],
                    )}
                  >
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
