"use client";

import { useCallback, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DemoShareBar() {
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "FREMN Demo",
          text: "Build a personalized clinic demo with FREMN",
          url,
        });
        return;
      } catch {
        // fall through to copy
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
      <Button
        variant="outline"
        onClick={handleShare}
        className="text-lg py-3.5 px-8"
      >
        <Share2 size={18} className="mr-2" aria-hidden="true" />
        Share demo
      </Button>
      <Button
        variant="outline"
        onClick={handleCopy}
        className="text-lg py-3.5 px-8"
      >
        {copied ? (
          <>
            <Check size={18} className="mr-2" aria-hidden="true" />
            <span className="text-[#16a34a]">Copied!</span>
          </>
        ) : (
          <>
            <Copy size={18} className="mr-2" aria-hidden="true" />
            Copy link
          </>
        )}
      </Button>
    </div>
  );
}
