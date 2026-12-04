import { PROSE } from "@/components/mdx/prose";
import { RiseInView } from "@/components/motion/rise-in-view";
import { Stat } from "@/components/ui/stat";
import { cn } from "@/lib/cn";
import { DRAW_FROM_LEFT, DRAW_FROM_RIGHT, RISE_FROM } from "@/lib/motion";

/*
 * Visual blocks for case study MDX (registered in body-components.tsx). Each one animates once,
 * as it scrolls into view, through RiseInView: items rise in 80ms apart and rules draw across;
 * with reduced motion they fade, and with JavaScript off they simply show (layout.tsx). Ink,
 * paper and accent only, square corners, 1px rules (DESIGN.md). From 1024px every block spans
 * columns 3–12, so it lines up with the section titles and the reading column.
 */

/** A titled point: a problem, a step, a decision. */
export type VisualItem = { title: string; text: string };

/** "01", "02"… */
function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

type GapProps = {
  from: string;
  to: string;
  /** Text over the break. */
  label?: string;
};

/**
 * Two end points with a break between them, e.g. Degree — the gap — First job. Rules draw in
 * from both ends and stop short of the dashed accent break.
 */
export function Gap({ from, to, label = "The gap" }: GapProps) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-6 flex items-center gap-3 md:gap-6">
      <span
        data-motion
        style={RISE_FROM}
        className="shrink-0 border border-ink px-3 py-2 type-body-lg md:px-5 md:py-3 md:type-h3"
      >
        {from}
      </span>
      <span
        data-motion="draw"
        style={DRAW_FROM_LEFT}
        aria-hidden="true"
        className="h-px min-w-4 flex-1 bg-ink"
      />
      <span data-motion style={RISE_FROM} className="flex shrink-0 flex-col items-center gap-2">
        <span className="type-label text-accent">{label}</span>
        <span aria-hidden="true" className="w-10 border-t-2 border-dashed border-accent md:w-24" />
      </span>
      <span
        data-motion="draw"
        style={DRAW_FROM_RIGHT}
        aria-hidden="true"
        className="h-px min-w-4 flex-1 bg-ink"
      />
      <span
        data-motion
        style={RISE_FROM}
        className="shrink-0 bg-ink px-3 py-2 text-paper type-body-lg md:px-5 md:py-3 md:type-h3"
      >
        {to}
      </span>
    </RiseInView>
  );
}

/**
 * Numbered points under 1px ink rules (problems, decisions): one column on phones, two on
 * tablets, three or four across from 1024px.
 */
export function Cards({ items }: { items: VisualItem[] }) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-6">
      <ol
        className={cn(
          "grid gap-x-6 gap-y-10 md:grid-cols-2",
          // Four sit in one row; three, five or six fill rows of three.
          items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {items.map(({ title, text }, index) => (
          <li key={title} data-motion style={RISE_FROM} className="border-t border-ink pt-4">
            <span aria-hidden="true" className="type-label text-accent">
              {indexLabel(index)}
            </span>
            <p className="mt-3 type-h3">{title}</p>
            <p className="mt-3 type-body">{text}</p>
          </li>
        ))}
      </ol>
    </RiseInView>
  );
}

const STEP_COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

/**
 * A short sequence (two to four steps) on one line from 768px, joined by a rule that draws
 * across behind the numbered squares; stacked on phones.
 */
export function Steps({ steps }: { steps: VisualItem[] }) {
  return (
    <RiseInView className="relative col-span-full lg:col-span-10 lg:col-start-3 my-6">
      <span
        data-motion="draw"
        style={DRAW_FROM_LEFT}
        aria-hidden="true"
        className="absolute inset-x-0 top-6 hidden h-px bg-ink md:block"
      />
      <ol
        className={cn(
          "relative grid gap-y-10 md:gap-x-6",
          STEP_COLUMNS[steps.length] ?? STEP_COLUMNS[4],
        )}
      >
        {steps.map(({ title, text }, index) => (
          <li key={title} data-motion style={RISE_FROM}>
            <span
              aria-hidden="true"
              className="grid size-12 place-items-center bg-ink type-label text-paper"
            >
              {indexLabel(index)}
            </span>
            <p className="mt-6 type-h2">{title}</p>
            <p className="mt-4 type-body">{text}</p>
          </li>
        ))}
      </ol>
    </RiseInView>
  );
}

