import { cacheLife } from "next/cache";
import { z } from "zod";

const ENDPOINT = "https://api.github.com/graphql";
const TIMEOUT_MS = 10_000;
/** How long a good calendar is kept before it's fetched again, in seconds. */
const REVALIDATE = 3600;

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const responseSchema = z.object({
  data: z.object({
    user: z
      .object({
        contributionsCollection: z.object({
          contributionCalendar: z.object({
            totalContributions: z.number().int().nonnegative(),
            weeks: z.array(
              z.object({
                contributionDays: z.array(
                  z.object({
                    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
                    contributionCount: z.number().int().nonnegative(),
                  }),
                ),
              }),
            ),
          }),
        }),
      })
      .nullable(),
  }),
});

export type ContributionDay = {
  /** YYYY-MM-DD. */
  date: string;
  count: number;
};

export type ContributionCalendar = {
  /** Contributions over the whole range GitHub returns: the last year. */
  total: number;
  /** Oldest first; each week runs Sunday to Saturday, and the first and last can be partial. */
  weeks: ContributionDay[][];
};

export type ContributionResult =
  | { ok: true; calendar: ContributionCalendar }
  | { ok: false; reason: "no-token" | "failed" };

/**
 * Asks GitHub's GraphQL API for a user's contribution calendar over the last year. Any
 * read-only token works: the calendar is public data. Throws if the request or the response
 * shape is wrong.
 */
export async function fetchContributionCalendar(
  login: string,
  token: string,
): Promise<ContributionCalendar> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-contribution-grid",
    },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GitHub GraphQL API answered ${response.status}`);

  const { user } = responseSchema.parse(await response.json()).data;
  if (!user) throw new Error(`GitHub has no user "${login}"`);

  const { totalContributions, weeks } = user.contributionsCollection.contributionCalendar;
  return {
    total: totalContributions,
    weeks: weeks.map((week) =>
      week.contributionDays.map(({ date, contributionCount }) => ({ date, count: contributionCount })),
    ),
  };
}

/**
 * The calendar for the Activity section, cached for an hour (revalidate 3600): pages that show
 * it are built with it and refreshed hourly. It never throws, so a page always renders: without
 * GITHUB_TOKEN, or when GitHub fails, it returns { ok: false }. A failure is cached for a
 * minute only, so the next visit after that tries again.
 */
export async function getContributionCalendar(login: string): Promise<ContributionResult> {
  "use cache";

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    cacheLife({ revalidate: REVALIDATE });
    return { ok: false, reason: "no-token" };
  }

  try {
    const calendar = await fetchContributionCalendar(login, token);
    cacheLife({ revalidate: REVALIDATE });
    return { ok: true, calendar };
  } catch (error) {
    console.error(`[github] Couldn't load the contribution calendar for ${login}:`, error);
    cacheLife("minutes");
    return { ok: false, reason: "failed" };
  }
}
