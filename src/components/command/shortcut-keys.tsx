/**
 * The command palette shortcut as the visitor's keyboard labels it: ⌘K on Apple devices,
 * Ctrl K elsewhere. Both are in the markup and CSS shows one (the `mac:` variant), so the
 * label is right on the first paint and never flickers.
 */
export function ShortcutKeys() {
  return (
    <kbd className="font-mono">
      <span className="mac:hidden">Ctrl K</span>
      <span className="hidden mac:inline">⌘K</span>
    </kbd>
  );
}
