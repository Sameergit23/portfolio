import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";

// DESIGN.md › Typography. next/font downloads these at build time and serves them from the
// site itself (no request to Google), with size-adjusted fallbacks so the swap barely shifts
// anything. Each font declares the CSS variable that globals.css maps to the font-display /
// font-sans / font-mono utilities and the type-* styles.

/** Inter Tight 500/600: display and headings. */
export const fontDisplay = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  // The automatic fallback is 4% too narrow for these weights, so headings wrapped differently
  // until the font arrived. This one is measured on the site's own headings (globals.css).
  adjustFontFallback: false,
  fallback: ["Heading Fallback", "Arial", "sans-serif"],
  variable: "--font-display",
});

/** Inter 400/500/600: body and UI. */
export const fontSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

/** JetBrains Mono 400/500: labels, numbers, section indexes, code. */
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  // Every letter of Courier New is exactly as wide as JetBrains Mono's, so labels wrap the same
  // before and after the font arrives.
  adjustFontFallback: false,
  fallback: ["Courier New", "monospace"],
  variable: "--font-mono",
});
