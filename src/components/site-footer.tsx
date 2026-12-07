import { FlutedFooter } from "@/components/fluted-footer";
import Image from "next/image";

export function SiteFooter() {
  return (
    <div className="p-4">
      <FlutedFooter
        wordmark="FREMN"
        logo={
          <Image
            src="/logo.png"
            alt="FREMN AI receptionist for clinics"
            title="FREMN AI receptionist for clinics"
            width={160}
            height={40}
            className="h-9 w-auto"
          />
        }
        tagline="AI Front Desk for Outpatient Healthcare"
        contact={{ label: "contact@fremn.com", href: "mailto:contact@fremn.com" }}
        columns={[
          {
            title: "Product",
            links: [
              { label: "Features", href: "/#features" },
              { label: "How We Compare", href: "/#comparison" },
              { label: "FAQ", href: "/#faq" },
              { label: "Blog", href: "/blog" },
              { label: "Try Personalised Demo", href: "/demo" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "Book Now!", href: "/#contact" },
              { label: "About", href: "/about" },
              { label: "Team", href: "/team" },
              { label: "Careers", href: "/careers" },
              { label: "Contact Us", href: "mailto:contact@fremn.com" },
            ],
          },
        ]}
        tone="auto"
        accent="var(--primary)"
        legal={"\u00A9 2026 FREMN Technologies LLP. All rights reserved."}
        legalLinks={[
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms & Conditions", href: "/terms-of-service" },
          { label: "DPDP Compliance", href: "/dpdp-compliance" },
          { label: "llms.txt", href: "/llms.txt" },
        ]}
        className="mx-auto"
      />
    </div>
  );
}
