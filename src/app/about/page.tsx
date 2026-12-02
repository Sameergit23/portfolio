import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { OutsideCode } from "@/components/about/outside-code";
import { Questions } from "@/components/about/questions";
import { Recognition } from "@/components/about/recognition";
import { Timeline } from "@/components/about/timeline";
import { Activity } from "@/components/sections/activity";
import { CoreStack } from "@/components/sections/core-stack";
import { JsonLd } from "@/components/seo/json-ld";
import { about } from "@/content/about";
import { getSection, site } from "@/content/site";
import { getContributionCalendar } from "@/lib/github";
import { aboutJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { sectionNumbers } from "@/lib/section-numbers";

export const metadata: Metadata = pageMetadata({
  title: getSection("/about").label,
  description: about.description,
  path: "/about",
});

export default async function AboutPage() {
  // Cached for an hour (src/lib/github.ts), so the page stays static and refreshes hourly.
  const activity = await getContributionCalendar(site.githubUsername);
  // Activity sits under Core stack and only takes a number while it has data to show.
  const n = sectionNumbers([
    "timeline",
    "stack",
    activity.ok && "activity",
    "recognition",
    "outsideCode",
    "questions",
  ]);

  return (
    <>
      <JsonLd data={aboutJsonLd()} />
      <AboutIntro />
      <Timeline number={n.timeline} />
      <CoreStack number={n.stack} />
      <Activity number={n.activity} result={activity} />
      <Recognition number={n.recognition} />
      <OutsideCode number={n.outsideCode} />
      <Questions number={n.questions} />
    </>
  );
}
