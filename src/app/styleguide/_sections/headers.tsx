import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/content/projects";
import { SgSection } from "../_components/sg";

export function HeadersSection() {
  return (
    <SgSection
      number="08"
      title="Section header"
      intro="With a count, with a link, and plain. The link uses the text-link hover and focus states. These examples render h3 elements so the page outline stays correct; the style is always h2."
    >
      <div className="flex flex-col gap-16">
        <SectionHeader as="h3" number="01" title="Work" count={projects.length} />
        <SectionHeader as="h3" number="02" title="Work" link={{ href: "/work", label: "All work" }} />
        <SectionHeader as="h3" number="03" title="About" />
      </div>
    </SgSection>
  );
}
