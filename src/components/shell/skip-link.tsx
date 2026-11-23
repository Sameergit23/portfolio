/** The first focusable element on every page: lets keyboard users jump past the top bar. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only type-label focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
    >
      Skip to content
    </a>
  );
}
