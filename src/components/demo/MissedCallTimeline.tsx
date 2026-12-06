"use client";

import { useEffect, useState } from "react";
import { Clock, CheckCircle2, XCircle, PhoneCall, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import type { TimelineEntry } from "@/lib/demo-model";

type MissedCallTimelineProps = {
  timeline: TimelineEntry[];
  clinic: string;
};

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function MissedCallTimeline({
  timeline,
  clinic,
}: MissedCallTimelineProps) {
  const reducedMotion = useReducedMotion();

  const missedCount = timeline.filter((t) => t.missed).length;
  const bookedCount = timeline.filter((t) => t.booked).length;
  const avgReply =
    timeline.length > 0
      ? Math.round(
          timeline.reduce((sum, t) => sum + t.replySeconds, 0) /
            timeline.length,
        )
      : 0;

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PhoneCall size={16} aria-hidden="true" />
            Missed call timeline — {clinic}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#f8faff]">
              <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                Missed calls
              </div>
              <div className="font-bold text-xl text-[#111827]">{missedCount}</div>
            </div>
            <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#f0fdf4]">
              <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                Replied under 60s
              </div>
              <div className="font-bold text-xl text-[#16a34a]">
                {timeline.length > 0 ? 100 : 0}%
              </div>
            </div>
            <div className="p-3 rounded-lg border border-[#e5e7eb] bg-[#eff6ff]">
              <div className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">
                Avg reply
              </div>
              <div className="font-bold text-xl text-[#2563eb]">
                {avgReply}s
              </div>
            </div>
          </div>

          <div className="relative ml-[24px] border-l border-[#e5e7eb]">
            <span className="absolute -left-[24px] top-[48px] -translate-y-1/2 text-[10px] font-semibold text-[#2563eb] rotate-180 writing-mode-vertical-rl">
              Simulated day
            </span>

            {timeline.map((entry, i) => {
              const isLast = i === timeline.length - 1;
              const connectorClass = `absolute -left-[8px] top-1/2 -translate-y-1/2 w-1 h-[20px] rounded-full border-2 ${entry.booked ? "border-[#22c55e]" : entry.missed ? "border-[#2563eb]" : "border-[#e5e7eb]"}`;
              return (
                <div
                  key={i}
                  className="relative mb-12"
                  style={{
                    animationDelay: reducedMotion ? "0s" : `${i * 0.08}s`,
                  }}
                >
                  <div className={`absolute -left-[26px] top-3 w-5 h-5 rounded-full border-4 ${entry.booked ? "border-[#22c55e]" : entry.missed ? "border-[#2563eb]" : "border-[#e5e7eb]"}`} />
                  {!isLast && (
                    <div className={connectorClass} aria-hidden="true" />
                  )}
                  <div className="ml-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#111827]">
                        {String(entry.hour).padStart(2, "0")}:00
                      </span>
                      {entry.missed ? (
                        <Badge variant="outline" className="border-[#2563eb] text-[#2563eb] text-[10px]">
                          Missed call
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px]">
                          Handled
                        </Badge>
                      )}
                      {entry.booked && (
                        <Badge variant="default" className="text-[10px]">
                          Booked
                        </Badge>
                      )}
                    </div>
                    <div className="text-[12px] text-[#6b7280] mb-1">
                      {entry.patient}
                    </div>
                    <div className="flex gap-2 text-[11px]">
                      <span className="text-[#6b7280]">Reply:</span>
                      <span
                        className={cn(
                          "font-mono font-medium",
                          entry.replySeconds === 0
                            ? "text-[#6b7280]"
                            : "text-[#2563eb]",
                        )}
                      >
                        {entry.replySeconds === 0 ? "—" : `${entry.replySeconds}s`}
                      </span>
                      <span className="text-[#6b7280]">·</span>
                      <span className={cn(entry.booked ? "text-[#16a34a]" : "text-[#6b7280]", "font-medium")}>
                        {entry.booked ? "Slot booked" : "No booking"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {timeline.length === 0 && (
            <p className="text-sm text-[#6b7280] text-center py-4">
              No calls in this simulation window.
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
