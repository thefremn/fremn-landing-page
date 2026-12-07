import type { Metadata, Viewport } from "next";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from 'next/script';
import "@/app/globals.css";
import { inter } from "@/app/fonts";
import SmoothScrollProvider from "@/components/providers/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fremn.com"),

  title: {
    default: "FREMN — AI Receptionist for OPD Clinics in India",
    template: "%s | FREMN",
  },

  description:
    "FREMN automates clinic scheduling and patient communication in Hindi, Bengali & English across India. Cut no-shows, reduce staff load, book via WhatsApp 24/7.",

  keywords: [
    "AI receptionist India",
    "OPD clinic automation",
    "dental clinic scheduling software",
    "patient appointment WhatsApp",
    "healthcare front desk AI",
    "clinic management software India",
    "AI scheduling tool clinics",
    "AI dental receptionist",
    "AI clinic front desk",
    "WhatsApp appointment booking",
    "outpatient clinic automation",
    "automated appointment reminders",
    "missed call recovery",
    "AI phone answering service",
    "dental virtual receptionist",
    "after hours clinic answering",
    "healthcare AI receptionist India",
    "WhatsApp booking system",
    "FREMN",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: "https://fremn.com",
    siteName: "FREMN",
    title: "FREMN — AI Receptionist for OPD Clinics in India",
    description:
      "Stop losing patients to missed calls and manual scheduling. FREMN's AI front desk handles appointments in Hindi, Bengali & English via WhatsApp — 24/7, no staff required.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FREMN AI Receptionist — OPD Clinic Automation Dashboard",
      },
    ],
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    site: "@thefremn",
    creator: "@thefremn",
    title: "FREMN — AI Receptionist for OPD Clinics",
    description:
      "Automate your clinic's front desk. Handle patient scheduling, reminders & follow-ups in Hindi, Bengali & English via WhatsApp. Built for India.",
    images: ["/og-image.jpg"],
  },

  authors: [{ name: "FREMN Technologies LLP", url: "https://fremn.com" }],
  creator: "FREMN Technologies LLP",
  publisher: "FREMN Technologies LLP",
  applicationName: "FREMN",
  category: "Healthcare Technology",

  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon-192.png" },
    ],
  },

  manifest: "/site.webmanifest",

  other: {
    "geo.region": "IN",
    "geo.placename": "India",
    "format-detection": "telephone=no",
    "msapplication-TileColor": "#2563eb",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`hydrated ${inter.variable}`}>
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          {children}
          <SiteFooter />
        </SmoothScrollProvider>
         <Script
          src="https://solvia-widget.vercel.app/widget.js"
          data-organization-id={process.env.NEXT_PUBLIC_SOLVIA_ORG_ID}
          strategy="afterInteractive"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}