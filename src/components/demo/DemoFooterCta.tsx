"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Share2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type DemoFooterCtaProps = {
  clinic: string;
  shareUrl: string;
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: 16 },
};

export function DemoFooterCta({ clinic, shareUrl }: DemoFooterCtaProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, [shareUrl]);

  const handleNativeShare = useCallback(async () => {
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: "FREMN Demo", url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // fall through to copy
      await navigator.clipboard.writeText(shareUrl);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    setIsOpen(false);
  }, [shareUrl]);

  return (
    <section className="mt-12 border-t border-[#e5e7eb] pt-10 pb-16">
      <div className="max-w-2xl mx-auto px-4 lg:px-6 text-center">
        <div className="rounded-xl border border-[#e5e7eb] bg-[#f8faff] p-8 md:p-12 mb-8">
          <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#111827] mb-3">
            Ready to see it in your clinic?
          </h2>
          <p className="text-[#6b7280] mb-6 max-w-md mx-auto leading-relaxed">
            Give {clinic}’s patients a 24/7 front desk that books appointments,
            cuts no-shows, and saves staff hours — all over WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              className="text-lg py-3.5 px-8"
            >
              <a href="#contact">Book a call</a>
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsOpen(true)}
              className="text-lg py-3.5 px-8"
            >
              <Share2 size={18} className="mr-2" aria-hidden="true" />
              Share this demo
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={overlayVariants}
                className="fixed inset-0 z-50 flex items-center justify-center"
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={overlayVariants}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={contentVariants}
                  className="fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-xl"
                >
                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 p-1 text-[#6b7280] hover:text-[#111827] transition-colors"
                    aria-label="Close"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                  <h3 className="font-sans font-bold text-lg text-[#111827] mb-4 text-center">
                    Share this demo
                  </h3>
                  <div className="space-y-3">
                    <Button
                      onClick={handleCopy}
                      className="w-full"
                    >
                      {copied ? (
                        <>
                          <Check size={16} className="mr-2" aria-hidden="true" />
                          <span className="text-[#16a34a]">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} className="mr-2" aria-hidden="true" />
                          Copy link
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleNativeShare}
                      className="w-full"
                    >
                      <Share2 size={16} className="mr-2" aria-hidden="true" />
                      Share via device
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <p className="text-[11px] text-[#6b7280] leading-relaxed">
          Demo data is illustrative. No real patient information is used or
          stored.
        </p>
      </div>
    </section>
  );
}
