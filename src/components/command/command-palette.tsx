"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { useMenu } from "@/components/shell/menu-provider";
import { lockScroll } from "@/lib/scroll-lock";
import type { PaletteCommandsProps } from "./palette-commands";
import { useCurrentPath } from "@/lib/use-current-path";

export type PaletteProject = {
  slug: string;
  no: string;
  title: string;
  oneLine: string;
  tags: string[];
};

export type PalettePost = {
  slug: string;
  title: string;
  /** As shown, e.g. "23 Nov 2026". */
  date: string;
  tags: string[];
};

type CommandPaletteContextValue = {
  openPalette: () => void;
  /** Starts loading the results ahead of an open, e.g. when the ⌘K button is hovered. */
  preloadPalette: () => void;
  /**
   * Adds "Ask about me" to the actions while the AI chat is mounted: pass the function that
   * opens it; call the returned function to take the action away again.
   */
  registerAsk: (openChat: () => void) => () => void;
};

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(null);

export function useCommandPalette(): CommandPaletteContextValue {
  const context = use(CommandPaletteContext);
  if (!context) throw new Error("useCommandPalette must be used inside <CommandPaletteProvider>.");
  return context;
}

/** Fields where Cmd/Ctrl+K belongs to the person typing, so the shortcut leaves them alone. */
const TEXT_FIELD =
  'input:not([type=checkbox], [type=radio], [type=button], [type=submit], [type=reset], [type=range], [type=color], [type=file]), textarea, select, [contenteditable]:not([contenteditable="false"])';

const isTypingIn = (target: EventTarget | null) =>
  target instanceof Element && target.closest(TEXT_FIELD) !== null;

const isShortcut = (event: KeyboardEvent) =>
  event.key.toLowerCase() === "k" &&
  (event.metaKey || event.ctrlKey) &&
  !event.altKey &&
  !event.shiftKey &&
  !event.repeat;

// The search field and results (cmdk and the code it brings, about 19 KB gzipped) load apart
// from the page, since most visits never open the palette: only once someone looks set to
// use it (Ctrl or ⌘ pressed, the ⌘K button hovered or focused) or opens it.
type PaletteCommandsComponent = (props: PaletteCommandsProps) => ReactNode;
type CommandsState = { Commands: PaletteCommandsComponent | null; failed: boolean };

const NOT_LOADED: CommandsState = { Commands: null, failed: false };
let commandsState = NOT_LOADED;
let commandsRequest: Promise<void> | null = null;
const commandsListeners = new Set<() => void>();

function setCommandsState(next: CommandsState) {
  commandsState = next;
  commandsListeners.forEach((listener) => listener());
}

/** Starts loading the results once; after a failed attempt, the next call tries again. */
function loadCommands() {
  if (commandsRequest) return;
  if (commandsState.failed) setCommandsState(NOT_LOADED);
  commandsRequest = import("./palette-commands").then(
    ({ PaletteCommands }) => setCommandsState({ Commands: PaletteCommands, failed: false }),
    () => {
      commandsRequest = null;
      setCommandsState({ Commands: null, failed: true });
    },
  );
}

function subscribeToCommands(onChange: () => void) {
  commandsListeners.add(onChange);
  return () => {
    commandsListeners.delete(onChange);
  };
}

const useCommands = () => useSyncExternalStore(subscribeToCommands, () => commandsState, () => NOT_LOADED);

type Announcement = { text: string; visible: boolean };

type CommandPaletteProviderProps = {
  projects: PaletteProject[];
  posts: PalettePost[];
  children: ReactNode;
};

/**
 * The command palette: opens with Cmd+K (Mac) or Ctrl+K, or from useCommandPalette(). Holds the
 * shortcut, the open state and a status line that announces results such as "Email copied".
 */
