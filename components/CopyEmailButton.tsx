"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback if clipboard API is unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line bg-bg text-[13.5px] font-medium text-ink hover:border-line-strong hover:bg-surface-muted transition-all"
    >
      <span className="font-mono text-[12.5px]">{email}</span>
      <span
        className={`font-mono text-[11px] uppercase tracking-[0.06em] px-1.5 py-0.5 rounded ${
          copied
            ? "bg-live/15 text-live"
            : "bg-surface-muted text-ink-faint"
        }`}
      >
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
