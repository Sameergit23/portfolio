"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { pagesWithOwnCta } from "@/content/site";

/**
 * The footer's red "Start a project" button. Pages in pagesWithOwnCta already end with that
 * button just above the footer, so it's left out there: one primary button per screen.
 */
export function FooterStartProject() {
  const pathname = usePathname();
  if (pagesWithOwnCta.includes(pathname)) return null;

  return (
    <Button tone="inverse" href="/contact">
      Start a project
    </Button>
  );
}
