import { Container } from "@/components/ui/container";
import { RevealText } from "@/components/ui/reveal-text";

type PlaceholderPageProps = {
  /** The section index from the navigation, e.g. "02". */
  number: string;
  /** Omit for a loading fallback that shows only the section number. */
  title?: string;
};

/** Stand-in until a page is designed: its section number and an h1. */
export function PlaceholderPage({ number, title }: PlaceholderPageProps) {
  return (
    <Container className="pt-16 pb-section md:pt-24">
      <p className="type-label text-accent">{number}</p>
      {title !== undefined && (
        <RevealText as="h1" trigger="load" text={title} accentStop className="mt-6 type-h1" />
      )}
    </Container>
  );
}
