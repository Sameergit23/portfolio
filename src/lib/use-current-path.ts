"use client";

import { usePathname } from "next/navigation";

/**
 * The current path, the same on the server and in the browser. Use it instead of usePathname().
 *
 * When Vercel refreshes the cached Home page, it renders it under its file name, so on the
 * server usePathname() answers "/index" while the browser says "/". Anything that marks the
 * current page then differed between the two, and React reported hydration error #418.
 */
export function useCurrentPath(): string {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
