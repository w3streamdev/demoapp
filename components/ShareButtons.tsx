"use client";

import { useEffect, useState } from "react";
import { track } from "./Analytics";

export function ShareButtons({
  url,
  text,
  context,
  compact = false,
}: {
  url: string;
  text: string;
  context: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const canNativeShare = mounted && typeof navigator !== "undefined" && "share" in navigator;

  const absolute =
    typeof window !== "undefined" && url.startsWith("/")
      ? window.location.origin + url
      : url;

  const onShare = (network: string, action: () => void) => {
    track("share_click", { network, context });
    action();
  };

  const tweet = () => {
    const u = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text,
    )}&url=${encodeURIComponent(absolute)}`;
    window.open(u, "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(absolute);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "10 Strange Celebrity Facts", text, url: absolute });
      } catch {
        /* user dismissed */
      }
    } else {
      copy();
    }
  };

  const base =
    "font-bold uppercase tracking-widest transition-transform hover:scale-105 active:scale-100";
  const size = compact ? "text-xs px-3 py-1.5" : "text-sm px-4 py-2.5";

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onShare("x", tweet)}
        className={`${base} ${size} bg-black text-white`}
      >
        Share on X
      </button>
      <button
        onClick={() => onShare("copy", copy)}
        className={`${base} ${size} bg-accent text-white`}
      >
        {copied ? "Link copied!" : "Copy link"}
      </button>
      {canNativeShare ? (
        <button
          onClick={() => onShare("native", nativeShare)}
          className={`${base} ${size} bg-white text-black border border-black`}
        >
          More…
        </button>
      ) : null}
    </div>
  );
}
