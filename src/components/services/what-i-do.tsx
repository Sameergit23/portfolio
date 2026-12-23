import type { ReactNode } from "react";
import { RiseInView } from "@/components/motion/rise-in-view";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { services, servicesPage, type Service } from "@/content/services";
import { RISE_FROM } from "@/lib/motion";

type WhatIDoProps = {
  /** The section's index on the page, e.g. "01". */
  number: string;
};

/** /services › What I do: one ruled block per service, lettered A, B, C, rising in as they scroll into view. */
export function WhatIDo({ number }: WhatIDoProps) {
  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={servicesPage.sections.whatIDo} count={services.length} />
        <ol className="mt-8 border-b border-ink md:mt-12">
          {services.map((service, index) => (
            <li key={service.slug} id={service.slug} className="scroll-mt-4">
              <RiseInView>
                <div data-motion="" style={RISE_FROM}>
                  <ServiceBlock service={service} letter={String.fromCharCode(65 + index)} />
                </div>
              </RiseInView>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/**
 * One service. Its name, summary, the problem and what the client gets always show; who it
 * suits, the tools, the proof and a common question open under "Details". The button carries the
 * service's project type to the enquiry form.
 */
function ServiceBlock({ service, letter }: { service: Service; letter: string }) {
  const { name, summary, problem, goodFor, deliverables, tools, proof, questions, projectType } = service;

  return (
    <Grid className="items-start gap-y-5 border-t border-ink py-8 md:py-10">
      {/* The <ol> already conveys order; the letter is decoration. */}
      <span aria-hidden="true" className="col-span-4 type-label text-accent md:col-span-1 md:pt-2 lg:col-span-2">
        {letter}
      </span>
      <div className="col-span-4 md:col-span-7 lg:col-span-4">
        <h3 className="type-h3">{name}</h3>
        <p className="mt-3 type-body-lg">{summary}</p>
      </div>
      <div className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-6 lg:col-start-7">
        <dl className="grid gap-x-6 gap-y-5 md:grid-cols-2">
          <Part term="The problem">{problem}</Part>
          <Part term="You get">
            <Lines items={deliverables} />
          </Part>
        </dl>
        <Disclosure
          className="mt-5 border-y border-ink"
          summary={
            <span className="type-label">
              Details<span className="sr-only">: {name}</span>
            </span>
          }
        >
          <dl className="grid gap-x-6 gap-y-5 md:grid-cols-2">
            <Part term="Good for">
              <Lines items={goodFor} />
            </Part>
            <Part term="Proof">
              {proof.note}
              {proof.href && (
                <TextLink href={proof.href} className="flex min-h-11 w-fit items-center">
                  {proof.label}
                </TextLink>
              )}
            </Part>
            {questions.map(({ question, answer }) => (
              <Part key={question} term={question} plain>
                {answer}
              </Part>
            ))}
            <Part term="Tools">
              <ul className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li key={tool}>
                    <Tag>{tool}</Tag>
                  </li>
                ))}
              </ul>
            </Part>
          </dl>
        </Disclosure>
        <Button
          variant="secondary"
          arrow="right"
          href={`/contact?type=${encodeURIComponent(projectType)}`}
          className="mt-6 w-full sm:w-auto"
        >
          Ask about this<span className="sr-only">: {name}</span>
        </Button>
      </div>
    </Grid>
  );
}

function Part({ term, plain = false, children }: { term: string; plain?: boolean; children: ReactNode }) {
  return (
    <div>
      <dt className={plain ? "font-semibold" : "type-label text-muted"}>{term}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
