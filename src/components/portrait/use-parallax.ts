"use client";

import { useEffect, type RefObject } from "react";

/** How long the scene takes to cover most of the way to the pointer, in ms. */
const LAG = 130;
/** Below this the scene has arrived, and the frames stop until the pointer moves again. */
const SETTLED = 0.0015;

/**
 * Follows the pointer: sets --px and --py on the scene, from -1 (left, top) to 1, easing towards
 * them frame by frame. A mouse counts anywhere in the section around the scene; a finger only
 * while it drags on the scene. It returns to the middle when the pointer leaves or `active` ends,
 * and runs no frames at rest.
 */
export function useParallax(scene: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const element = scene.current;
    if (!element || !active) return;
    const area = element.closest("section") ?? element;

    let pointer: { x: number; y: number } | null = null;
    let x = Number(element.style.getPropertyValue("--px")) || 0;
    let y = Number(element.style.getPropertyValue("--py")) || 0;
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      // The scene itself never tilts (the layers inside it do), so its box is a steady reference.
      const box = pointer && element.getBoundingClientRect();
      const targetX = box && pointer ? Math.tanh((pointer.x - box.left - box.width / 2) / box.width) : 0;
      const targetY = box && pointer ? Math.tanh((pointer.y - box.top - box.height / 2) / box.height) : 0;
      const step = 1 - Math.exp(-Math.min(now - last, 64) / LAG);
      last = now;
      x += (targetX - x) * step;
      y += (targetY - y) * step;
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > SETTLED;
      if (!moving) [x, y] = [targetX, targetY];
      element.style.setProperty("--px", x.toFixed(4));
      element.style.setProperty("--py", y.toFixed(4));
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && !element.contains(event.target as Node)) return;
      pointer = { x: event.clientX, y: event.clientY };
      start();
    };
    const release = (event?: Event) => {
      if (event instanceof PointerEvent && event.type === "pointerup" && event.pointerType === "mouse") return;
      pointer = null;
      start();
    };

    area.addEventListener("pointermove", follow, { passive: true });
    const ends = ["pointerleave", "pointercancel", "pointerup"] as const;
    for (const type of ends) area.addEventListener(type, release);
    return () => {
      area.removeEventListener("pointermove", follow);
      for (const type of ends) area.removeEventListener(type, release);
      // Paused or gone: finish easing back to the middle.
      release();
    };
  }, [scene, active]);
}
