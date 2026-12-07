import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | FREMN",
  description:
    "The page you're looking for doesn't exist. Explore FREMN's AI receptionist for clinics, or get in touch with our team.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://fremn.com/404",
  },
  openGraph: {
    title: "Page Not Found | FREMN",
    description:
      "The page you're looking for doesn't exist. Explore FREMN's AI receptionist for clinics, or get in touch with our team.",
    type: "website",
    url: "https://fremn.com/404",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FREMN AI Receptionist — OPD Clinic Automation Dashboard",
      },
    ],
  },
};

export default function NotFound() {
  return (
    <div
      className="min-h-screen font-sans flex flex-col"
      style={{
        background:
          "radial-gradient(ellipse 100% 60% at 50% 100%, rgba(96,165,250,0.18) 0%, rgba(147,197,253,0.08) 45%, transparent 70%), " +
          "linear-gradient(180deg, #ffffff 0%, #f0f7ff 100%)",
      }}
    >
      <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#f3f4f6]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between h-[64px]">
          <Link href="/" aria-label="FREMN — home">
            <Image
              src="/logo.png"
              alt="FREMN — AI receptionist for clinics"
              title="FREMN — AI receptionist for clinics"
              width={160}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 font-sans text-[13px] text-[#6b7280] hover:text-[#111827] transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M11 7H3M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Home
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-sans font-semibold text-[13px] text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors duration-150"
            >
              Book Now!
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 flex-1 pt-16 pb-24">
        <div className="text-center max-w-2xl">
          <h1 className="font-sans font-extrabold text-4xl md:text-5xl text-[#111827] leading-[1.1] tracking-[-0.025em] mb-6">
            Page not found
          </h1>
          <p className="font-sans text-[16px] text-[#6b7280] leading-[1.7] mb-10">
            The page you're looking for doesn't exist or has moved. Here are a few places that might help:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-sans font-semibold text-[14px] text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors duration-200"
            >
              Go to homepage
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-sans font-semibold text-[14px] text-[#111827] border border-[#e5e7eb] bg-white hover:bg-[#f3f4f6] transition-colors duration-200"
            >
              Read the blog
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="font-sans text-[14px] text-[#2563eb] hover:text-[#1d4ed8] transition-colors duration-150"
            >
              About FREMN
            </Link>
            <Link
              href="/#contact"
              className="font-sans text-[14px] text-[#2563eb] hover:text-[#1d4ed8] transition-colors duration-150"
            >
              Contact us
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
