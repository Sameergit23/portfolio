"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { VideoControl } from "@/components/ui/video-control";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/reduced-motion";

export type DemoVideoSource = {
  /** Silent MP4 in public/, e.g. "/videos/work/nexusai.mp4". */
  src: string;
  /** A lighter file for screens up to 767px. */
  smallSrc?: string;
  /** What the film shows, for people who can't see it. */
  label: string;
  /** How it was made, shown under the film. */
  caption: string;
};

type DemoVideoProps = {
  video: DemoVideoSource;
  /** The project's name, for the button: "Pause the ByteHUB video". */
  name: string;
  /** The still picture underneath: it shows until the film plays, and gives the box its size. */
  children: ReactNode;
  className?: string;
};

/** How much of the film must be on screen before it plays. */
const VISIBLE = 0.15;

const neverChanges = () => () => {};

/**
 * A silent screen recording laid over its still picture. It loads and plays only while it's on
 * screen, after the page itself has loaded, loops, and always has a Pause button. It waits for
 * Play with reduced motion or data saving on; without JavaScript the picture stays and a link
 * leads to the file.
 */
export function DemoVideo({ video, name, children, className }: DemoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  // Set once the visitor presses the button: from then on scrolling no longer starts the film.
  const chosen = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const ready = useSyncExternalStore(neverChanges, () => true, () => false);

  const play = useCallback(() => {
    const film = ref.current;
    if (!film) return;
    // Browsers only start silent films by themselves, and React doesn't write `muted` to the HTML.
    film.muted = true;
    film.play().catch(() => setPlaying(false));
  }, []);

  useEffect(() => {
    const film = ref.current;
    if (!film) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) film.pause();
        else if (!chosen.current && !prefersReducedMotion() && !connection?.saveData) play();
      },
      { threshold: VISIBLE },
    );

    const observe = () => observer.observe(film);
    if (document.readyState === "complete") observe();
    else window.addEventListener("load", observe, { once: true });
    return () => {
      window.removeEventListener("load", observe);
      observer.disconnect();
    };
  }, [play]);

  // The accent line along the bottom edge follows the film.
  useEffect(() => {
    if (!playing) return;
    let frame = requestAnimationFrame(function follow() {
      const film = ref.current;
      if (film?.duration && bar.current) {
        bar.current.style.transform = `scaleX(${film.currentTime / film.duration})`;
      }
      frame = requestAnimationFrame(follow);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  function toggle() {
    const film = ref.current;
    if (!film) return;
    if (film.paused) {
      chosen.current = false;
      play();
    } else {
      chosen.current = true;
      film.pause();
    }
  }

  return (
    <figure className={className}>
      <div className="relative">
        {children}
        <video
          ref={ref}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
          aria-label={video.label}
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          className={cn(
            "absolute inset-px size-[calc(100%-2px)] object-cover transition-opacity",
            !started && "opacity-0",
          )}
        >
          {video.smallSrc && (
            <source src={video.smallSrc} type="video/mp4" media="(max-width: 767px)" />
          )}
          <source src={video.src} type="video/mp4" />
        </video>
        <span
          ref={bar}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="absolute inset-x-px bottom-px h-1 origin-left bg-accent"
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted">
        <span className="min-w-0 flex-1 basis-60">{video.caption}</span>
        <VideoControl
          icon={playing ? "pause" : "play"}
          label={playing ? "Pause" : "Play"}
          of={`the ${name} video`}
          onClick={toggle}
          // Without JavaScript the button can't work, so it only appears once it can.
          className={cn("text-ink", !ready && "invisible")}
        />
        <noscript>
          <a href={video.src} className="underline underline-offset-4">
            Watch the {name} video
          </a>
        </noscript>
      </figcaption>
    </figure>
  );
}
