"use client";

import { useSyncExternalStore } from "react";

import { todayInTorres } from "./lib";

const MINUTE_MS = 60_000;

function subscribe(onChange: () => void): () => void {
  // Re-check once a minute so an open tab rolls over at midnight.
  const timer = window.setInterval(onChange, MINUTE_MS);
  return () => window.clearInterval(timer);
}

/** Today's date in Torres on the client; null during the static render. */
export function useTodayInTorres(): string | null {
  return useSyncExternalStore(subscribe, () => todayInTorres(), () => null);
}
