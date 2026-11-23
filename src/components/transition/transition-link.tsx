"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "./page-transition";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

/**
 * next/link that plays the page wipe: a client-side navigation to another page covers the
 * screen first, then navigates. New-tab clicks, downloads and same-page links work as usual.
 */
export function TransitionLink({ href, onNavigate, ...props }: TransitionLinkProps) {
  const transition = usePageTransition();

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        onNavigate?.(event);
        if (!transition) return;
        const target = new URL(href, window.location.href);
        if (target.pathname === window.location.pathname) return;
        event.preventDefault();
        transition.navigate(`${target.pathname}${target.search}${target.hash}`);
      }}
      {...props}
    />
  );
}
