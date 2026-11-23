import { cn } from "@/lib/cn";
import { SgSection } from "../_components/sg";
import { TokenValue } from "../_components/token-value";

// DESIGN.md › Colour tokens. Swatch classes are written out in full so Tailwind generates them.
const COLOUR_TOKENS = [
  { name: "paper", use: "Page background", swatch: "bg-paper" },
  { name: "ink", use: "Text, 1px rules", swatch: "bg-ink" },
  { name: "accent", use: "Primary button, numbers, full stops", swatch: "bg-accent" },
  { name: "muted", use: "Secondary text", swatch: "bg-muted" },
  { name: "surface", use: "Image placeholders, inputs", swatch: "bg-surface" },
  { name: "grid-line", use: "Visible column lines (decoration only)", swatch: "bg-grid-line" },
] as const;

function SwatchPanel({ theme }: { theme: "light" | "dark" }) {
  return (
    // data-theme re-scopes the tokens, so the dark panel shows dark values on this light page.
    <div data-theme={theme} className="border border-ink bg-paper p-4 text-ink md:p-6">
      <p className="type-label">{theme === "light" ? "Light" : "Dark"}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
        {COLOUR_TOKENS.map((token) => (
          <li key={token.name}>
            <div className={cn("aspect-[4/3] border border-ink", token.swatch)} />
            <p className="mt-4 type-label">{token.name}</p>
            <p className="mt-1 font-mono">
              <TokenValue name={`--${token.name}`} />
            </p>
            <p className="mt-1 text-muted">{token.use}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ColourSection() {
  return (
    <SgSection
      number="01"
      title="Colour"
      intro="Six tokens, each with a light and a dark value. Utilities take the token name: bg-paper, text-ink, border-ink, text-accent and so on. Primary-button text uses paper, which gives the white (light) and near-black (dark) text DESIGN.md asks for."
    >
      <div className="flex flex-col gap-6">
        <SwatchPanel theme="light" />
        <SwatchPanel theme="dark" />
      </div>
    </SgSection>
  );
}
