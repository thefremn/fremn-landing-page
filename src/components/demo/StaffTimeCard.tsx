"use client";

import { Clock, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";

type StaffTimeCardProps = {
  staff: { callsHandledPerWeek: number; hoursSavedPerWeek: number };
  show: boolean;
};

export function StaffTimeCard({ staff, show }: StaffTimeCardProps) {
  if (!show) return null;

  return (
    <Card className="border-[#2563eb]/20 bg-[#eff6ff]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock size={16} aria-hidden="true" />
          Staff time saved
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-3xl text-[#2563eb]">
            {staff.hoursSavedPerWeek}
          </span>
          <span className="text-sm text-[#6b7280]">hrs / week</span>
        </div>
        <p className="text-xs text-[#6b7280] mt-2">
          {staff.callsHandledPerWeek} calls handled per week at ~4 min each —
          your front desk gets that time back for patients in the clinic.
        </p>
        <div className="mt-4 h-2 w-full rounded-full border border-[#e5e7eb] bg-[#dbeafe]">
          <div
            className="h-full rounded-full bg-[#2563eb]"
            style={{ width: Math.min(100, (staff.hoursSavedPerWeek / 20) * 100) + "%" }}
            role="progressbar"
            aria-valuenow={staff.hoursSavedPerWeek}
            aria-valuemin={0}
            aria-valuemax={20}
            aria-label="Staff hours saved per week"
          />
        </div>
      </CardContent>
    </Card>
  );
}
