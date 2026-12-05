"use client";

import { useEffect, useState } from "react";

const COPIED_BY_LANG: Record<string, string> = {
  en: "Copied",
  "pt-BR": "Copiado",
  de: "Kopiert",
  fr: "Copié",
  "es-ES": "Copiado",
  "es-MX": "Copiado",
  it: "Copiato",
  nl: "Gekopieerd",
  pl: "Skopiowano",
  ja: "コピーしました",
};

function copiedLabel() {
  if (typeof document === "undefined") return COPIED_BY_LANG.en;
  return COPIED_BY_LANG[document.documentElement.lang] ?? COPIED_BY_LANG.en;
}

export default function CopyLink({ label = "Copy link" }: { label?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the address bar still holds the same URL.
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className="btn-quiet" aria-live="polite">
      {copied ? (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="m5 13 4 4L19 7" />
          </svg>
          {copiedLabel()}
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" />
            <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}
