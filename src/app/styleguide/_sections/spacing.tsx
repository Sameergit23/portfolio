import { Grid } from "@/components/ui/grid";
import { cn } from "@/lib/cn";
import { SgSection, SpecList } from "../_components/sg";

// DESIGN.md › Grid and spacing. Bar classes are written out in full so Tailwind generates them.
const SCALE = [
  { px: "4px", step: "1", bar: "w-1" },
  { px: "8px", step: "2", bar: "w-2" },
  { px: "16px", step: "4", bar: "w-4" },
  { px: "24px", step: "6", bar: "w-6" },
  { px: "32px", step: "8", bar: "w-8" },
  { px: "48px", step: "12", bar: "w-12" },
  { px: "64px", step: "16", bar: "w-16" },
  { px: "96px", step: "24", bar: "w-24" },
  { px: "128px", step: "32", bar: "w-32" },
];

export function SpacingSection() {
  return (
    <SgSection
      number="03"
      title="Spacing"
      intro="The DESIGN.md scale is Tailwind’s 4px step, so p-1 is 4px and p-32 is 128px. Two named tokens cover the fluid values."
    >
      <div className="border-b border-ink">
        {SCALE.map(({ px, step, bar }) => (
          <Grid key={step} className="items-center border-t border-ink py-4">
            <p className="col-span-1 type-label">{px}</p>
            <p className="col-span-1">
              <code className="text-muted">{step}</code>
            </p>
            <div className="col-span-2 md:col-span-6 lg:col-span-10">
              <div className={cn("h-4 bg-ink", bar)} />
            </div>
          </Grid>
        ))}
      </div>

      <SpecList
        className="mt-12"
        items={[
          {
            term: "px-page",
            detail: (
              <>
                <code>clamp(20px, 3.4vw, 48px)</code>
                <span className="text-muted"> · container side padding</span>
                <span className="mt-2 block h-4 w-page bg-ink" />
              </>
            ),
          },
          {
            term: "pb-section",
            detail: (
              <>
                <code>clamp(64px, 8vw, 120px)</code>
                <span className="text-muted"> · section bottom padding</span>
                <span className="mt-2 block h-4 w-section bg-ink" />
              </>
            ),
          },
          {
            term: "h-11 / h-14",
            detail: (
              <>
                <code>44px / 56px</code>
                <span className="text-muted"> · minimum touch target / button height</span>
              </>
            ),
          },
        ]}
      />
    </SgSection>
  );
}
