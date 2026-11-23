"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// The current time is an outside value that changes on its own: re-read it every 30 seconds.
function subscribe(onTick: () => void) {
  const timer = window.setInterval(onTick, 30_000);
  return () => window.clearInterval(timer);
}

function getTime() {
  return timeFormat.format(new Date());
}

// The server can't know the visitor's "now", so it renders a placeholder and hydration matches.
function getServerTime() {
  return null;
}

/** "Indore, IN — HH:MM IST": 24-hour Asia/Kolkata time, filled in on the client. */
export function Clock({ className }: { className?: string }) {
  const time = useSyncExternalStore<string | null>(subscribe, getTime, getServerTime);

  return (
    <p className={cn("type-label", className)}>
      {site.location.short} — <time dateTime={time ?? undefined}>{time ?? "--:--"}</time>{" "}
      {site.location.timeZoneLabel}
    </p>
  );
}
