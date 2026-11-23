import { Container } from "@/components/ui/container";
import { ContributionGrid } from "@/components/ui/contribution-grid";
import { SectionHeader } from "@/components/ui/section-header";
import { activityHeading } from "@/content/activity";
import type { ContributionResult } from "@/lib/github";

const UNAVAILABLE = {
  "no-token": "GITHUB_TOKEN isn’t set",
  failed: "the GitHub API request failed",
} as const;

type ActivityProps = {
  /** The section's index on the page, e.g. "04" on Home. */
  number: string;
  /** From getContributionCalendar() in src/lib/github.ts. */
  result: ContributionResult;
};

/**
 * Activity, on Home and About: the GitHub contribution grid under a section header that links
 * to the profile. Without data it never breaks the page: in production the section is left
 * out, and while developing a small label says why.
 */
export function Activity({ number, result }: ActivityProps) {
  if (!result.ok) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <Container className="pb-section">
        <p className="type-label text-muted">Activity unavailable · {UNAVAILABLE[result.reason]}</p>
      </Container>
    );
  }

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={activityHeading.title} link={activityHeading.link} />
        <ContributionGrid calendar={result.calendar} className="mt-12" />
      </Container>
    </section>
  );
}
