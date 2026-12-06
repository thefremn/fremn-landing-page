"use client";

import { useEffect, useMemo, useState } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { AlertTriangle, Info } from "lucide-react";

import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Controls } from "@/lib/demo-model";

type NoShowAnalyticsProps = {
  clinic: string;
  controls: Controls;
  kpis: {
    noShowRateBefore: number;
    noShowRateAfter: number;
    appointmentsRecovered: number;
    revenueRecovered: number;
  };
  weekly: { week: string; before: number; after: number }[];
  reminder: {
    outcome: "confirmed" | "rescheduled" | "ghosted";
    message: string;
    waitlistFilled: boolean;
  };
  highRisk: { name: string; appointment: string; reason: string; risk: "high" | "medium" }[];
};

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  // useEffect is intentionally not used here to keep this hook pure and SSR-safe;
  // reduced motion defaults to false on the server and updates on client mount.
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function NoShowAnalytics({
  clinic,
  controls,
  kpis,
  weekly,
  reminder,
  highRisk,
}: NoShowAnalyticsProps) {
  const reducedMotion = useReducedMotion();

  const chartSummary = useMemo(
    () =>
      `Over 12 weeks, no-show rate for ${clinic} moved from about ${kpis.noShowRateBefore}% before FREMN to about ${kpis.noShowRateAfter}% after FREMN (${controls.reminderTiming} reminders). That is ${kpis.appointmentsRecovered} appointments recovered worth approximately ${controls.currency}${kpis.revenueRecovered.toLocaleString()}.`,
    [clinic, kpis, controls, controls.currency],
  );

  return (
    <section>
      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-5">
          <div className="text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider mb-2">
            No-show rate before FREMN
          </div>
          <div className="text-2xl font-bold text-[#111827]">
            {kpis.noShowRateBefore}%
          </div>
        </Card>
        <Card className="p-5 border-[#16a34a]/20 bg-[#f0fdf4]">
          <div className="text-[10px] font-semibold text-[#16a34a] uppercase tracking-wider mb-2">
            No-show rate after FREMN
          </div>
          <div className="text-2xl font-bold text-[#16a34a]">
            {kpis.noShowRateAfter}%
          </div>
          <div className="mt-1 text-xs text-[#16a34a] font-medium">
            -{kpis.noShowRateBefore - kpis.noShowRateAfter} pts
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider mb-2">
            Appointments recovered this month
          </div>
          <div className="text-2xl font-bold text-[#111827]">
            {kpis.appointmentsRecovered}
          </div>
        </Card>
        <Card className="p-5 border-[#2563eb]/20 bg-[#eff6ff]">
          <div className="text-[10px] font-semibold text-[#2563eb] uppercase tracking-wider mb-2">
            Estimated revenue recovered
          </div>
          <div className="text-2xl font-bold text-[#2563eb]">
            {controls.currency}{kpis.revenueRecovered.toLocaleString()}
          </div>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info size={16} aria-hidden="true" />
            No-show rate over 12 weeks
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p id="chart-summary" className="text-sm text-[#6b7280] mb-4">
            {chartSummary}
          </p>
          <div
            role="region"
            aria-label="No-show rate chart"
            aria-describedby="chart-summary"
          >
            <ResponsiveContainer width="100%" height={280}>
              <LineChart
                data={weekly}
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <XAxis dataKey="week" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  domain={[0, 30]}
                  axisLine={false}
                  tickLine={false}
                  label={{ value: "No-show rate (%)", angle: -90, position: "insideLeft" }}
                />
                <Tooltip />
                <Legend verticalAlign="top" align="right" />
                <Line
                  type="monotone"
                  dataKey="before"
                  stroke="#9ca3af"
                  strokeWidth={2}
                  dot={false}
                  name="Before FREMN"
                />
                <Line
                  type="monotone"
                  dataKey="after"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={true}
                  activeDot={{ r: 4 }}
                  name="After FREMN"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-[11px] text-[#6b7280]">
            Deterministic demo data seeded from "{clinic}". Same numbers on
            every reload.
          </p>
        </CardContent>
      </Card>

      <Separator className="my-8" />

      {/* Confirm / cancel simulation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle size={16} aria-hidden="true" />
            Reminder confirm / cancel simulation
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="mb-4 p-3 rounded-lg border border-[#e5e7eb] bg-[#f8faff] text-sm">
            <div className="font-semibold text-[#111827] mb-1">
              FREMN sends to a patient with {controls.reminderTiming} reminder(s):
            </div>
            <div className="text-[#111827]">“Hi, this is FREMN from {clinic}. Your appointment with your doctor is tomorrow. Reply CONFIRM, RESCHEDULE or CANCEL.”</div>
          </div>

          <div className="flex items-center gap-4 mb-2">
            <span className="text-sm font-medium text-[#111827]">
              Patient response:
            </span>
            <Badge
              variant={
                reminder.outcome === "confirmed"
                  ? "default"
                  : reminder.outcome === "rescheduled"
                    ? "secondary"
                    : "destructive"
              }
            >
              {reminder.outcome.charAt(0).toUpperCase() + reminder.outcome.slice(1)}
            </Badge>
          </div>
          <div className="text-sm text-[#6b7280] mb-3">
            {reminder.message}
          </div>
          {reminder.waitlistFilled && (
            <div className="p-3 rounded-lg border border-[#16a34a]/20 bg-[#f0fdf4] text-sm">
              <span className="text-[#16a34a] font-semibold">Waitlist filled:</span>{" "}
              The freed slot was offered to the next patient and booked
              automatically.
            </div>
          )}
        </CardContent>
      </Card>

      <Separator className="my-8" />

      {/* High-risk patients */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle size={16} aria-hidden="true" />
            High-risk patient indicator
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm text-[#6b7280] mb-3">
            Upcoming appointments flagged as likely to no-show, based on simple
            rules (booked more than 14 days out, or a previous no-show).
            <span className="font-semibold text-[#111827]">
              Illustrative only — not a clinical prediction.
            </span>
          </p>
          <div className="space-y-2">
            {highRisk.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded-lg border border-[#e5e7eb] bg-[#fffbeb]"
              >
                <div>
                  <div className="text-sm font-medium text-[#111827]">{p.name}</div>
                  <div className="text-xs text-[#6b7280]">
                    {p.appointment} · {p.reason}
                  </div>
                </div>
                <Badge
                  variant={p.risk === "high" ? "destructive" : "secondary"}
                  className="text-[10px]"
                >
                  {p.risk === "high" ? "High risk" : "Medium risk"}
                </Badge>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-[#6b7280]">
            Flags are illustrative demo data seeded from "{clinic}".
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
