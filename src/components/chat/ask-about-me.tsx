"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useCommandPalette } from "@/components/command/command-palette";
import { chatCopy } from "@/content/chat";

// The panel (conversation, form, streaming) loads apart from the page, only once someone looks
// set to use it: the button hovered, focused or touched, or the chat opened.
const ChatPanel = lazy(() => import("./chat-panel").then((mod) => ({ default: mod.ChatPanel })));

/**
 * "Ask about me": the fixed button bottom right that opens the chat panel (ChatPanel), and the
 * same action in the command palette. Mounted by the root layout only when the AI provider is
 * configured. It steps aside while the portrait's controls pass behind it (portrait-controls.tsx).
 */
export function AskAboutMe() {
  const { registerAsk } = useCommandPalette();
  const [open, setOpen] = useState(false);
  /** The panel has been asked for, so its code loads and it stays mounted from then on. */
  const [wanted, setWanted] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // The palette's "Ask about me" action. It closes the palette first; opening on the next
  // frame lets that finish, so focus comes back to the palette's trigger afterwards.
  useEffect(
    () =>
      registerAsk(() =>
        requestAnimationFrame(() => {
          setWanted(true);
          setOpen(true);
        }),
      ),
    [registerAsk],
  );

  const preload = () => setWanted(true);

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        onPointerEnter={preload}
        onFocus={preload}
        onTouchStart={preload}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="wipe fixed right-page bottom-6 z-40 inline-flex h-11 items-center border border-paper bg-ink px-4 type-label text-paper transition-[color,border-color,opacity,visibility] wipe-paper hover:border-ink hover:text-ink in-data-corner-taken:invisible in-data-corner-taken:opacity-0"
      >
        {chatCopy.launcher}
      </button>
      {wanted && (
        <Suspense fallback={null}>
          <ChatPanel open={open} onClose={() => setOpen(false)} launcherRef={launcherRef} />
        </Suspense>
      )}
    </>
  );
}
