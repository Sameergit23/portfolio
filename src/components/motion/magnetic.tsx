"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/reduced-motion";

/** How far the button leans towards the pointer, at most, in px. */
const REACH = 6;

/**
 * Leans what's inside up to 6px towards a mouse pointer over it, and settles back when it
 * leaves. Mouse only, and off with reduced motion. For one button per page: Home's
 * "Start a project".
 */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const lean = (event: PointerEvent<HTMLSpanElement>) => {
    const box = ref.current;
    if (!box || event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width - 0.5) * 2 * REACH;
    const y = ((event.clientY - top) / height - 0.5) * 2 * REACH;
    box.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };

  return (
    // The outer span stays put, so the pointer's position is measured from a fixed box.
    <span
      onPointerMove={lean}
      onPointerLeave={() => ref.current?.style.removeProperty("transform")}
      className={className}
    >
      <span ref={ref} className="flex w-full transition-transform">
        {children}
      </span>
    </span>
  );
}
