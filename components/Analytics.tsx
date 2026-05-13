"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

let initialized = false;

function ensureInit() {
  if (initialized) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || typeof window === "undefined") return;
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    capture_pageview: true,
    capture_pageleave: true,
    person_profiles: "identified_only",
  });
  initialized = true;
}

/** Fire-and-forget analytics event. No-op when PostHog isn't configured. */
export function track(event: string, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  ensureInit();
  if (!initialized) return;
  posthog.capture(event, props);
}

export function Analytics() {
  useEffect(() => {
    ensureInit();
  }, []);
  return null;
}
