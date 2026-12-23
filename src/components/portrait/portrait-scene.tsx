"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroPortrait } from "@/content/home";
import { FlipCard } from "./flip-card";
import { FloatingObjects, FloatingShadows } from "./floating-objects";
import { useParallax } from "./use-parallax";

/** How wide the frame renders: 4 of 12 columns from 1024px, 3 of 8 from 768px, up to 416px below. */
const SIZES = "(min-width: 1440px) 452px, (min-width: 1024px) 32vw, (min-width: 768px) 33vw, min(92vw, 436px)";

type PortraitSceneProps = {
  flipped: boolean;
  onFlip: () => void;
  /** Show the yellow paper of the original picture. */
  original: boolean;
  /** Load the yellow paper: someone is about to use it. */
  wantsOriginal: boolean;
  /** auto: follow the system's reduced-motion setting. on, off: the visitor chose. */
  motion: "auto" | "on" | "off";
  /** What `motion` comes to right now. */
  moving: boolean;
};

/**
 * A small device: under four cores, 2 GB of memory or less, or the visitor saves data. There the
 * objects stay still until Play is pressed, and their second pictures don't load.
 */
function isLowPowered() {
  const { hardwareConcurrency, deviceMemory, connection } = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return Boolean(connection?.saveData) || hardwareConcurrency < 4 || (deviceMemory ?? 8) <= 2;
}

const neverChanges = () => () => {};

/**
 * The portrait in depth: paper, shadow, Sameer and three objects, each moving by its own amount
 * as the pointer moves. A click or tap turns the card over; for the keyboard and screen readers,
 * the Flip portrait button below does the same.
 */
export function PortraitScene({ flipped, onFlip, original, wantsOriginal, motion, moving }: PortraitSceneProps) {
  const scene = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [lit, setLit] = useState(false);
  const [originalLoaded, setOriginalLoaded] = useState(false);
  const lowPowered = useSyncExternalStore(neverChanges, isLowPowered, () => false);
  useParallax(scene, moving && onScreen);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const turn = () => {
    // Selecting the text on the back isn't a click on the card.
    if (window.getSelection()?.isCollapsed === false) return;
    onFlip();
  };

  return (
    <div
      ref={scene}
      className="portrait-scene"
      data-flipped={flipped}
      data-paper={original ? "original" : "red"}
      data-motion={motion}
      data-still={!moving || !onScreen || (lowPowered && motion !== "on")}
      onClick={turn}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && moving && !lowPowered) setLit(true);
      }}
    >
      <div className="portrait-tilt">
        <FlipCard
          front={
            <>
              <div className="portrait-paper border border-ink">
                <div className="portrait-sheet">
                  <Image src={heroPortrait.paper.red} alt="" fill sizes={SIZES} loading="eager" className="object-cover" />
                  {wantsOriginal && (
                    <Image
                      src={heroPortrait.paper.original}
                      alt=""
                      fill
                      sizes={SIZES}
                      loading="eager"
                      onLoad={() => setOriginalLoaded(true)}
                      data-loaded={originalLoaded}
                      className="portrait-sheet-original object-cover"
                    />
                  )}
                </div>
                <div className="portrait-sheen" />
                <div className="portrait-cast" />
              </div>
              <div className="portrait-window">
                <div className="portrait-figure">
                  <div aria-hidden="true" className="portrait-contact" />
                  <Image
                    src={heroPortrait.src}
                    alt={heroPortrait.alt}
                    width={heroPortrait.width}
                    height={heroPortrait.height}
                    sizes={SIZES}
                    loading="eager"
                    fetchPriority="high"
                    className="relative h-auto w-full"
                  />
                </div>
              </div>
              <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
                <FloatingShadows />
              </div>
            </>
          }
          back={<PortraitBack />}
        />
        <FloatingObjects lit={lit} />
      </div>
    </div>
  );
}

/** The back of the card: how it began, white on near-black in both themes. */
function PortraitBack() {
  const { label, title, text, name, role } = heroPortrait.back;
  return (
    <div
      data-theme="dark"
      className="flex size-full flex-col justify-between gap-3 border border-ink bg-paper p-[8cqw] text-ink"
    >
      <p className="flex items-center gap-2.5 type-label">
        <span aria-hidden="true" className="size-2 bg-accent" />
        {label}
      </p>
      <div className="flex flex-col gap-[4cqw]">
        <p className="portrait-back-title">
          {title}
          <span className="text-accent">.</span>
        </p>
        <p className="portrait-back-text">{text}</p>
      </div>
      <p className="portrait-back-text border-t border-ink pt-[3cqw]">
        <span className="block font-semibold">{name}</span>
        <span className="text-muted">{role}</span>
      </p>
    </div>
  );
}
