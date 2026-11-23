let holders = 0;

/**
 * Stops the page scrolling behind a modal (the menu, the command palette), padding by the
 * scrollbar's width so nothing shifts when it disappears. Returns a release function. The page
 * scrolls again once every holder has released, so two modals can overlap safely, and calling a
 * release twice does nothing.
 */
export function lockScroll(): () => void {
  if (holders === 0) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.body.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : "";
  }
  holders++;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    holders--;
    if (holders === 0) {
      document.documentElement.style.overflow = "";
      document.body.style.paddingRight = "";
    }
  };
}
