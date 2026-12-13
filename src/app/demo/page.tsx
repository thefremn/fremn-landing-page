import type { Metadata } from "next";

import Navbar from "@/components/custom/navbar";
import { DemoForm } from "@/components/demo/demo-form";

export const metadata: Metadata = {
  title: "Personalized Clinic Demo | FREMN AI Receptionist",
  description:
    "Generate a live, personalized demo of FREMN's AI receptionist for your clinic. See how it handles patient calls, WhatsApp bookings, and appointment reminders in Hindi, Bengali & English.",
  alternates: {
    canonical: "https://fremn.com/demo",
  },
  openGraph: {
    title: "Personalized Clinic Demo | FREMN AI Receptionist",
    description:
      "Generate a live, personalized demo of FREMN's AI receptionist for your clinic. Handles patient calls, WhatsApp bookings & reminders in Hindi, Bengali & English.",
    type: "website",
    url: "https://fremn.com/demo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FREMN AI Receptionist — Personalized Clinic Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personalized Clinic Demo | FREMN AI Receptionist",
    description:
      "Generate a live, personalized demo of FREMN's AI receptionist for your clinic. Handles patient calls, WhatsApp bookings & reminders in Hindi, Bengali & English.",
    images: ["/og-image.jpg"],
  },
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return (
    <section className="bg-white pt-20 pb-12 sm:py-16 lg:py-24">
      <Navbar />
      <div className="max-w-[720px] mx-auto px-4 lg:px-6 pt-4 sm:pt-16">
        <div className="text-center mb-6 sm:mb-10">
          <h1 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl break-words text-[#111827] leading-[1.15] tracking-[-0.02em] mb-4">
            Build your personalized clinic demo — FREMN AI receptionist
          </h1>
          <p className="font-sans text-sm md:text-base text-[#6b7280] leading-relaxed">
            Fill in the blanks to generate a live demo of FREMN for your clinic.
          </p>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
