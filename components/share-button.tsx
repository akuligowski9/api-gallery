"use client";

import { useEffect, useState } from "react";
import { Share2 } from "lucide-react";

export function ShareButton({ title, url }: { title: string; url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function share() {
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium hover:bg-secondary/80"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
        <span aria-live="polite">{status === "copied" ? "Link copied" : "Share"}</span>
      </button>
      {status === "manual" && (
        <input
          aria-label="Copy this page link"
          readOnly
          value={url}
          onFocus={(event) => event.target.select()}
          className="w-full rounded-lg border px-3 py-2 text-sm"
        />
      )}
    </>
  );
}
