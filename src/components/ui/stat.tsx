import { cn } from "@/lib/cn";

type StatProps = {
  /** A real figure or fact only (DESIGN.md), e.g. "55+". */
  value: string;
  label: string;
  className?: string;
};

/**
 * DESIGN.md proof stat: 56px Inter Tight value with a mono label. Below about 530px the
 * value scales down so word values like "ByteHUB" still fit a 2-column grid on a 360px phone.
 */
export function Stat({ value, label, className }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="font-display text-[length:clamp(36px,10.5vw,56px)] leading-none font-semibold tracking-[-0.035em]">
        {value}
      </p>
      <p className="type-label">{label}</p>
    </div>
  );
}
