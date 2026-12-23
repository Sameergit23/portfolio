import Image from "next/image";
import type { ReactNode } from "react";
import { RiseInView } from "@/components/motion/rise-in-view";
import { Container } from "@/components/ui/container";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { publishedClientWork, type ClientImage, type ClientProject } from "@/content/client-work";
import { homeSections } from "@/content/home";
import { getServices } from "@/content/services";
import { RISE_FROM } from "@/lib/motion";

type ClientWorkProps = {
  number: string;
  /** Home's version: what was needed and what was built. /work adds everything else on file. */
  short?: boolean;
};

/**
 * Client work, on Home and /work#client-work, from src/content/client-work.ts. Every part of a
 * card is optional, so it only ever shows what's confirmed. Nothing renders without an entry.
 */
export function ClientWork({ number, short = false }: ClientWorkProps) {
  if (publishedClientWork.length === 0) return null;
  const { title, link } = homeSections.clients;

  return (
    <section id="client-work" className="scroll-mt-8">
      <Container className="pb-section">
        {short ? (
          <SectionHeader number={number} title={title} link={link} />
        ) : (
          <SectionHeader number={number} title={title} count={publishedClientWork.length} />
        )}
        <RiseInView className="mt-8 md:mt-12">
          <ul className="border-b border-ink">
            {publishedClientWork.map((project) => (
              <li key={project.slug} id={short ? undefined : project.slug} data-motion="" style={RISE_FROM}>
                <ClientProjectRow project={project} short={short} />
              </li>
            ))}
          </ul>
        </RiseInView>
      </Container>
    </section>
  );
}

function ClientProjectRow({ project, short }: { project: ClientProject; short: boolean }) {
  const { name, industry, client, year, channel, requirement, solution, includes } = project;
  const { challenge, process, stack, images, outcome, feedback, services } = project;

  return (
    <article>
      <Grid className="items-start gap-y-5 border-t border-ink py-8">
        <p className="col-span-4 type-label text-muted md:col-span-8 lg:col-span-2 lg:pt-2">
          {industry} · {year}
        </p>
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <h3 className="type-h3 text-balance">{name}</h3>
          <p className="mt-2 text-muted">
            {client}. {channel}.
          </p>
        </div>
        <dl className="col-span-4 grid gap-x-6 gap-y-5 md:col-span-8 md:grid-cols-2 lg:col-span-6">
          <Fact term="The need">{requirement}</Fact>
          <Fact term="What I built">{solution}</Fact>
          {!short && (
            <>
              {includes.length > 0 && <Fact term="Includes">{includes.join(" · ")}</Fact>}
              {challenge && <Fact term="Hard part">{challenge}</Fact>}
              {process && <Fact term="Process">{process.join(" → ")}</Fact>}
              {stack && <Fact term="Built with">{stack.join(", ")}</Fact>}
              {outcome && <Fact term="Outcome">{outcome}</Fact>}
              <Fact term="Related service">
                {getServices(services).map(({ slug, name: service }) => (
                  <TextLink key={slug} href={`/services#${slug}`} className="inline-flex min-h-11 items-center">
                    {service}
                  </TextLink>
                ))}
              </Fact>
            </>
          )}
        </dl>
        {!short && images && <Screens images={images} />}
        {!short && feedback && (
          <figure className="col-span-4 border-t border-ink pt-5 md:col-span-8 lg:col-span-10 lg:col-start-3">
            <blockquote className="type-body-lg">“{feedback.quote}”</blockquote>
            <figcaption className="mt-3 text-muted">
              {feedback.name}, {feedback.role}
            </figcaption>
          </figure>
        )}
      </Grid>
    </article>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="type-label text-muted">{term}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  );
}

/** Desktop and phone screenshots, then before and after, whichever are on file. */
function Screens({ images }: { images: NonNullable<ClientProject["images"]> }) {
  const shots: [string, ClientImage | undefined][] = [
    ["Desktop", images.desktop],
    ["Phone", images.mobile],
    ["Before", images.before],
    ["After", images.after],
  ];

  return (
    <ul className="col-span-4 grid items-start gap-6 md:col-span-8 md:grid-cols-2 lg:col-span-10 lg:col-start-3">
      {shots.map(
        ([label, image]) =>
          image && (
            <li key={label}>
              <p className="type-label">{label}</p>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="mt-2 h-auto w-full border border-ink"
              />
            </li>
          ),
      )}
    </ul>
  );
}