export function CommandPaletteProvider({ projects, posts, children }: CommandPaletteProviderProps) {
  const menu = useMenu();
  const pathname = useCurrentPath();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const [ask, setAsk] = useState<{ openChat: () => void } | null>(null);
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);

  // Close after any navigation (a palette link, back/forward). Adjusting state while
  // rendering avoids an extra effect pass.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  const openPalette = () => {
    loadCommands();
    if (!menu.open) {
      setOpen(true);
      return;
    }
    // The menu is a modal dialog too: let it close and hand focus back first.
    menu.closeMenu();
    requestAnimationFrame(() => setOpen(true));
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    // Ctrl or ⌘ goes down a moment before K: start loading the results then.
    if (event.key === "Control" || event.key === "Meta") loadCommands();
    if (!isShortcut(event)) return;
    if (open) {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (isTypingIn(event.target)) return;
    event.preventDefault();
    openPalette();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);

  useEffect(() => {
    if (!announcement) return;
    const timer = window.setTimeout(() => setAnnouncement(null), 2500);
    return () => window.clearTimeout(timer);
  }, [announcement]);

  const registerAsk = useCallback((openChat: () => void) => {
    setAsk({ openChat });
    return () => setAsk(null);
  }, []);

  // Actions close the palette first. Its modal dialog makes the rest of the page inert, this
  // status line included, and a change made there before it has closed isn't read out.
  const announce = (text: string, visible = false) => {
    window.setTimeout(() => setAnnouncement({ text, visible }), 0);
  };

  return (
    <CommandPaletteContext value={{ openPalette, preloadPalette: loadCommands, registerAsk }}>
      {children}
      <PaletteDialog
        open={open}
        onClose={() => setOpen(false)}
        projects={projects}
        posts={posts}
        ask={ask?.openChat}
        announce={announce}
      />
      {/* Results of actions, for screen readers; shown as a brief note when it's worth seeing. */}
      <p
        role="status"
        className={
          announcement?.visible
            ? "fixed inset-x-0 bottom-6 z-[70] mx-auto w-fit border border-ink bg-ink px-4 py-3 type-label text-paper"
            : "sr-only"
        }
      >
        {announcement?.text}
      </p>
    </CommandPaletteContext>
  );
}

type PaletteDialogProps = Omit<PaletteCommandsProps, "inputRef"> & { open: boolean };

/**
 * DESIGN.md-style panel on a native modal <dialog>, like the menu: the page behind is inert,
 * Esc or a click on the dimmed area closes it, focus starts in the search field and returns
 * to wherever it was. The results only mount while open, so each visit starts a fresh search.
 */
function PaletteDialog({ open, onClose, projects, posts, ask, announce }: PaletteDialogProps) {
  const { Commands, failed } = useCommands();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const releaseScroll = useRef<(() => void) | null>(null);
  const pressStartedOutside = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (dialog.open) return;
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      releaseScroll.current = lockScroll();
      inputRef.current?.focus();
      return;
    }
    if (dialog.open) dialog.close();
    if (!releaseScroll.current) return;
    releaseScroll.current();
    releaseScroll.current = null;
    returnFocus.current?.focus();
    returnFocus.current = null;
  }, [open]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault(); // Esc: close through state, so focus and scroll are restored
    onClose();
  };

  // A click on the dimmed area (the dialog itself, outside the panel) closes it, but only
  // when the press started there too, so selecting text and releasing outside doesn't.
  const handleMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    pressStartedOutside.current = event.target === event.currentTarget;
  };
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressStartedOutside.current && event.target === event.currentTarget) onClose();
  };

  // The search field is the only focusable element: keep Tab from leaving the dialog.
  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Tab") event.preventDefault();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onCancel={handleCancel}
      onClose={onClose}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      // Full-screen and dimmed (ink in light mode; in dark mode ink is pale, so paper dims instead).
      className="fixed inset-0 z-[60] m-0 size-full max-h-none max-w-none overflow-y-auto border-0 bg-ink/40 p-0 px-page pt-[12vh] text-ink backdrop:bg-transparent open:animate-[fade-in_var(--duration-reduced)_var(--ease-standard)_both] dark:bg-paper/70"
    >
      {open && (
        <div className="mx-auto max-w-[640px] border border-ink bg-paper">
          {Commands ? (
            <Commands
              inputRef={inputRef}
              onClose={onClose}
              projects={projects}
              posts={posts}
              ask={ask}
              announce={announce}
            />
          ) : (
            // Only seen if the palette opens before its results have arrived.
            <p
              role="status"
              className="flex min-h-14 items-center px-4 font-mono text-[12px] font-medium tracking-[0.06em] text-muted uppercase"
            >
              {failed ? "Couldn’t load the commands. Press Esc and try again." : "Loading…"}
            </p>
          )}
        </div>
      )}
    </dialog>
  );
}
