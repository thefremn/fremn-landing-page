"use client";

import { useCallback, useEffect, useState } from "react";
import { Battery, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import type { ChatScript } from "./chatScripts";

type Bubble = { from: "ai" | "pt"; text: string };

type Status = "awaiting" | "sending" | "ai-typing" | "complete";

type ChatPhoneProps = {
  script: ChatScript;
  onComplete?: () => void;
  size?: "sm" | "md" | "lg";
  clinicName?: string;
  doctorName?: string;
  phone?: string;
};

function template(
  text: string,
  clinicName: string,
  doctorName: string,
  phone: string,
) {
  // Strip any existing Dr / Dr. prefix so chat scripts that already
  // contain "Dr." before {{doctor}} don't end up with "Dr. Dr. Name"
  const doctor = doctorName.replace(/^dr\.?\s*/i, "");
  return text
    .replace(/{{clinic}}/g, clinicName)
    .replace(/{{doctor}}/g, doctor)
    .replace(/{{patient}}/g, "there")
    .replace(/{{phone}}/g, phone || "the clinic");
}

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      });
    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function StatusBar({ time }: { time: string }) {
  return (
    <div className="absolute top-0 inset-x-0 h-10 z-20 flex items-center justify-between px-4 pt-0.5 text-white pointer-events-none select-none">
      <span className="text-[12px] font-semibold tabular-nums w-12 text-left">
        {time || "9:41"}
      </span>
      <div className="flex items-center gap-2">
        {/* battery only — network removed */}
        <Battery size={14} strokeWidth={2} className="text-white" />
      </div>
    </div>
  );
}

function DynamicIsland() {
  return (
    <div
      className="absolute top-[4px] left-1/2 -translate-x-1/2 w-[72px] h-[20px] rounded-full bg-black z-30 pointer-events-none"
      aria-hidden="true"
    >
      {/* camera lens */}
      <div className="absolute right-[8px] top-1/2 -translate-y-1/2 w-[7px] h-[7px] rounded-full bg-[#0d0d1a] ring-1 ring-[#1c1c2e]">
        <div className="absolute top-[1.5px] left-[1.5px] w-[2px] h-[2px] rounded-full bg-[#2a3a6b]" />
      </div>
    </div>
  );
}

