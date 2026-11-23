import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { GridLines } from "@/components/ui/grid-lines";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";
import { SgSection, SpecList } from "../_components/sg";

// Twelve numbered cells; the extra ones hide where the grid has 4 or 8 columns.
const CELLS = Array.from({ length: 12 }, (_, index) => ({
  label: String(index + 1).padStart(2, "0"),
  visibility: index < 4 ? "" : index < 8 ? "hidden md:block" : "hidden lg:block",
}));

export function GridSection() {
  return (
    <SgSection
      number="04"
      title="Grid"
      intro="<Container> centres the content column; <Grid> lays the columns inside it. Resize the window to see 4, 8 and 12 columns."
    >
      <Grid>
        {CELLS.map(({ label, visibility }) => (
          <div key={label} className={cn("bg-surface py-6 text-center type-label", visibility)}>
            {label}
          </div>
        ))}
      </Grid>
      <SpecList
        className="mt-12"
        items={[
          { term: "Mobile", detail: "4 columns · 16px gutter · below 768px" },
          { term: "Tablet", detail: "8 columns · 20px gutter · from 768px" },
          { term: "Desktop", detail: "12 columns · 24px gutter · from 1024px" },
          {
            term: "Container",
            detail: "Content up to 1344px wide, centred · side padding clamp(20px, 3.4vw, 48px)",
          },
        ]}
      />
    </SgSection>
  );
}

export function GridLinesSection() {
  return (
    <section className="pb-section">
      <Container>
        <SectionHeader number="05" title="Grid lines" />
      </Container>
      {/* Full-bleed band, like the hero: GridLines fills its relative + isolate parent. */}
      <div className="relative isolate mt-12 border-y border-ink">
        <GridLines />
        <Container className="py-24">
          <Grid>
            <div className="col-span-4 md:col-span-6 lg:col-span-8">
              <p className="type-label">GridLines · aria-hidden</p>
              <p className="mt-6 type-h1">
                Column lines sit behind the content<span className="text-accent">.</span>
              </p>
            </div>
          </Grid>
        </Container>
      </div>
    </section>
  );
}
