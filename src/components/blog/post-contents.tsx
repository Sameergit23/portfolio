import { Disclosure } from "@/components/ui/disclosure";
import { articlePage } from "@/content/notes";
import type { TocEntry } from "@/content/posts";

function Links({ toc }: { toc: TocEntry[] }) {
  return (
    <ol>
      {toc.map(({ id, text }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="block py-2 leading-snug underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** "On this page": an article's sections, stuck beside the text from 1024px and folded above it below that. */
export function PostContents({ toc }: { toc: TocEntry[] }) {
  if (toc.length < 2) return null;

  return (
    <>
      <nav aria-label={articlePage.contents} className="mb-10 border-y border-ink lg:hidden">
        <Disclosure summary={<span className="type-label">{articlePage.contents}</span>}>
          <Links toc={toc} />
        </Disclosure>
      </nav>
      {/* Two of the twelve columns wide: the text starts at the third. */}
      <div className="absolute inset-y-0 left-0 hidden w-[calc((100%-11*24px)/6+24px)] lg:block">
        <nav aria-label={articlePage.contents} className="sticky top-8 border-t border-ink pt-3">
          <p className="mb-2 type-label text-muted">{articlePage.contents}</p>
          <Links toc={toc} />
        </nav>
      </div>
    </>
  );
}
