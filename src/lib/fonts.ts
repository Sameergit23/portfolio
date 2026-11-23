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
  variable: "--font-mono",
});
