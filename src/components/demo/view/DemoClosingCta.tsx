"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Link2,
  Mail,
  MessageCircle,
  Share2,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type DemoClosingCtaProps = {
  shareUrl: string;
  clinicName?: string;
  doctorName?: string;
};

const BOOK_CALL_HREF = "/#contact";

export function DemoClosingCta({
  shareUrl,
  clinicName = "your clinic",
  doctorName = "your doctor",
}: DemoClosingCtaProps) {
  const [url, setUrl] = useState(shareUrl);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  // Make sure we share an absolute URL, even if the prop was relative
  useEffect(() => {
    if (!shareUrl.startsWith("http")) {
      setUrl(window.location.origin + shareUrl);
    }
    setCanNativeShare(typeof navigator.share === "function");
  }, [shareUrl]);

  // Reset the "Copied" state after a short delay
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const title = `FREMN demo for ${clinicName}`;
  const message = `Take a look at how FREMN would answer patients for ${doctorName} at ${clinicName}: ${url}`;
  const encodedMessage = encodeURIComponent(message);
  const encodedUrl = encodeURIComponent(url);

  const targets = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedMessage}`,
      icon: MessageCircle,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodedMessage}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: Share2,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
      icon: Share2,
    },
  ];

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title, text: message, url });
      setMenuOpen(false);
    } catch {
      // user cancelled or share failed; keep the menu open so they can pick another option
    }
  };

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url);
      setShowFallback(false);
      setCopied(true);
      setMenuOpen(false);
    } catch {
      setShowFallback(true);
    }
  };

  return (
    <section
      aria-labelledby="demo-cta-title"
      className="relative overflow-hidden rounded-2xl bg-[#111827] p-5 sm:p-6 md:p-10 text-white shadow-sm"
    >
      {/* decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#2563eb]/30 blur-3xl"
      />

      <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2
            id="demo-cta-title"
            className="mt-0 md:mt-4 font-sans text-2xl md:text-3xl font-bold leading-tight tracking-[-0.02em]"
          >
            Ready to see it in your clinic?
          </h2>

          <p className="mt-3 max-w-md font-sans text-sm md:text-base leading-relaxed text-white/70">
            A 24/7 front desk that books appointments, cuts no-shows, and frees
            your staff, all over WhatsApp.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:[&>*]:flex-1 md:flex-col">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-[#2563eb] px-7 text-[15px] font-semibold text-white shadow-[0_8px_30px_rgba(37,99,235,0.45)] hover:bg-[#1d4ed8]"
          >
            <Link href={BOOK_CALL_HREF}>
              Book a call
              <ArrowRight size={18} className="ml-2" aria-hidden="true" />
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            aria-expanded={menuOpen}
            aria-controls="demo-share-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="h-12 rounded-full border-white/20 bg-white/5 px-7 text-[15px] font-semibold text-white hover:bg-white/10 hover:text-white"
          >
            <Share2 size={18} className="mr-2" aria-hidden="true" />
            Share this demo
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="demo-share-menu"
          className="relative mt-6 rounded-xl border border-white/10 bg-black/30 p-4"
        >
          <p className="mb-3 text-xs text-white/60">Send this demo to</p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {canNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 min-h-11 px-3 py-2.5 text-sm hover:bg-white/10 touch-manipulation"
              >
                <Share2 size={16} aria-hidden="true" />
                More options
              </button>
            )}

            {targets.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 min-h-11 px-3 py-2.5 text-sm hover:bg-white/10 touch-manipulation"
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 min-h-11 px-3 py-2.5 text-sm hover:bg-white/10 touch-manipulation"
            >
              {copied ? (
                <Check size={16} className="text-[#4ade80]" aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              {copied ? "Link copied" : "Copy link"}
            </button>
          </div>

          {showFallback && (
            <div className="mt-4 flex flex-col gap-2">
              <label htmlFor="demo-share-url" className="flex items-center gap-2 text-xs text-white/70">
                <Link2 size={14} aria-hidden="true" />
                Copy this link manually
              </label>
              <Input
                id="demo-share-url"
                readOnly
                value={url}
                onFocus={(e) => e.currentTarget.select()}
                onClick={(e) => e.currentTarget.select()}
                className="border-white/15 bg-black/30 text-sm text-white"
              />
            </div>
          )}
        </div>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {copied ? "Demo link copied to clipboard." : ""}
      </p>
    </section>
  );
}
