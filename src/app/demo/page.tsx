import type { Metadata } from "next";

import Navbar from "@/components/custom/navbar";
import { DemoForm } from "@/components/demo/demo-form";

export const metadata: Metadata = {
  title: "Personalized Demo",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[720px] mx-auto px-4 lg:px-6">
        <Navbar />
        <div className="text-center mb-10">
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#111827] leading-[1.15] tracking-[-0.02em] mb-4">
            Build your personalized demo
          </h2>
          <p className="font-sans text-sm md:text-base text-[#6b7280] leading-relaxed">
            Fill in the blanks to generate a live demo of FREMN for your clinic.
          </p>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
