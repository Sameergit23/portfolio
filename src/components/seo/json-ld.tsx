import type { JsonLdGraph } from "@/lib/json-ld";

/**
 * A page's schema.org structured data (built in src/lib/json-ld.ts), as a JSON-LD script tag.
 * Renders nothing when there's no data, e.g. for an unfinished case study.
 */
export function JsonLd({ data }: { data: JsonLdGraph | undefined }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // "<" escaped, so no value can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
