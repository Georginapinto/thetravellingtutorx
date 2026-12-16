import React, { useState } from "react";
import { Check, Copy, MailCheck } from "lucide-react";
import { SAFE_SENDER_EMAIL } from "@/constants/site";

// Shown after any sign-up or enquiry: asks people to check junk/spam and
// safe-list our address. The address is a mailto link with a copy button.
export default function SafeSenderNote({ dark = false, className = "" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SAFE_SENDER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is still selectable */ }
  };

  return (
    <div
      data-testid="safe-sender-note"
      className={`flex items-start gap-3 p-4 rounded-2xl text-left ${
        dark ? "bg-white/10 text-white" : "bg-brand-cream border border-border/60 text-brand-ink"
      } ${className}`}
    >
      <MailCheck className={`w-5 h-5 shrink-0 mt-0.5 ${dark ? "text-white" : "text-brand-maroon"}`} />
      <div className="min-w-0 text-sm">
        <p className="font-semibold">Can't see our email?</p>
        <p className={`mt-1 ${dark ? "text-white/80" : "text-brand-mute"}`}>
          Please check your junk/spam folder, and add this address to your contacts or safe senders list so
          newsletters and offers reach you:
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${SAFE_SENDER_EMAIL}`}
            className={`font-semibold break-all underline-grow ${dark ? "text-white" : "text-brand-maroon"}`}
          >
            {SAFE_SENDER_EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Email address copied" : "Copy email address"}
            className={`inline-flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold transition-colors ${
              dark
                ? "bg-white/15 hover:bg-white/25 text-white"
                : "bg-white border border-border hover:border-brand-maroon hover:text-brand-maroon text-brand-ink"
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
