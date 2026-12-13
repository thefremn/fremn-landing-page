import type { LucideIcon } from "lucide-react";
import { MapPin, Phone, Stethoscope } from "lucide-react";

type DemoHeaderProps = {
  doctor: string;
  clinic: string;
  city: string;
  phone: string;
};

type Chip = { icon: LucideIcon; label: string };

export function DemoHeader({ doctor, clinic, city, phone }: DemoHeaderProps) {
  // City and phone are now required in the demo form, so always display them.
  const chips: Chip[] = [
    { icon: Stethoscope, label: doctor },
    { icon: MapPin, label: city },
    { icon: Phone, label: phone },
  ];

  return (
    <header className="relative overflow-hidden rounded-xl border border-[#e5e7eb] bg-gradient-to-br from-[#eff6ff] via-white to-white p-4 md:p-6">
      {/* small decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#2563eb]/15 blur-2xl"
      />

      <div className="relative">
        <h1 className="font-sans text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#111827] break-words md:text-3xl">
          See how FREMN answers every patient for{" "}
          <span className="text-[#2563eb]">{clinic}</span>.
        </h1>

        <p className="mt-2 max-w-lg font-sans text-[13px] leading-relaxed text-[#6b7280] md:text-sm">
          A WhatsApp front desk that replies in seconds and keeps{" "}
          {doctor}&apos;s schedule full.
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Clinic details">
          {chips.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex max-w-full min-w-0 items-center gap-1.5 break-all rounded-full border border-[#e5e7eb] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111827]"
            >
              <Icon size={12} className="shrink-0 text-[#2563eb]" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
