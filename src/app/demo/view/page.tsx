import type { Metadata } from "next";

import Navbar from "@/components/custom/navbar";
import { DemoPanels } from "@/components/demo/view/DemoPanels";
import { DemoClosingCta } from "@/components/demo/view/DemoClosingCta";
import { DemoHeader } from "@/components/demo/view/DemoHeader";
import { DemoShareBar } from "./demo-share-bar";
import { parseDemoParams } from "@/lib/demo-params";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/lib/server";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    doctor?: string;
    clinic?: string;
    city?: string;
    phone?: string;
    consent?: string;
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const { doctor, clinic, query } = parseDemoParams(params as {
    doctor?: string | string[] | undefined;
    clinic?: string | string[] | undefined;
    city?: string | string[] | undefined;
    phone?: string | string[] | undefined;
  });

  const title = `Personalized FREMN demo for ${clinic}`;
  const description = `See how FREMN answers every patient for ${clinic}, prepared for ${doctor}.`;
  const imageUrl = `${SITE_URL}/demo/view/og?${query}`;

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "FREMN",
      url: `${SITE_URL}/demo/view`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `FREMN AI Receptionist — Personalized demo for ${clinic}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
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
    consent?: string;
  }>;
}) {
  const params = await searchParams;
  const { doctor, clinic, city, phone, query } = parseDemoParams(params as {
    doctor?: string | string[] | undefined;
    clinic?: string | string[] | undefined;
    city?: string | string[] | undefined;
    phone?: string | string[] | undefined;
  });

  const consent = params.consent === "1";

  // Capture the demo lead to the Supabase backend.
  // This runs server-side after the demo form is completed, so the user
  // experiences no network delay and no toast notification. Errors are
  // swallowed so a capture failure never blocks the demo from loading.
  try {
    const supabase = await createClient();
    await supabase.from("demo_leads").insert([
      {
        doctor_name: doctor,
        clinic_name: clinic,
        location_city: city,
        phone: phone,
        consent,
      },
    ]);
  } catch {
    // Silently ignore — never block the demo from loading.
  }

  const shareUrl = `/demo/view?${query}`;

  return (
    <section className="bg-white pt-20 pb-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 lg:px-6 pt-0 sm:pt-16">
        <Navbar />
        <DemoHeader doctor={doctor} clinic={clinic} city={city} phone={phone} />

        <div className="mt-6">
          <DemoShareBar />
        </div>

        <div className="mt-2 sm:mt-8">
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
