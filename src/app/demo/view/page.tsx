import type { Metadata } from "next";

import Navbar from "@/components/custom/navbar";
import { DemoPanels } from "@/components/demo/view/DemoPanels";
import { DemoClosingCta } from "@/components/demo/view/DemoClosingCta";
import { DemoHeader } from "@/components/demo/view/DemoHeader";
import { DemoShareBar } from "./demo-share-bar";

const MAX_DOCTOR = 60;
const MAX_CLINIC = 80;
const MAX_CITY = 60;
const MAX_PHONE = 20;

function ensureDrPrefix(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return trimmed;
  // Strip "Dr" or "Dr." only when it is a whole word, so "Drake" is left alone
  const stripped = trimmed.replace(/^dr\.?(\s+|$)/i, "").trim();
  return stripped ? `Dr. ${stripped}` : "Dr.";
}

function sanitize(
  raw: string | string[] | undefined,
  max: number,
  fallback: string,
): string {
  const value = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";
  const trimmed = value.trim().slice(0, max);
  return trimmed || fallback;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    doctor?: string;
    clinic?: string;
    city?: string;
    phone?: string;
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const doctor = params.doctor;
  const clinic = params.clinic;
  const title = doctor ? `Dr.${doctor},${clinic}` : "Your Personalized Demo | FREMN";
  const description =
    "See how FREMN's AI receptionist answers every patient for your clinic. A personalized demo showing WhatsApp booking, appointment reminders, and follow-ups in Hindi, Bengali & English.";
  const socialDescription =
    "See how FREMN's AI receptionist answers every patient for your clinic. Personalized demo with WhatsApp booking, reminders & follow-ups in Hindi, Bengali & English.";
  return {
    title,
    description,
    alternates: {
      canonical: "https://fremn.com/demo/view",
    },
    openGraph: {
      title,
      description: socialDescription,
      type: "website",
      url: "https://fremn.com/demo/view",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "FREMN AI Receptionist — Your Personalized Demo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: ["/og-image.jpg"],
    },
    robots: { index: false, follow: false },
  };
}

export default async function DemoViewPage({
  searchParams,
}: {
  searchParams: Promise<{
    doctor?: string;
    clinic?: string;
    city?: string;
    phone?: string;
  }>;
}) {
  const params = await searchParams;

  const doctor = ensureDrPrefix(
    sanitize(params.doctor, MAX_DOCTOR, "Dr. Your Name"),
  );
  const clinic = sanitize(params.clinic, MAX_CLINIC, "Your Clinic");
  const city = sanitize(params.city, MAX_CITY, "");
  const phone = sanitize(params.phone, MAX_PHONE, "");

  const searchQuery = new URLSearchParams();
  searchQuery.set("doctor", doctor);
  searchQuery.set("clinic", clinic);
  if (city) searchQuery.set("city", city);
  if (phone) searchQuery.set("phone", phone);

  // Path-based so the CTA can build an absolute link from the current origin
  const shareUrl = `/demo/view?${searchQuery.toString()}`;

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 lg:px-6 pt-16">
        <Navbar />
        <DemoHeader doctor={doctor} clinic={clinic} city={city} phone={phone} />

        <div className="mt-6">
          <DemoShareBar />
        </div>

        <div className="mt-8">
          <DemoPanels doctor={doctor} clinic={clinic} city={city} phone={phone} />
        </div>

        <div className="mt-8">
          <DemoClosingCta
            shareUrl={shareUrl}
            clinicName={clinic}
            doctorName={doctor}
          />
        </div>

        <p className="mt-8 text-center text-[11px] text-[#6b7280]">
          Illustrative demo data. No real patient information is used or stored.
        </p>
      </div>
    </section>
  );
}
