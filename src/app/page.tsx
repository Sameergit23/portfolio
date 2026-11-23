import { ForClients } from "@/components/home/for-clients";
import { Hero } from "@/components/home/hero";
import { ProofStrip } from "@/components/home/proof-strip";
import { SelectedWork } from "@/components/home/selected-work";
import { Activity } from "@/components/sections/activity";
import { CoreStack } from "@/components/sections/core-stack";
import type { Metadata } from "next";
import { PersonJsonLd } from "@/components/seo/person-json-ld";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { getContributionCalendar } from "@/lib/github";
import { pageMetadata } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

// The site's default title (no page title), the hero paragraph as the description.
export const metadata: Metadata = pageMetadata({ description: hero.intro, path: "/" });

export default async function HomePage() {
  // Cached for an hour (src/lib/github.ts), so the page stays static and refreshes hourly.
  const activity = await getContributionCalendar(site.githubUsername);
  // The hero is 01 Index. Activity only takes a number while it has data to show.
  const n = sectionNumbers(["index", "work", "stack", activity.ok && "activity", "clients"]);

  return (
    <>
      <PersonJsonLd />
      <Hero />
      <ProofStrip />
      <SelectedWork number={n.work} />
      <CoreStack number={n.stack} />
      <Activity number={n.activity} result={activity} />
      <ForClients number={n.clients} />
    </>
  );
}
