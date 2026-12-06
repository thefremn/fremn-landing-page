"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneCall, MessageSquare, CalendarCheck, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { ChatPhone } from "./ChatPhone";
import { chatScripts } from "./chatScripts";

const steps = [
  {
    num: "01",
    icon: <PhoneCall size={22} aria-hidden="true" />,
    title: "Patient Calls",
    desc: "Your line is busy or it's after hours",
    color: "#6b7280",
    bg: "#f9fafb",
    border: "#e5e7eb",
  },
  {
    num: "02",
    icon: <MessageSquare size={22} aria-hidden="true" />,
    title: "FREMN Replies",
    desc: "WhatsApp message sent in under 60 seconds",
    color: "#16a34a",
    bg: "#f0fdf4",
    border: "#bbf7d0",
  },
  {
    num: "03",
    icon: <CalendarCheck size={22} aria-hidden="true" />,
    title: "Slot Confirmed",
    desc: "Booked in 3 messages, any time of day",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  {
    num: "04",
    icon: <Clock size={22} aria-hidden="true" />,
    title: "Auto Reminder",
    desc: "Sent 24 hrs before — no-show prevented",
    color: "#7c3aed",
    bg: "#f5f3ff",
    border: "#ddd6fe",
  },
];

const features = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 1v4M9 13v4M1 9h4M13 9h4M3.22 3.22l2.83 2.83M11.95 11.95l2.83 2.83M14.78 3.22l-2.83 2.83M6.05 11.95l-2.83 2.83" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: "60-second response",
    desc: "The moment a call is missed, FREMN is already messaging the patient.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="7.5" stroke="#2563eb" strokeWidth="1.5" />
        <path d="M9 5v4l2.5 2" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Works around the clock",
    desc: "2 AM, Sunday, public holiday — every missed call gets the same instant reply.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3 9l4.5 4.5 7.5-9" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "No staff involvement",
    desc: "The appointment books itself. Your team just sees a new confirmed slot.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);
  const [activeDemo, setActiveDemo] = useState<string>("booking");

  const script = chatScripts.find((s) => s.id === activeDemo) ?? chatScripts[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="bg-white px-4 md:px-6 lg:px-12 py-12 md:py-20 border-t border-[#e5e7eb]"
      aria-label="How it works"
    >
      <div className="max-w-6xl mx-auto">

        {/* header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: play ? 1 : 0,
            transform: play ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <p className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#2563eb] mb-4">
            How It Works
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#111827] leading-[1.15] tracking-[-0.02em] mb-4">
            From missed call to booked slot
          </h2>
          <p className="font-sans text-sm md:text-base text-[#6b7280] max-w-sm mx-auto leading-relaxed">
            Four steps. Fully automatic. Zero staff effort.
          </p>
        </div>

        {/* steps */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 mb-20">
          {/* dashed connector, desktop only */}
          <div
            className="hidden md:block absolute top-9 left-[12.5%] right-[12.5%] h-px z-0"
            style={{ borderTop: "2px dashed #e5e7eb" }}
            aria-hidden="true"
          />

          {steps.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center relative z-10 px-3"
              style={{
                opacity: play ? 1 : 0,
                transform: play ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s ease ${i * 0.12}s, transform 0.5s ease ${i * 0.12}s`,
              }}
            >
              <div
                className="w-[68px] h-[68px] rounded-2xl flex items-center justify-center mb-4 shadow-sm border"
                style={{ background: s.bg, borderColor: s.border, color: s.color }}
              >
                {s.icon}
              </div>
              <span
                className="font-sans font-bold text-[10px] tracking-widest mb-1"
                style={{ color: s.color }}
              >
                {s.num}
              </span>
              <div className="font-sans font-bold text-[14px] text-[#111827] mb-1 leading-snug">
                {s.title}
              </div>
              <div className="font-sans text-[12px] text-[#9ca3af] leading-[1.5] max-w-[110px]">
                {s.desc}
              </div>
            </div>
          ))}
        </div>

        {/* demo selector, phone, and feature list */}
        <div
          className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16"
          style={{
            opacity: play ? 1 : 0,
            transform: play ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s",
          }}
        >
          <div className="flex flex-col md:flex-row items-start gap-4 w-full md:w-auto">
            <div className="flex-shrink-0 w-full md:w-[320px] flex flex-col gap-3">
              <h3 className="text-[13px] font-semibold text-[#6b7280] mb-2 uppercase tracking-wider">
                Different Scenarios
              </h3>
              {chatScripts.map((s) => {
                const isActive = activeDemo === s.id;
                return (
                  <Button
                    key={s.id}
                    onClick={() => setActiveDemo(s.id)}
                    variant={isActive ? "default" : "outline"}
                    aria-pressed={isActive}
                    className={cn(
                      "w-full justify-start rounded-lg px-4 py-4 text-[14px] font-medium",
                      isActive
                        ? "bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                        : "border-[#e5e7eb] text-[#111827] hover:bg-[#f9fafb]"
                    )}
                  >
                    {s.label}
                  </Button>
                );
              })}

              {/* "Try it out" hint, desktop only */}
              <div
                className="hidden md:block relative mt-16 ml-4 h-[72px] w-[200px] pointer-events-none select-none"
                aria-hidden="true"
              >
                <span
                  className="absolute left-0 top-0 text-[25px] font-bold text-[#2563eb] whitespace-nowrap"
                  style={{
                    fontFamily: "'Comic Sans MS', 'Comic Sans', cursive",
                    transform: "rotate(-9deg)",
                    transformOrigin: "left center",
                  }}
                >
                  Try it out!
                </span>
                <svg
                  width="84"
                  height="56"
                  viewBox="0 0 84 56"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-[92px] top-[10px]"
                >
                  <path d="M4 56 C 26 52, 52 40, 62 14" />
                  <path d="M50 16 L62 12 L64 24" />
                </svg>
              </div>
            </div>

            <div className="flex-shrink-0 w-full md:w-[290px]">
              <ChatPhone key={script.id} script={script} size="sm" />
            </div>
          </div>

          <div className="flex flex-col gap-7 w-full md:max-w-sm items-start">
            {features.map((item) => (
              <div key={item.label} className="flex gap-4 w-full">
                <div className="w-10 h-10 rounded-xl bg-[#eff6ff] border border-[#dbeafe] flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="font-sans font-semibold text-[14px] text-[#111827] mb-1">
                    {item.label}
                  </div>
                  <div className="font-sans text-[13px] text-[#6b7280] leading-[1.65]">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}

            <a
              href="/demo"
              className="self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-sans font-semibold text-[14px] text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_32px_rgba(37,99,235,0.4)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
            >
              Try personalised demo
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
