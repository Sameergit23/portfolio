"use client";

import { createContext, use, useRef, useState, type ReactNode, type RefObject } from "react";
import { MenuOverlay } from "./menu-overlay";
import { useCurrentPath } from "@/lib/use-current-path";

/** Why the menu closed: picks the exit animation. */
export type MenuCloseReason = "dismiss" | "navigate";

type MenuContextValue = {
  open: boolean;
  openMenu: () => void;
  /** Closes it as if dismissed (the command palette uses it to take the menu's place). */
  closeMenu: () => void;
  /** The Menu button, where focus returns when the menu closes. */
  triggerRef: RefObject<HTMLButtonElement | null>;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenu(): MenuContextValue {
  const context = use(MenuContext);
  if (!context) throw new Error("useMenu must be used inside <MenuProvider>.");
  return context;
}

/** Holds the menu's open state, renders the overlay, and closes it after every navigation. */
export function MenuProvider({ children }: { children: ReactNode }) {
  const pathname = useCurrentPath();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState<{ open: boolean; closeReason: MenuCloseReason }>({
    open: false,
    closeReason: "dismiss",
  });
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close after navigating. Adjusting state while rendering avoids an extra effect pass.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (menu.open) setMenu({ open: false, closeReason: "navigate" });
  }

  const openMenu = () => setMenu({ open: true, closeReason: "dismiss" });
  const closeMenu = (closeReason: MenuCloseReason) => setMenu({ open: false, closeReason });

  return (
    <MenuContext
      value={{ open: menu.open, openMenu, closeMenu: () => closeMenu("dismiss"), triggerRef }}
    >
      {children}
      <MenuOverlay
        open={menu.open}
        closeReason={menu.closeReason}
        onClose={closeMenu}
        triggerRef={triggerRef}
      />
    </MenuContext>
  );
}
