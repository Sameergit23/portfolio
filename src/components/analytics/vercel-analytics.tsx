"use client";

import { lazy, Suspense } from "react";

// Imported on demand, so their code (about 8 KB gzipped) only downloads where this renders:
// builds on Vercel. Elsewhere the root layout leaves it out and nothing loads.
const Analytics = lazy(() => import("@vercel/analytics/next").then((mod) => ({ default: mod.Analytics })));
const SpeedInsights = lazy(() =>
  import("@vercel/speed-insights/next").then((mod) => ({ default: mod.SpeedInsights })),
);

/** Vercel Web Analytics and Speed Insights: cookieless page views and Core Web Vitals. */
export function VercelAnalytics() {
  return (
    <Suspense fallback={null}>
      <Analytics />
      <SpeedInsights />
    </Suspense>
  );
}
