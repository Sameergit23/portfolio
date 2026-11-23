import { Grid } from "@/components/ui/grid";
import { Stat } from "@/components/ui/stat";
import { projects } from "@/content/projects";
import { SgSection } from "../_components/sg";

export function StatsSection() {
  return (
    <SgSection
      number="10"
      title="Stat"
      intro="Real figures only: 55+ comes from DESIGN.md and the project count from src/content/projects.ts."
    >
      <Grid className="gap-y-12">
        <Stat className="col-span-2 lg:col-span-3" value="55+" label="Students taught offline" />
        <Stat
          className="col-span-2 lg:col-span-3"
          value={String(projects.length).padStart(2, "0")}
          label="Projects"
        />
      </Grid>
    </SgSection>
  );
}
