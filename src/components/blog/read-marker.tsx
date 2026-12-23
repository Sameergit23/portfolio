"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

/** Counts an article as read once its end scrolls into view. Nothing about the reader is sent. */
export function ReadMarker({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track("article_read", { article: slug });
      observer.disconnect();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [slug]);

  return <div ref={ref} aria-hidden="true" />;
}
