"use client";

import { Copy, Link, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type DemoHeaderProps = {
  doctor: string;
  clinic: string;
  city?: string;
  shareUrl: string;
  onShare: () => void;
};

export function DemoHeader({
  doctor,
  clinic,
  city,
  shareUrl,
  onShare,
}: DemoHeaderProps) {
  return (
    <header className="mb-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#2563eb] mb-2">
            FREMN Demo
          </p>
          <h1 className="font-sans font-bold text-3xl md:text-4xl text-[#111827] leading-[1.15] tracking-[-0.02em] mb-1">
            {clinic}
          </h1>
          <p className="font-sans text-sm md:text-base text-[#6b7280] leading-relaxed">
            See how FREMN answers every patient for <span className="font-semibold text-[#111827]">{clinic}</span>.
            {city ? ` Based in ${city}.` : ""}
          </p>
          <p className="mt-2 font-sans text-sm text-[#111827]">
            AI receptionist for Dr. <span className="font-semibold">{doctor}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Button
            asChild
            className="flex-1 sm:flex-none text-lg py-3.5"
          >
            <a href="#contact">Book a call</a>
          </Button>
          <Button
            variant="outline"
            onClick={onShare}
            className="flex-1 sm:flex-none text-lg py-3.5"
          >
            <Copy size={18} className="mr-2" aria-hidden="true" />
            Share this demo
          </Button>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 px-3 py-2 rounded-lg border border-[#e5e7eb] bg-[#f8faff] text-[11px] text-[#6b7280]">
        <Phone size={14} aria-hidden="true" />
        <span>Live demo simulator</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
        <span>FREMN answering 24/7</span>
        {city && (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-[#e5e7eb]" aria-hidden="true" />
            <MapPin size={14} aria-hidden="true" />
            <span>{city}</span>
          </>
        )}
      </div>
    </header>
  );
}
