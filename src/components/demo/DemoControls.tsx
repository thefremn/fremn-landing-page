"use client";

import { useCallback } from "react";
import { DollarSign } from "lucide-react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import type { Controls } from "@/lib/demo-model";

type DemoControlsProps = {
  controls: Controls;
  onChange: (key: keyof Controls, value: Controls[keyof Controls]) => void;
  kpis: {
    noShowRateBefore: number;
    noShowRateAfter: number;
    appointmentsRecovered: number;
    revenueRecovered: number;
  };
};

const CURRENCY_OPTIONS = [
  { value: "₹", label: "Indian Rupee (₹)" },
  { value: "$", label: "US Dollar ($)" },
  { value: "£", label: "British Pound (£)" },
];

const currencySymbol = (value: string) => {
  switch (value) {
    case "$":
      return <DollarSign size={14} aria-hidden="true" />;
    case "£":
      return <span aria-hidden="true">£</span>;
    default:
      return <span aria-hidden="true">₹</span>;
  }
};

export function DemoControls({
  controls,
  onChange,
  kpis,
}: DemoControlsProps) {
  const set = useCallback(
    (key: keyof Controls) => (value: Controls[keyof Controls]) =>
      onChange(key, value),
    [onChange],
  );

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle>Interactive controls</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-6 p-6">
            <Separator />

            {/* Average appointment value + currency */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="appointment-value">Average appointment value</Label>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-[#111827]">
                    {controls.currency}{controls.appointmentValue}
                  </span>
                  <span className="text-xs text-[#6b7280]">per appointment</span>
                </div>
                <Slider
                  id="appointment-value"
                  value={[controls.appointmentValue]}
                  onValueChange={(v) => set("appointmentValue")(Array.isArray(v) ? v[0] : v)}
                  min={300}
                  max={2000}
                  step={50}
                  aria-label="Average appointment value"
                />
              </div>
              <div className="space-y-2 flex flex-col justify-between">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={controls.currency}
                  onValueChange={set("currency")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select currency">
                      {currencySymbol(controls.currency)} {controls.currency}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCY_OPTIONS.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        <div className="flex items-center gap-2">
                          {c.value === "$" && <DollarSign size={14} aria-hidden="true" />}
                          {c.value === "£" && <span aria-hidden="true">£</span>}
                          {c.value === "₹" && <span aria-hidden="true">₹</span>}
                          {c.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            {/* Clinic hours */}
            <div className="space-y-2">
              <Label className="flex justify-between">
                <span>Clinic opening hours</span>
                <span className="text-xs text-[#6b7280]">
                  {controls.openingHour}:00 – {controls.closingHour}:00
                </span>
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="opening-hour">Open at</Label>
                  <Slider
                    id="opening-hour"
                    value={[controls.openingHour]}
                    onValueChange={(v) => set("openingHour")(Array.isArray(v) ? v[0] : v)}
                    min={6}
                    max={20}
                    step={1}
                    aria-label="Clinic opening hour"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="closing-hour">Close at</Label>
                  <Slider
                    id="closing-hour"
                    value={[controls.closingHour]}
                    onValueChange={(v) => set("closingHour")(Array.isArray(v) ? v[0] : v)}
                    min={8}
                    max={23}
                    step={1}
                    aria-label="Clinic closing hour"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Calls per day */}
            <div className="space-y-2">
              <Label className="flex justify-between">
                <span>Calls per day</span>
                <span className="text-xs font-mono text-[#111827]">
                  {controls.callsPerDay}
                </span>
              </Label>
              <Slider
                id="calls-per-day"
                value={[controls.callsPerDay]}
                onValueChange={(v) => set("callsPerDay")(Array.isArray(v) ? v[0] : v)}
                min={10}
                max={120}
                step={5}
                aria-label="Calls per day"
              />
            </div>

            {/* Missed call rate */}
            <div className="space-y-2">
              <Label className="flex justify-between">
                <span>Missed-call rate</span>
                <span className="text-xs font-mono text-[#111827]">
                  {controls.missedCallRate}%
                </span>
              </Label>
              <Slider
                id="missed-call-rate"
                value={[controls.missedCallRate]}
                onValueChange={(v) => set("missedCallRate")(Array.isArray(v) ? v[0] : v)}
                min={0}
                max={80}
                step={5}
                aria-label="Missed-call rate percent"
              />
            </div>

            <Separator />

            {/* Toggles */}
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="flex items-center gap-3">
                <Switch
                  id="include-after-hours"
                  checked={controls.includeAfterHours}
                  onCheckedChange={set("includeAfterHours")}
                  aria-label="Include after-hours calls"
                />
                <Label htmlFor="include-after-hours">
                  Include after-hours calls
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="show-staff-time-saved"
                  checked={controls.showStaffTimeSaved}
                  onCheckedChange={set("showStaffTimeSaved")}
                  aria-label="Show staff time saved"
                />
                <Label htmlFor="show-staff-time-saved">
                  Show staff time saved
                </Label>
              </div>
            </div>

            <Separator />

            {/* Reminder timing */}
            <div className="space-y-2">
              <Label htmlFor="reminder-timing">Reminder timing</Label>
              <div className="inline-flex gap-2">
                {[
                  { value: "off", label: "Off" },
                  { value: "24h", label: "24 h" },
                  { value: "2h", label: "2 h" },
                  { value: "both", label: "24 h + 2 h" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-pressed={controls.reminderTiming === opt.value}
                    onClick={() => set("reminderTiming")(opt.value)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      controls.reminderTiming === opt.value
                        ? "bg-[#2563eb] text-white border-[#2563eb]"
                        : "border-[#e5e7eb] text-[#111827] hover:bg-[#f9fafb]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#6b7280]">
                Changes KPIs and the 12-week no-show chart.
              </p>
            </div>

            <Separator />

            {/* Minutes per call */}
            <div className="space-y-2">
              <Label className="flex justify-between">
                <span>Minutes per call (staff)</span>
                <span className="text-xs font-mono text-[#111827]">
                  {controls.minutesPerCall} min
                </span>
              </Label>
              <Slider
                id="minutes-per-call"
                value={[controls.minutesPerCall]}
                onValueChange={(v) => set("minutesPerCall")(Array.isArray(v) ? v[0] : v)}
                min={1}
                max={10}
                step={1}
                aria-label="Minutes per call"
              />
            </div>

            <div className="pt-4 border-t border-[#e5e7eb]">
              <h4 className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-3">
                Resulting KPIs (this month)
              </h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#f8faff]">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                    No-show rate before
                  </div>
                  <div className="font-bold text-xl text-[#111827]">
                    {kpis.noShowRateBefore}%
                  </div>
                </div>
                <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#f0fdf4]">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                    No-show rate after
                  </div>
                  <div className="font-bold text-xl text-[#16a34a]">
                    {kpis.noShowRateAfter}%
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#eff6ff]">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                    Appointments recovered
                  </div>
                  <div className="font-bold text-xl text-[#111827]">
                    {kpis.appointmentsRecovered}
                  </div>
                </div>
                <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#eff6ff]">
                  <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                    Revenue recovered
                  </div>
                  <div className="font-bold text-xl text-[#111827]">
                    {controls.currency}{kpis.revenueRecovered.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
