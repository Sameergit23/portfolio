"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/reduced-motion";

/**
 * A project card's silent film: it plays over the cover while a mouse is on the card, and goes
 * when the mouse leaves. Nothing downloads before that, and touch, data saving and reduced
 * motion keep the still cover. The case study has the full film with its controls and caption.
 */
export function CardFilm({ src }: { src: string }) {
  const marker = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const card = marker.current?.closest("article");
    if (!card) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !prefersReducedMotion() && !connection?.saveData) setOn(true);
    };
    const leave = () => setOn(false);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span ref={marker} aria-hidden="true">
      {on && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          tabIndex={-1}
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </span>
  );
}
