"use client";

import { Button } from "@/components/ui/button";
import { pagesWithOwnCta } from "@/content/site";
import { useCurrentPath } from "@/lib/use-current-path";

/**
 * The footer's red "Start a project" button. Pages in pagesWithOwnCta already end with that
 * button just above the footer, so it's left out there: one primary button per screen.
 */
export function FooterStartProject() {
  const pathname = useCurrentPath();
  if (pagesWithOwnCta.includes(pathname)) return null;

  return (
    <Button tone="inverse" href="/contact">
      Start a project
    </Button>
  );
}
