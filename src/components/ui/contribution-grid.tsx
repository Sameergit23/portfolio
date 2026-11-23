import { cn } from "@/lib/cn";
import type { ContributionCalendar, ContributionDay } from "@/lib/github";

/** Weeks shown from 768px. */
const WEEKS = 52;
/** Weeks shown on phones, where 52 columns would make the squares too small to read. */
const PHONE_WEEKS = 20;

// 0 = surface, then four steps of accent opacity. Tokens only, so dark mode follows.
const LEVELS = ["bg-surface", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"] as const;

// Columns and gaps shared by the month labels and the weeks, so the two line up.
const COLUMNS = "grid gap-[2px] grid-cols-[repeat(20,minmax(0,1fr))] md:grid-cols-[repeat(52,minmax(0,1fr))]";

// Three-letter months ("Sep", where en-GB now says "Sept"), with dates day first: "12 Sep 2026".
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat("en-US");

const toDate = (isoDate: string) => new Date(`${isoDate}T00:00:00Z`);
const formatDay = (date: Date) =>
  `${date.getUTCDate()} ${monthFormat.format(date)} ${date.getUTCFullYear()}`;

type Slot = ContributionDay | null;

/** A week as seven slots, Sunday first, so a partial week keeps its days on the right rows. */
function toSlots(week: ContributionDay[]): Slot[] {
  const slots: Slot[] = Array.from({ length: 7 }, () => null);
  for (const day of week) slots[toDate(day.date).getUTCDay()] = day;
  return slots;
}

/** Levels 1–4 by quartile of the days with contributions, as GitHub does, so one busy day doesn't wash out the rest. */
function levelScale(days: ContributionDay[]): (count: number) => number {
  const counts = days.map(({ count }) => count).filter((count) => count > 0).sort((a, b) => a - b);
  const at = (share: number) => counts[Math.min(counts.length - 1, Math.floor(share * counts.length))] ?? 0;
  const [q1, q2, q3] = [at(0.25), at(0.5), at(0.75)];
  return (count) => (count === 0 ? 0 : count <= q1 ? 1 : count <= q2 ? 2 : count <= q3 ? 3 : 4);
}

type MonthLabel = { column: number; label: string };

/**
 * A month's name over the first week that starts in it. Dropped when the next label is under
 * three columns away or the grid ends first, so labels never overlap or run off the edge.
 */
function monthLabels(weeks: ContributionDay[][]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let previousMonth = -1;
  weeks.forEach((week, column) => {
    const start = toDate(week[0].date);
    if (start.getUTCMonth() === previousMonth) return;
    previousMonth = start.getUTCMonth();
    labels.push({ column, label: monthFormat.format(start) });
  });
  return labels.filter(({ column }, index) => (labels[index + 1]?.column ?? weeks.length) - column >= 3);
}

function describe({ date, count }: ContributionDay): string {
  return `${count === 1 ? "1 contribution" : `${count} contributions`} on ${formatDay(toDate(date))}`;
}

function MonthRow({ labels, className }: { labels: MonthLabel[]; className: string }) {
  return (
    <div
      className={cn(
        COLUMNS,
        "overflow-hidden font-mono text-[11px] leading-none font-medium tracking-[0.06em] text-muted uppercase",
        className,
      )}
    >
      {labels.map(({ column, label }) => (
        <span key={column} className="whitespace-nowrap" style={{ gridColumnStart: column + 1 }}>
          {label}
        </span>
      ))}
    </div>
  );
}

type ContributionGridProps = {
  calendar: ContributionCalendar;
  className?: string;
};

/**
 * GitHub contribution calendar: the last 52 weeks (20 on phones) as square cells, Sunday to
 * Saturday top to bottom, month names above and the year's total below. The cells scale with
 * the width, so there's never a horizontal scroll. Screen readers get one summary (role="img");
 * each cell's count shows as a tooltip on hover, and no cell takes focus.
 */
export function ContributionGrid({ calendar, className }: ContributionGridProps) {
  const weeks = calendar.weeks.slice(-WEEKS);
  const phoneStart = Math.max(0, weeks.length - PHONE_WEEKS);
  const level = levelScale(weeks.flat());
  const total = numberFormat.format(calendar.total);

  return (
    <figure className={className}>
      <div role="img" aria-label={`GitHub contributions: ${total} in the last year`}>
        <MonthRow labels={monthLabels(weeks.slice(phoneStart))} className="md:hidden" />
        <MonthRow labels={monthLabels(weeks)} className="hidden md:grid" />
        <div className={cn(COLUMNS, "mt-2")}>
          {weeks.map((week, index) => (
            // Square cells set once per week, not on each of the 364 cells: the markup (sent twice,
            // as HTML and in the React payload) stays lighter.
            <div
              key={week[0].date}
              className={cn(
                "grid gap-[2px] *:aspect-square",
                index < phoneStart && "hidden md:grid",
              )}
            >
              {toSlots(week).map((day, weekday) =>
                day ? (
                  <span key={weekday} title={describe(day)} className={LEVELS[level(day.count)]} />
                ) : (
                  <span key={weekday} />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-6 flex flex-wrap items-baseline gap-x-3 type-body-lg">
        <span className="type-h3">{total}</span>
        contributions in the last year
      </figcaption>
    </figure>
  );
}
