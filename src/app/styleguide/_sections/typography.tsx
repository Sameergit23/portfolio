import { Grid } from "@/components/ui/grid";
import { cn } from "@/lib/cn";
import { SgSection } from "../_components/sg";

// DESIGN.md › Typography. Class names are written out in full so Tailwind generates them.
const FAMILIES = [
  {
    name: "Inter Tight",
    role: "Display and headings",
    variable: "--font-display",
    weights: [
      { weight: "500", className: "font-display font-medium" },
      { weight: "600", className: "font-display font-semibold" },
    ],
  },
  {
    name: "Inter",
    role: "Body and UI",
    variable: "--font-sans",
    weights: [
      { weight: "400", className: "font-sans font-normal" },
      { weight: "500", className: "font-sans font-medium" },
      { weight: "600", className: "font-sans font-semibold" },
    ],
  },
  {
    name: "JetBrains Mono",
    role: "Labels, numbers, section indexes, code",
    variable: "--font-mono",
    weights: [
      { weight: "400", className: "font-mono font-normal" },
      { weight: "500", className: "font-mono font-medium" },
    ],
  },
];

const TYPE_SCALE = [
  {
    name: "display",
    className: "type-display",
    spec: "clamp(56px, 10vw, 156px) · 0.90 · 600 · -0.045em",
    sample: "Let’s build something",
    accentStop: true,
  },
  {
    name: "h1",
    className: "type-h1",
    spec: "clamp(48px, 7vw, 96px) · 1.00 · 600 · -0.03em",
    sample: "I build web & mobile apps end to end.",
  },
  {
    name: "h2",
    className: "type-h2",
    spec: "clamp(40px, 5.4vw, 80px) · 1.00 · 600 · -0.035em",
    sample: "Work",
  },
  { name: "h3", className: "type-h3", spec: "32px · 1.15 · 500 · -0.01em", sample: "ByteHUB" },
  {
    name: "body-lg",
    className: "type-body-lg",
    spec: "clamp(17px, 1.5vw, 21px) · 1.5 · 400 · 0",
    sample: "Founder of ByteHUB, a training and internship platform for students.",
  },
  {
    name: "body",
    className: "type-body",
    spec: "16px · 1.6 · 400 · 0",
    sample:
      "Builds web and mobile apps: Next.js, React, TypeScript, Tailwind, React Native, Node.js, Express, MongoDB, PostgreSQL, Stripe, Razorpay.",
  },
  {
    name: "label",
    className: "type-label",
    spec: "12px mono, uppercase · 1.4 · 500 · +0.06em",
    sample: "Open to fresher roles & freelance",
  },
];

export function TypographySection() {
  return (
    <SgSection
      number="02"
      title="Typography"
      intro="Three families loaded with next/font, and the seven styles from the DESIGN.md table as type-* utilities. Specs read size · line-height · weight · tracking."
    >
      <p className="type-label">Families</p>
      <div className="mt-6 border-b border-ink">
        {FAMILIES.map((family) => (
          <Grid key={family.name} className="gap-y-4 border-t border-ink py-6">
            <div className="col-span-4 md:col-span-3">
              <p className="type-label">{family.name}</p>
              <p className="mt-1 text-muted">{family.role}</p>
              <p className="mt-1">
                <code className="text-muted">{family.variable}</code>
              </p>
            </div>
            <ul className="col-span-4 flex flex-col gap-2 md:col-span-5 lg:col-span-9">
              {family.weights.map(({ weight, className }) => (
                <li key={weight} className={cn("text-[32px] leading-[1.15]", className)}>
                  {weight} — Aa Bb Cc Dd Ee 0123456789
                </li>
              ))}
            </ul>
          </Grid>
        ))}
      </div>

      <p className="mt-16 type-label">Scale</p>
      <div className="mt-6 border-b border-ink">
        {TYPE_SCALE.map((style) => (
          <Grid key={style.name} className="gap-y-4 border-t border-ink py-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <p className="type-label">{style.name}</p>
              <p className="mt-1">
                <code className="text-muted">{style.className}</code>
              </p>
              <p className="mt-1 text-muted">{style.spec}</p>
            </div>
            <p className={cn("col-span-4 md:col-span-8 lg:col-span-9", style.className)}>
              {style.sample}
              {style.accentStop && <span className="text-accent">.</span>}
            </p>
          </Grid>
        ))}
      </div>
    </SgSection>
  );
}
