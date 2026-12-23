import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { Grid } from "@/components/ui/grid";
import { SectionHeader } from "@/components/ui/section-header";
import { homeQuestions } from "@/content/about";
import { homeSections } from "@/content/home";

/** Home › Questions: what clients ask first, one line each until it's opened. */
export function Faq({ number }: { number: string }) {
  const { title, link } = homeSections.questions;

  return (
    <section>
      <Container className="pb-section">
        <SectionHeader number={number} title={title} link={link} />
        <Grid className="mt-8 md:mt-12">
          <ul className="col-span-full border-b border-ink lg:col-span-8 lg:col-start-3">
            {homeQuestions.map(({ question, answer }) => (
              <li key={question} className="border-t border-ink">
                <Disclosure summary={<h3 className="text-[20px] leading-tight font-semibold">{question}</h3>}>
                  <p className="max-w-[60ch] type-body-lg">{answer}</p>
                </Disclosure>
              </li>
            ))}
          </ul>
        </Grid>
      </Container>
    </section>
  );
}
