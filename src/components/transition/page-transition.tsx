"use client";

import { useAnimate } from "motion/react";
import { useRouter } from "next/navigation";
import {
  createContext,
  use,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import { DURATION, EASE } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import { useCurrentPath } from "@/lib/use-current-path";

/** DESIGN.md › Motion: the wipe is 900ms, half to cover the old page and half to uncover the new. */
const HALF = DURATION.slow / 2;
/** If a navigation never lands, uncover anyway so the screen can't stay covered. */
const SAFETY_TIMEOUT_MS = 6000;

type Phase = "idle" | "covering" | "covered" | "uncovering";

type PageTransition = {
  /** Cover the screen, navigate, then uncover once the new page has rendered. */
  navigate: (href: string) => void;
  /** Skip the wipe on the next route change (the menu animates its own exit instead). */
  skipNextTransition: () => void;
};

const PageTransitionContext = createContext<PageTransition | null>(null);

/** The page-transition controls, or null outside the provider (links then navigate normally). */
export function usePageTransition(): PageTransition | null {
  return use(PageTransitionContext);
}

/**
 * DESIGN.md page change: a solid accent block wipes across the screen on every route change —
 * in from the left, covering, out to the right. The block never takes pointer events.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = useCurrentPath();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const phase = useRef<Phase>("idle");
  const skipNext = useRef(false);
  const previousPathname = useRef(pathname);
  const safetyTimer = useRef<number | undefined>(undefined);

  const cover = () =>
    animate(scope.current, { x: ["-100%", "0%"] }, { duration: HALF, ease: EASE });

  const uncover = async () => {
    window.clearTimeout(safetyTimer.current);
    phase.current = "uncovering";
    await animate(scope.current, { x: "100%" }, { duration: HALF, ease: EASE });
    animate(scope.current, { x: "-100%" }, { duration: 0 }); // park off-screen, ready for the next one
    phase.current = "idle";
  };

  const navigate = async (href: string) => {
    if (phase.current !== "idle") return;
    // Read at each navigation, so an OS setting changed mid-visit applies straight away.
    if (prefersReducedMotion()) {
      router.push(href);
      return;
    }
    phase.current = "covering";
    await cover();
    phase.current = "covered";
    router.push(href);
    safetyTimer.current = window.setTimeout(() => {
      if (phase.current === "covered") void uncover();
    }, SAFETY_TIMEOUT_MS);
  };

  const onRouteChange = useEffectEvent(() => {
    if (skipNext.current) {
      skipNext.current = false;
      return;
    }
    if (prefersReducedMotion()) {
      const main = document.getElementById("main");
      if (main) animate(main, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
      return;
    }
    if (phase.current === "covered") {
      void uncover();
    } else if (phase.current === "idle") {
      // A navigation that didn't go through navigate() (back/forward): play the whole wipe.
      phase.current = "covering";
      void cover().then(uncover);
    }
  });

  // A layout effect reacts to the new page before the browser paints it.
  useLayoutEffect(() => {
    if (pathname === previousPathname.current) return;
    previousPathname.current = pathname;
    onRouteChange();
  }, [pathname]);

  const value: PageTransition = {
    navigate: (href) => void navigate(href),
    skipNextTransition: () => {
      skipNext.current = true;
    },
  };

  return (
    <PageTransitionContext value={value}>
      {children}
      <div
        ref={scope}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] bg-accent"
        style={{ transform: "translateX(-100%)" }}
      />
    </PageTransitionContext>
  );
}
