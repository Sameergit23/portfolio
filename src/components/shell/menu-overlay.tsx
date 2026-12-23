"use client";

import { stagger, useAnimate } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type RefObject, type SyntheticEvent } from "react";
import { ShortcutKeys } from "@/components/command/shortcut-keys";
import { usePageTransition } from "@/components/transition/page-transition";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { TextLink } from "@/components/ui/text-link";
import { navigation, site } from "@/content/site";
import { DURATION, EASE, MENU_LINKS_DELAY, STAGGER } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";
import { lockScroll } from "@/lib/scroll-lock";
import { trapFocus } from "@/lib/trap-focus";
import { Clock } from "./clock";
import type { MenuCloseReason } from "./menu-provider";
import { ThemeToggle } from "./theme-toggle";
import { useCurrentPath } from "@/lib/use-current-path";

// DESIGN.md › Motion: the overlay slides down in 600ms and the links rise with a 60ms stagger.
// After a menu link is followed it exits right instead, in step with the page wipe's second half.
const EXIT_RIGHT = DURATION.slow / 2;

type MenuOverlayProps = {
  open: boolean;
  closeReason: MenuCloseReason;
  onClose: (reason: MenuCloseReason) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

/**
 * DESIGN.md full-screen menu: accent background, white text, giant numbered links and a side
 * column with the badge and contact links. Built on a native modal <dialog>, so the rest of
 * the page is inert; focus starts on Close, Tab cycles inside, Esc closes, and focus returns
 * to the Menu button.
 */
export function MenuOverlay({ open, closeReason, onClose, triggerRef }: MenuOverlayProps) {
  const pathname = useCurrentPath();
  const transition = usePageTransition();
  // Live: re-runs the effect below if the OS setting changes while the menu is open.
  const reduceMotion = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  /** Releases this menu's hold on page scrolling (src/lib/scroll-lock.ts). */
  const releaseScroll = useRef<(() => void) | null>(null);
  const [scope, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    const dialog = dialogRef.current;
    const panel = scope.current;
    if (!dialog || !panel) return;

    if (open) {
      // Reopened while the last close was still animating out: make it modal again.
      if (dialog.open && !dialog.matches(":modal")) dialog.close();
      dialog.inert = false;
      if (!dialog.open) {
        dialog.showModal();
        releaseScroll.current ??= lockScroll();
      }
      closeButtonRef.current?.focus();
      if (reduceMotion) {
        animate(panel, { x: "0%", y: "0%" }, { duration: 0 });
        animate("[data-menu-link]", { y: "0%" }, { duration: 0 });
        animate(panel, { opacity: [0, 1] }, { duration: DURATION.reduced, ease: EASE });
      } else {
        animate("[data-menu-link]", { y: "110%" }, { duration: 0 });
        animate(panel, { y: ["-100%", "0%"] }, { duration: DURATION.base, ease: EASE });
        animate(
          "[data-menu-link]",
          { y: ["110%", "0%"] },
          {
            duration: DURATION.base,
            ease: EASE,
            delay: stagger(STAGGER.menuLink, { startDelay: MENU_LINKS_DELAY }),
          },
        );
      }
      return;
    }

    if (!dialog.open) return;
    // Hand the page back straight away, so the exit animation never blocks a click: swap the
    // modal dialog for a non-modal, inert one that the pointer and Tab pass straight through.
    dialog.close();
    dialog.inert = true;
    dialog.show();
    releaseScroll.current?.();
    releaseScroll.current = null;
    triggerRef.current?.focus();

    let cancelled = false;
    const exit = reduceMotion
      ? animate(panel, { opacity: 0 }, { duration: DURATION.reduced, ease: EASE })
      : closeReason === "navigate"
        ? animate(panel, { x: "100%" }, { duration: EXIT_RIGHT, ease: EASE })
        : animate(panel, { y: "-100%" }, { duration: DURATION.base, ease: EASE });
    void exit.then(() => {
      if (cancelled) return;
      dialog.close();
      dialog.inert = false;
      animate(panel, { x: "0%", y: "-100%", opacity: 1 }, { duration: 0 });
    });
    return () => {
      cancelled = true;
    };
  }, [open, closeReason, reduceMotion, animate, scope, triggerRef]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault(); // Esc: run the exit animation instead of closing instantly
    onClose("dismiss");
  };

  const handleNativeClose = (event: SyntheticEvent<HTMLDialogElement>) => {
    // Our own close() calls are followed by show() or showModal(), so the dialog is open again
    // by the time this runs. Only a close the browser made by itself (e.g. Esc pressed twice)
    // gets here with it shut: stay in sync with that one.
    if (event.currentTarget.open) return;
    releaseScroll.current?.();
    releaseScroll.current = null;
    if (open) onClose("dismiss");
  };

  const handleCurrentPageClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault(); // already on this page: nothing to load, just close
    onClose("dismiss");
  };

  return (
    <dialog
      ref={dialogRef}
      id="site-menu"
      aria-labelledby="site-menu-title"
      // Always accent with white text (DESIGN.md): the light token scope gives exactly that.
      data-theme="light"
      onCancel={handleCancel}
      onClose={handleNativeClose}
      onKeyDown={trapFocus}
      // z-50 only matters while it animates out as a non-modal dialog, outside the top layer.
      className="fixed inset-0 z-50 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-paper focus-ring-paper backdrop:bg-transparent"
    >
      <div
        ref={scope}
        className="h-full overflow-y-auto overscroll-contain bg-accent"
        style={{ transform: "translateY(-100%)" }}
      >
        <Container className="flex min-h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <h2 id="site-menu-title" className="type-label">
              Menu
            </h2>
            <div className="flex items-center gap-4">
              {/* Below 1280px the theme toggle moves here from the top bar, still before the button. */}
              <ThemeToggle tone="inverse" className="xl:hidden" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onClose("dismiss")}
                className="wipe relative inline-flex h-11 items-center gap-2 border border-paper px-4 type-label transition-colors wipe-paper hover:text-accent"
              >
                Close<span className="sr-only"> menu</span>
                <span aria-hidden="true" className="turn-on-hover">
                  ×
                </span>
              </button>
            </div>
          </div>

          {/* Tight vertical spacing so all six links fit a 1440×900 screen without scrolling. */}
          <Grid className="flex-1 content-start gap-y-12 py-6">
            <nav aria-label="Main" className="col-span-4 md:col-span-8">
              <ol>
                {navigation.map(({ number, label, href }) => {
                  const exact = pathname === href;
                  const current = exact || (href !== "/" && pathname.startsWith(`${href}/`));
                  return (
                    <li key={href} className="border-t border-paper">
                      <Link
                        href={href}
                        aria-current={exact ? "page" : current ? "true" : undefined}
                        onClick={exact ? handleCurrentPageClick : undefined}
                        // The menu's own exit replaces the page wipe.
                        onNavigate={() => transition?.skipNextTransition()}
                        className="group relative flex items-baseline gap-4 md:gap-8"
                      >
                        {/* Hover or focus: a 4px rule draws along the bottom of the row. */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 draw-line [--line-weight:4px]"
                        />
                        <span aria-hidden="true" className="w-6 shrink-0 type-label md:w-12">
                          {number}
                        </span>
                        <span className="overflow-clip">
                          <span
                            data-menu-link
                            className="block font-display text-[length:clamp(48px,7.6vw,116px)] leading-[1.1] font-semibold tracking-[-0.035em]"
                          >
                            {label}
                          </span>
                        </span>
                        {current && (
                          <span aria-hidden="true" className="ml-auto flex items-center gap-2 type-label">
                            <span className="size-2 bg-paper" />
                            Current
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="col-span-4 flex flex-col items-start gap-6 md:col-span-8 lg:col-span-3 lg:col-start-10">
              <Badge tone="inverse">{site.availability}</Badge>
              <ul>
                <li>
                  <TextLink
                    tone="inverse"
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-11 items-center"
                  >
                    {site.email}
                  </TextLink>
                </li>
                {site.social.map(({ label, href }) => (
                  <li key={href}>
                    <TextLink tone="inverse" href={href} className="inline-flex min-h-11 items-center">
                      {label}
                    </TextLink>
                  </li>
                ))}
                <li>
                  <TextLink
                    tone="inverse"
                    href={site.resume.href}
                    download={site.resume.download || undefined}
                    className="inline-flex min-h-11 items-center gap-2"
                  >
                    Résumé
                    {site.resume.srSuffix && <span className="sr-only">{site.resume.srSuffix}</span>}
                    <ArrowIcon direction={site.resume.arrow} className="size-3" />
                  </TextLink>
                </li>
              </ul>
            </div>
          </Grid>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-paper py-4">
            <Clock />
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <p className="type-label">
                <ShortcutKeys /> to search
              </p>
              <p className="type-label">Press Esc to close</p>
            </div>
          </div>
        </Container>
      </div>
    </dialog>
  );
}