export function ChatPhone({
  script,
  onComplete,
  size = "lg",
  clinicName = "City Dental Care",
  doctorName = "Dr. Mehta",
  phone = "",
}: ChatPhoneProps) {
  const [transcript, setTranscript] = useState<Bubble[]>([
    {
      from: "ai",
      text: template(script.steps[0].ai, clinicName, doctorName, phone),
    },
  ]);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("awaiting");
  const time = useClock();

  // Reset the conversation whenever the scenario changes so the new
  // script's initial message shows from the very first step.
  useEffect(() => {
    setTranscript([
      { from: "ai", text: template(script.steps[0].ai, clinicName, doctorName, phone) },
    ]);
    setStep(0);
    setStatus("awaiting");
  }, [script.id, clinicName, doctorName, phone]);

  const current = script.steps[step];

  const handleSuggestion = useCallback(() => {
    if (status !== "awaiting" || !current) return;

    setTranscript((prev) => [...prev, { from: "pt", text: current.suggestion }]);
    setStatus("sending");

    const t = setTimeout(() => {
      setStatus("ai-typing");
      const t2 = setTimeout(() => {
        setTranscript((prev) => [
          ...prev,
          {
            from: "ai",
            text: template(current.aiFollowUp, clinicName, doctorName, phone),
          },
        ]);
        const nextStep = step + 1;
        if (nextStep < script.steps.length) {
          setStep(nextStep);
          setStatus("awaiting");
        } else {
          setStatus("complete");
          onComplete?.();
        }
        clearTimeout(t2);
      }, 900);
      clearTimeout(t);
    }, 600);

    return () => clearTimeout(t);
  }, [status, current, step, script.steps.length, onComplete, clinicName, doctorName, phone]);

  const restart = useCallback(() => {
    setTranscript([
      {
        from: "ai",
        text: template(script.steps[0].ai, clinicName, doctorName, phone),
      },
    ]);
    setStep(0);
    setStatus("awaiting");
  }, [script, clinicName, doctorName, phone]);

  const phoneSize = size === "sm" ? "w-[250px] h-[480px]" : size === "md" ? "w-[270px] h-[520px]" : "w-[290px] h-[560px]";

  return (
    <div
      className={`relative mx-auto ${phoneSize} rounded-[36px] border-[7px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_32px_80px_rgba(0,0,0,0.22)]`}
      aria-label="WhatsApp conversation demo"
    >
      <div className="rounded-[30px] overflow-hidden bg-white h-full flex flex-col relative">
        {/* status bar + dynamic island sit over the WhatsApp header */}
        <StatusBar time={time} />
        <DynamicIsland />

        {/* WhatsApp header */}
        <div className="bg-[#075e54] px-4 pt-8 pb-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#25d366] flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="white" aria-hidden="true">
              <path d="M9 1C4.58 1 1 4.58 1 9c0 1.42.37 2.75 1.02 3.91L1 17l4.18-1.09A8 8 0 1 0 9 1z" />
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold text-[13px] leading-none">{clinicName}</div>
            <div className="text-[#a7f3d0] text-[10px] mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25d366] inline-block" aria-hidden="true" />
              online
            </div>
          </div>
        </div>

        {/* chat, themed scrollbar (not hidden) — data-lenis-prevent lets it
             scroll independently of the page-level Lenis instance */}
        <div
          data-lenis-prevent
          className="chat-scrollbar flex flex-col gap-2 p-3 flex-1 overflow-y-auto"
          style={{ background: "#e5ddd5" }}
        >
          <div className="self-center bg-white/70 rounded-full px-3 py-0.5 text-[9px] text-[#6b7280] font-medium">
            Today
          </div>

          {transcript.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "pt" ? "justify-end" : "justify-start"}`}
              style={{
                opacity: 1,
                transform: "translateY(0)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
              }}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-[11px] leading-[1.5] shadow-sm ${
                  m.from === "ai"
                    ? "bg-white text-[#111827] rounded-tl-sm"
                    : "bg-[#dcf8c6] text-[#111827] rounded-tr-sm"
                }`}
              >
                {m.text}
                <span className="block text-right text-[8px] text-[#9ca3af] mt-0.5">
                  {m.from === "ai" ? clinicName : "You"} · just now
                </span>
              </div>
            </div>
          ))}

          {status === "sending" && (
            <div className="flex justify-start">
              <Badge variant="outline" className="ml-2 text-[9px]">
                Sending…
              </Badge>
            </div>
          )}
          {status === "ai-typing" && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 ml-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse" aria-hidden="true" />
                <Badge variant="secondary" className="text-[9px]">
                  FREMN · typing
                </Badge>
              </div>
            </div>
          )}
          {status === "complete" && (
            <div className="flex justify-center pt-1">
              <span className="text-[9px] text-[#6b7280]">Demo complete</span>
            </div>
          )}
        </div>

        {/* input bar, single button at the bottom of the phone */}
        <div className="flex items-center gap-2 px-3 py-2 bg-[#f0f0f0] border-t border-[#e5e7eb]">
          {status === "awaiting" && current ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleSuggestion}
              className="flex-1 text-left text-[11px] border-[#d1d5db] hover:border-[#2563eb]"
            >
              {current.suggestion}
              <Send size={12} aria-hidden="true" />
            </Button>
          ) : status === "complete" ? (
            <Button
              variant="outline"
              size="sm"
              onClick={restart}
              className="flex-1 text-left text-[11px] border-[#d1d5db] hover:border-[#2563eb]"
            >
              Restart demo
            </Button>
          ) : (
            <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[10px] text-[#9ca3af]">
              Message
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
