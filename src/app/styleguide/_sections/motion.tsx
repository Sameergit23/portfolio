import { RevealText } from "@/components/ui/reveal-text";
import { DURATION, STAGGER } from "@/lib/motion";
import { SgSection, SpecList } from "../_components/sg";

const ms = (seconds: number) => `${Math.round(seconds * 1000)}ms`;

export function MotionSection() {
  return (
    <SgSection
      number="11"
      title="Motion"
      intro="One easing and one set of durations (src/lib/motion.ts). Only transform and opacity animate, so nothing shifts the layout; reduced motion swaps every movement for a 150ms fade, live as the OS setting changes."
    >
      <RevealText
        as="p"
        text={["Each line rises", "from its own mask"]}
        accentStop
        className="type-h2"
      />
      <SpecList
        className="mt-12"
        items={[
          { term: "ease-standard", detail: <code>cubic-bezier(0.22, 1, 0.36, 1)</code> },
          {
            term: "Durations",
            detail: `fast ${ms(DURATION.fast)} · draw ${ms(DURATION.draw)} · base ${ms(DURATION.base)} · slow ${ms(DURATION.slow)} · reduced ${ms(DURATION.reduced)}`,
          },
          { term: "Hover", detail: `${ms(DURATION.fast)} colour change; row arrows slide 4px, card images zoom to 1.03` },
          {
            term: "Drawn hover",
            detail: `${ms(DURATION.draw)} · buttons fill from the left, rows from their top rule, “Case study” underlines, arrows re-enter, + and × turn`,
          },
          {
            term: "Heading reveal",
            detail: (
              <>
                <code>RevealText</code> · lines rise from y 100% over {ms(DURATION.base)},{" "}
                {ms(STAGGER.line)} apart · page titles on load (CSS), everything else once as it
                scrolls into view (Motion)
              </>
            ),
          },
          {
            term: "Grid lines",
            detail: `Draw top to bottom over ${ms(DURATION.slow)}, ${ms(STAGGER.gridLine)} apart, on the first page load only`,
          },
          { term: "Proof stats", detail: `Fade and rise once in view, ${ms(STAGGER.stat)} apart` },
          {
            term: "Case study film",
            detail: "Plays over its still cover while on screen, loops, always has Pause; no autoplay with reduced motion or data saving",
          },
          {
            term: "Case study story",
            detail: `Flow, MessageDemo, Exchange · ${ms(STAGGER.step)} a step, once in view, under five seconds`,
          },
          { term: "Page change", detail: `Accent wipe, ${ms(DURATION.slow)} in all` },
          {
            term: "Menu",
            detail: `Slides down over ${ms(DURATION.base)}; links rise ${ms(STAGGER.menuLink)} apart; slides back up on close`,
          },
          { term: "Reduced motion", detail: `Opacity fades only, ${ms(DURATION.reduced)}` },
        ]}
      />
    </SgSection>
  );
}
