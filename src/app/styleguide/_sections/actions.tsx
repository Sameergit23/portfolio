import { FOOTER_BLOCK } from "@/components/shell/footer";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { SgSection, StateDemo } from "../_components/sg";

const FOCUS_RING = "2px ink outline, 3px offset. Press Tab to see it on the live example.";

export function ActionsSection() {
  return (
    <SgSection
      number="06"
      title="Buttons & links"
      intro="Button renders <a> when it has an href and <button> when it doesn’t. All transitions run 200ms on the DESIGN.md easing."
    >
      <div className="border-b border-ink">
        <StateDemo
          name="Button · primary · link"
          focusPreview={
            <Button href="/contact" className="focus-ring">
              Start a project
            </Button>
          }
          focus={FOCUS_RING}
          hover="Background turns ink; the label stays paper."
        >
          <Button href="/contact">Start a project</Button>
        </StateDemo>

        <StateDemo
          name="Button · secondary · button"
          focusPreview={
            <Button variant="secondary" arrow="down" className="focus-ring">
              Download résumé
            </Button>
          }
          focus={FOCUS_RING}
          hover="Background turns ink and the label turns paper."
        >
          <Button variant="secondary" arrow="down">
            Download résumé
          </Button>
        </StateDemo>

        <StateDemo
          name="Text link · internal"
          focusPreview={
            <TextLink href="/work" className="focus-ring">
              See all work
            </TextLink>
          }
          focus={FOCUS_RING}
          hover="Text and underline turn accent."
        >
          <TextLink href="/work">See all work</TextLink>
        </StateDemo>

        <StateDemo
          name="Text link · external"
          focusPreview={
            <TextLink href="https://github.com/Sameergit23" className="focus-ring">
              github.com/Sameergit23
            </TextLink>
          }
          focus={FOCUS_RING}
          hover="Text and underline turn accent."
        >
          <TextLink href="https://github.com/Sameergit23">github.com/Sameergit23</TextLink>
        </StateDemo>
      </div>

      {/* The inverse tone, on the footer's block: ink in light mode, surface in dark. */}
      <div className={cn("mt-12 p-6 md:p-8", FOOTER_BLOCK)}>
        <p className="type-label">On ink · inverse tone (footer)</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button tone="inverse" href="/contact">
            Start a project
          </Button>
          <Button tone="inverse" variant="secondary" arrow="down">
            Download résumé
          </Button>
          <TextLink tone="inverse" href="/work">
            See all work
          </TextLink>
        </div>
        <p className="mt-6">
          Hover: buttons invert to paper and the link’s underline fades. Focus rings turn paper
          inside the block.
        </p>
      </div>
    </SgSection>
  );
}
