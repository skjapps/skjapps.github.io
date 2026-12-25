'use client';

import { useState } from 'react';

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          window.prompt('Copy this link:', window.location.href);
        }
      }}
      className="cursor-pointer rounded-[10px] border-0 bg-[#c5c5c5] px-4 py-2 text-sm text-black hover:bg-[#d6d6d6] active:bg-[#b0b0b0] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0f] focus-visible:shadow-[0_0_0_7px_#45c8d4]"
    >
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy link to this track'}</span>
    </button>
  );
}
