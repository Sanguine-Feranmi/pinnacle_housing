"use client";

import { useState } from "react";
import { Link as LinkIcon, Share as ShareIcon } from "lucide-react";
import Facebook from "@/components/shared/icons/Facebook";
import Instagram from "@/components/shared/icons/Instagram";
import Linkedin from "@/components/shared/icons/Linkedin";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { useSite } from "@/lib/content/SiteContext";
import { cn } from "@/lib/utils";

const ICON_BUTTON_CLASS =
  "flex size-8 items-center justify-center rounded-sm text-[#BFBFBF] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

export default function ShareBar({ title, intro, url, className }) {
  const { socials } = useSite();
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard unavailable or denied: don't claim the link was copied.
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: intro, url });
        return;
      } catch (error) {
        // Dismissing the share sheet is not a request to copy the link.
        if (error?.name === "AbortError") return;
      }
    }
    handleCopyLink();
  }

  const instagram = socials.find((s) => s.id === "instagram");
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex h-14 items-center justify-between rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] px-4 lg:px-3 xl:px-4",
          className
        )}
      >
        <h2 className="font-display text-lg font-semibold text-white lg:text-xl">Share</h2>
        <div className="flex items-center gap-4 lg:gap-1 xl:gap-6">
          <Tooltip open={copied}>
            <TooltipTrigger
              render={
                <button type="button" aria-label="Copy link" className={ICON_BUTTON_CLASS} onClick={handleCopyLink} />
              }
            >
              <LinkIcon size={22} aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>Link copied</TooltipContent>
          </Tooltip>

          <button type="button" aria-label="Share" className={ICON_BUTTON_CLASS} onClick={handleShare}>
            <ShareIcon size={22} aria-hidden="true" />
          </button>

          <a
            href={facebookShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            className={ICON_BUTTON_CLASS}
          >
            <Facebook className="size-[22px]" />
          </a>
          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinnacle on Instagram"
              className={ICON_BUTTON_CLASS}
            >
              <Instagram className="size-[22px]" />
            </a>
          )}
          <a
            href={linkedinShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            className={ICON_BUTTON_CLASS}
          >
            <Linkedin className="size-[22px]" />
          </a>
        </div>
      </div>
    </TooltipProvider>
  );
}