type MergeProps = {
  /** What it replaces, shown as dashed boxes. */
  from: string[];
  /** The product, shown as a solid ink block. */
  to: string;
  /** What the product handles, as tags inside the block. */
  features: string[];
};

/** Many things becoming one: dashed boxes → an ink block listing what the one thing handles. */
export function Merge({ from, to, features }: MergeProps) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-6 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.4fr)]">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-1">
        {from.map((item) => (
          <li
            key={item}
            data-motion
            style={RISE_FROM}
            className="border border-dashed border-ink px-4 py-3 type-body"
          >
            {item}
          </li>
        ))}
      </ul>
      <p data-motion style={RISE_FROM} className="justify-self-center type-h2 text-accent">
        <span aria-hidden="true" className="hidden md:inline">
          →
        </span>
        <span aria-hidden="true" className="md:hidden">
          ↓
        </span>
        <span className="sr-only">replaced by</span>
      </p>
      <div data-motion style={RISE_FROM} className="bg-ink p-6 text-paper md:p-8">
        <p className="type-h2">{to}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {features.map((feature) => (
            <li key={feature} className="border border-paper px-3 py-1 type-label">
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </RiseInView>
  );
}

type ChallengeProps = {
  /** The hard part, e.g. "Payments failed on phones". Rendered as an h3. */
  title: string;
  problem: string;
  /** Why it happened, including anything that was tried first. */
  cause: string;
  fix: string;
  lesson: string;
};

const CHALLENGE_STAGES = [
  { key: "problem", label: "The problem" },
  { key: "cause", label: "Why it happened" },
  { key: "fix", label: "The fix" },
  { key: "lesson", label: "What I learned" },
] as const;

/**
 * One hard part as four stages, problem → why → fix → lesson: numbered squares (the problem's
 * in accent) joined by a rule that draws across from 1024px; two by two on tablets, stacked on
 * phones.
 */
export function Challenge({ title, ...stages }: ChallengeProps) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-8">
      <h3 data-motion style={RISE_FROM} className="type-h3">
        {title}
      </h3>
      <div className="relative mt-8">
        <span
          data-motion="draw"
          style={DRAW_FROM_LEFT}
          aria-hidden="true"
          className="absolute inset-x-0 top-6 hidden h-px bg-ink lg:block"
        />
        <ol className="relative grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {CHALLENGE_STAGES.map(({ key, label }, index) => (
            <li key={key} data-motion style={RISE_FROM}>
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-12 place-items-center type-label text-paper",
                  index === 0 ? "bg-accent" : "bg-ink",
                )}
              >
                {indexLabel(index)}
              </span>
              <p className="mt-4 type-label text-muted">{label}</p>
              <p className="mt-2 type-body">{stages[key]}</p>
            </li>
          ))}
        </ol>
      </div>
    </RiseInView>
  );
}

/**
 * Real figures in the proof-stat style (DESIGN.md), under a rule that draws across: two per
 * row on phones and tablets, four from 1024px. Values arrive as written, never counted up.
 */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-6">
      <span
        data-motion="draw"
        style={DRAW_FROM_LEFT}
        aria-hidden="true"
        className="block h-px bg-ink"
      />
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 pt-8 lg:grid-cols-4">
        {items.map(({ value, label }) => (
          <li key={label} data-motion style={RISE_FROM}>
            <Stat value={value} label={label} />
          </li>
        ))}
      </ul>
    </RiseInView>
  );
}

/** What the product does today: accent ticks under 1px rules, two columns from 768px. */
export function Checklist({ items }: { items: string[] }) {
  return (
    <RiseInView className="col-span-full lg:col-span-10 lg:col-start-3 my-6">
      <ul className="grid gap-x-6 md:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            data-motion
            style={RISE_FROM}
            className="flex items-start gap-3 border-t border-ink py-4 type-body"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
              className="mt-1 size-4 shrink-0 text-accent"
            >
              <path d="M2 8.5 6 12.5 14 3.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </RiseInView>
  );
}

/** One sentence pulled out in large type behind an accent rule, in the reading column. */
export function Callout({ text }: { text: string }) {
  return (
    <RiseInView className={cn(PROSE, "my-4")}>
      <p
        data-motion
        style={RISE_FROM}
        className="border-l-2 border-accent pl-6 type-body-lg md:type-h3"
      >
        {text}
      </p>
    </RiseInView>
  );
}
