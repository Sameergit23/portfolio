"use client";

import { useEffect } from "react";
import { getBookingUrl } from "@/lib/booking";
import { eventForLink, track } from "@/lib/track";

/**
 * Counts followed links (résumé, email, GitHub, case studies…) with one listener for the whole
 * site, so no link needs its own. It reads where a link goes and which page it's on, nothing
 * about the visitor.
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const found = eventForLink(new URL(link.href), window.location.pathname, getBookingUrl());
      if (found) track(...found);
    };
    // Capture: links that play the page transition stop the click's default action first.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
