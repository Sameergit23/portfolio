import { RiseInView } from "@/components/motion/rise-in-view";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { ImageBox } from "@/components/ui/image-box";
import { SectionHeader } from "@/components/ui/section-header";
import { getProject } from "@/content/projects";
import { story, storyChapters } from "@/content/story";
import { RISE_FROM } from "@/lib/motion";

type FounderStoryProps = {
  /** The section's index on the page, e.g. "02" on Home. */
  number: string;
  /** Home's short version: three chapters, a picture and links to the rest. About shows it all. */
  short?: boolean;
};

/**
 * The story behind ByteHUB (src/content/story.ts), on Home and /about#story: one lead line, then
 * dated chapters. "Visit ByteHUB" shows only while its status is "live".
 */
export function FounderStory({ number, short = false }: FounderStoryProps) {
  const chapters = short ? storyChapters.filter(({ onHome }) => onHome) : storyChapters;
  const liveUrl = getProject("bytehub")?.liveUrl;

  return (
    <section id="story" className="scroll-mt-8">
      <Container className="pb-section">
        <SectionHeader number={number} title={story.title} />
        <Grid className="mt-8 items-start gap-y-10 md:mt-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-3">
            <p className="type-h3 text-balance">{story.lead}</p>
            <RiseInView className="mt-8">
              <ol className="border-b border-ink">
                {chapters.map(({ when, title, text }) => (
                  <li
                    key={title}
                    data-motion=""
                    style={RISE_FROM}
                    className="grid gap-x-5 gap-y-2 border-t border-ink py-5 md:grid-cols-[8rem_1fr]"
                  >
                    <p className="type-label text-muted md:pt-1">{when}</p>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </RiseInView>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {short && (
                <Button variant="secondary" arrow="right" href="/about#story" className="w-full sm:w-auto">
                  Read my story
                </Button>
              )}
              <Button variant="secondary" arrow="right" href="/work/bytehub" className="w-full sm:w-auto">
                Explore the case study
              </Button>
              {liveUrl && (
                <Button variant="secondary" arrow="up-right" href={liveUrl} className="w-full sm:w-auto">
                  Visit ByteHUB
                </Button>
              )}
            </div>
          </div>
          <RiseInView className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9">
            <div data-motion="" style={RISE_FROM}>
              <ImageBox
                src={story.image.src}
                alt={story.image.alt}
                ratio="16/10"
                sizes="(min-width: 1440px) 432px, (min-width: 1024px) 30vw, (min-width: 768px) 60vw, 100vw"
                placeholder="ByteHUB"
              />
            </div>
          </RiseInView>
        </Grid>
      </Container>
    </section>
  );
}
