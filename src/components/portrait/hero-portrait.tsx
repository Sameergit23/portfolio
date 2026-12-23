"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";
import { PortraitControls } from "./portrait-controls";
import { PortraitScene } from "./portrait-scene";

/**
 * Home's signature: Sameer's portrait as a 3D card that follows the pointer, turns over to tell
 * how ByteHUB began, and has its controls underneath. The whole picture is in the page's HTML,
 * so it shows without JavaScript too. Copy and files: src/content/home.ts › heroPortrait.
 */
export function HeroPortrait({ className }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [original, setOriginal] = useState(false);
  const [wantsOriginal, setWantsOriginal] = useState(false);
  const [motion, setMotion] = useState<"auto" | "on" | "off">("auto");
  const moving = motion === "auto" ? !reducedMotion : motion === "on";

  useEffect(() => {
    if (!flipped) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) setFlipped(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [flipped]);

  const flip = () => setFlipped((now) => !now);

  return (
    <div className={cn("@container", className)}>
      <PortraitScene
        flipped={flipped}
        onFlip={flip}
        original={original}
        wantsOriginal={wantsOriginal}
        motion={motion}
        moving={moving}
      />
      <PortraitControls
        flipped={flipped}
        onFlip={flip}
        original={original}
        onOriginal={() => {
          // The paper is on the front, so the change always shows.
          setFlipped(false);
          setWantsOriginal(true);
          setOriginal((now) => !now);
        }}
        onNearOriginal={() => setWantsOriginal(true)}
        moving={moving}
        onMoving={() => setMotion(moving ? "off" : "on")}
      />
    </div>
  );
}
