import type { ReactNode } from "react";

type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
};

/**
 * A card with two sides that turns on its vertical axis when the scene around it has
 * data-flipped="true" (src/app/portrait.css). Only the side facing the visitor is visible, to
 * screen readers too, and they hear the back when it arrives.
 */
export function FlipCard({ front, back }: FlipCardProps) {
  return (
    <div className="portrait-card">
      <div aria-hidden="true" className="portrait-ground" />
      <div className="portrait-face portrait-front">{front}</div>
      <div aria-live="polite" className="portrait-face portrait-back">
        {back}
      </div>
    </div>
  );
}
