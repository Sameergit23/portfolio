import { ForClients } from "@/components/home/for-clients";
import { Hero } from "@/components/home/hero";
import { ProofStrip } from "@/components/home/proof-strip";
import { SelectedWork } from "@/components/home/selected-work";
import { Activity } from "@/components/sections/activity";
import { CoreStack } from "@/components/sections/core-stack";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { getContributionCalendar } from "@/lib/github";
import { homeJsonLd } from "@/lib/json-ld";
import { pageMetadata, SITE_DESCRIPTION } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

// The site's default title (no page title) and its one-sentence description, which is what a
// search for the name shows.
export const metadata: Metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

export default async function HomePage() {
  // Cached for an hour (src/lib/github.ts), so the page stays static and refreshes hourly.
  const activity = await getContributionCalendar(site.githubUsername);
  // The hero is 01 Index. Activity only takes a number while it has data to show.
  const n = sectionNumbers(["index", "work", "stack", activity.ok && "activity", "clients"]);

  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <ProofStrip />
      <SelectedWork number={n.work} />
      <CoreStack number={n.stack} />
      <Activity number={n.activity} result={activity} />
      <ForClients number={n.clients} />
    </>
  );
}
