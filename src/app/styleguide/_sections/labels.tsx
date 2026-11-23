import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import { SgSection, SpecList } from "../_components/sg";

export function LabelsSection() {
  return (
    <SgSection
      number="07"
      title="Badge & tags"
      intro="Not interactive, so they have no hover or focus states."
    >
      <SpecList
        items={[
          { term: "Badge", detail: <Badge>Open to fresher roles &amp; freelance</Badge> },
          {
            term: "Badge · inverse (menu)",
            detail: (
              <span data-theme="light" className="inline-block bg-accent p-4 text-paper">
                <Badge tone="inverse">Open to fresher roles &amp; freelance</Badge>
              </span>
            ),
          },
          { term: "Tag · outline", detail: <Tag>Open source</Tag> },
          { term: "Tag · filled", detail: <Tag variant="filled">Live product</Tag> },
        ]}
      />
    </SgSection>
  );
}
