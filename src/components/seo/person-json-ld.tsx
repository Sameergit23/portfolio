import { site } from "@/content/site";

/**
 * Home's schema.org Person (JSON-LD): who the site is about, for search engines. Facts from
 * DESIGN.md via src/content/site.ts only.
 */
export function PersonJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    sameAs: site.social.map(({ href }) => href),
    alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
  };

  return (
    <script
      type="application/ld+json"
      // "<" escaped, so no value can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
