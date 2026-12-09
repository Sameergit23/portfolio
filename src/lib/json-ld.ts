import { about, questions, recognition } from "@/content/about";
import { workIndex } from "@/content/case-studies";
import { feed, notesIndex } from "@/content/notes";
import type { Post } from "@/content/posts";
import { completeProjects, type Project } from "@/content/projects";
import { services, servicesPage } from "@/content/services";
import { site } from "@/content/site";
import { stack } from "@/content/stack";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { stackParts } from "@/lib/stack-icons";

/*
 * schema.org structured data (JSON-LD) for every page type, rendered by <JsonLd>. It helps
 * search engines, answer engines and AI assistants understand who the site is about and what
 * each page is. Facts come only from src/content, so the data never says more than the pages.
 * Every graph repeats the Person and WebSite nodes, so @id references resolve on each page.
 */

type Node = Record<string, unknown>;
export type JsonLdGraph = { "@context": "https://schema.org"; "@graph": Node[] };

const graph = (...nodes: Node[]): JsonLdGraph => ({ "@context": "https://schema.org", "@graph": nodes });

const base = () => getSiteUrl();
const ids = {
  person: () => `${base()}/#person`,
  portrait: () => `${base()}/#portrait`,
  website: () => `${base()}/#website`,
  bytehub: () => `${base()}/work/bytehub#organization`,
  blog: () => `${base()}/blog#blog`,
};
const ref = (id: string) => ({ "@id": id });

/** Everything the core stack and services name, once each: "Next.js", "TypeScript", … */
function skills(): string[] {
  const names = [
    ...stack.flatMap(({ name }) => stackParts(name)),
    ...services.flatMap(({ tools }) => tools),
  ];
  return [...new Set(names)];
}

/**
 * Sameer's photo, with its size and an @id, so search engines can match the face on the About
 * page to the Person (Person.image) and to the page (ProfilePage.primaryImageOfPage). His other
 * photos (About › Outside code) follow it in Person.image.
 */
function portraitNode(): Node {
  const { src, alt, width, height } = about.portrait;
  return {
    "@type": "ImageObject",
    "@id": ids.portrait(),
    url: `${base()}${src}`,
    contentUrl: `${base()}${src}`,
    width,
    height,
    caption: alt,
    name: site.name,
  };
}

function photoNodes(): Node[] {
  return about.photos.map(({ src, alt, width, height }, index) => ({
    "@type": "ImageObject",
    "@id": `${base()}/about#photo-${index + 1}`,
    url: `${base()}${src}`,
    contentUrl: `${base()}${src}`,
    width,
    height,
    caption: alt,
    name: site.name,
  }));
}

function personNode(): Node {
  const certificate = recognition.find(({ title }) => /certificate/i.test(title));
  const foundedByteHub = completeProjects.some(({ slug }) => slug === "bytehub");
  return {
    "@type": "Person",
    "@id": ids.person(),
    name: site.name,
    url: base(),
    image: [portraitNode(), ...photoNodes()],
    jobTitle: [site.headline, site.role],
    ...(foundedByteHub && { worksFor: ref(ids.bytehub()) }),
    description: about.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
    knowsAbout: skills(),
    ...(certificate && { award: `${certificate.title} — ${certificate.detail}` }),
    sameAs: site.social.map(({ href }) => href),
  };
}

function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website(),
    url: base(),
    name: site.name,
    description: about.description,
    inLanguage: "en-IN",
    author: ref(ids.person()),
    publisher: ref(ids.person()),
  };
}

/** ByteHUB, the company Sameer founded, when its case study is complete. */
function bytehubNode(): Node | undefined {
  const bytehub = completeProjects.find(({ slug }) => slug === "bytehub");
  if (!bytehub) return undefined;
  return {
    "@type": "Organization",
    "@id": ids.bytehub(),
    name: bytehub.title,
    url: bytehub.liveUrl || undefined,
    description: bytehub.oneLine,
    founder: ref(ids.person()),
    foundingDate: bytehub.year,
  };
}

function breadcrumbs(...trail: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${base()}${path}`,
    })),
  };
}

function page(type: string, path: string, name: string, extra: Node = {}): Node {
  return {
    "@type": type,
    "@id": `${base()}${path}#page`,
    url: `${base()}${path}`,
    name,
    isPartOf: ref(ids.website()),
    inLanguage: "en-IN",
    ...extra,
  };
}

const withoutEmpty = (nodes: (Node | undefined)[]) => nodes.filter((node): node is Node => !!node);

/** Home shows Sameer's portrait beside the heading, so it's the page's main image too. */
export function homeJsonLd(): JsonLdGraph {
  return graph(
    ...withoutEmpty([
      page("WebPage", "/", SITE_TITLE, {
        description: SITE_DESCRIPTION,
        about: ref(ids.person()),
        primaryImageOfPage: ref(ids.portrait()),
      }),
      websiteNode(),
      personNode(),
      bytehubNode(),
    ]),
  );
}

export function aboutJsonLd(): JsonLdGraph {
  return graph(
    page("ProfilePage", "/about", `About ${site.name}`, {
      mainEntity: ref(ids.person()),
      primaryImageOfPage: ref(ids.portrait()),
    }),
    {
      "@type": "FAQPage",
      "@id": `${base()}/about#questions`,
      url: `${base()}/about`,
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    personNode(),
    websiteNode(),
  );
}

export function workJsonLd(): JsonLdGraph {
  return graph(
    page("CollectionPage", "/work", `Work by ${site.name}`, {
      description: workIndex.intro,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: completeProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${base()}/work/${project.slug}`,
          name: project.title,
        })),
      },
    }),
    personNode(),
    websiteNode(),
  );
}

/** A case study is an Article about the project; the project is source code when it's public. */
export function caseStudyJsonLd(project: Project): JsonLdGraph | undefined {
  if (!completeProjects.includes(project)) return undefined;
  const path = `/work/${project.slug}`;
  const subject: Node = {
    "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.oneLine,
    url: project.liveUrl || project.repoUrl || undefined,
    ...(project.repoUrl && { codeRepository: project.repoUrl }),
    creator: ref(ids.person()),
    dateCreated: project.year,
    keywords: project.stack.join(", "),
  };
  return graph(
    {
      "@type": "Article",
      "@id": `${base()}${path}#article`,
      headline: `${project.title} case study`,
      description: project.oneLine,
      url: `${base()}${path}`,
      mainEntityOfPage: `${base()}${path}`,
      image: `${base()}${path}/opengraph-image`,
      author: ref(ids.person()),
      publisher: ref(ids.person()),
      about: subject,
      keywords: [...project.tags, ...project.stack].join(", "),
      inLanguage: "en-IN",
    },
    breadcrumbs(
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: project.title, path },
    ),
    personNode(),
    websiteNode(),
  );
}

export function blogJsonLd(posts: Post[]): JsonLdGraph {
  return graph(
    {
      "@type": "Blog",
      "@id": ids.blog(),
      url: `${base()}/blog`,
      name: feed.title,
      description: notesIndex.intro,
      author: ref(ids.person()),
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${base()}/blog/${post.slug}`,
        datePublished: post.date,
      })),
    },
    personNode(),
    websiteNode(),
  );
}

export function postJsonLd(post: Post): JsonLdGraph {
  const path = `/blog/${post.slug}`;
  return graph(
    {
      "@type": "BlogPosting",
      "@id": `${base()}${path}#post`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      url: `${base()}${path}`,
      mainEntityOfPage: `${base()}${path}`,
      image: `${base()}${path}/opengraph-image`,
      author: ref(ids.person()),
      publisher: ref(ids.person()),
      isPartOf: ref(ids.blog()),
      keywords: post.tags.join(", "),
      inLanguage: "en-IN",
    },
    breadcrumbs(
      { name: "Home", path: "/" },
      { name: notesIndex.title, path: "/blog" },
      { name: post.title, path },
    ),
    personNode(),
    websiteNode(),
  );
}

export function servicesJsonLd(): JsonLdGraph {
  return graph(
    page("WebPage", "/services", `Services by ${site.name}`, { description: servicesPage.intro }),
    ...services.map((service) => ({
      "@type": "Service",
      "@id": `${base()}/services#${service.slug}`,
      name: service.name,
      serviceType: service.name,
      description: `${service.summary} ${service.detail}`,
      provider: ref(ids.person()),
      url: `${base()}/services#${service.slug}`,
    })),
    personNode(),
    websiteNode(),
  );
}

export function contactJsonLd(description: string): JsonLdGraph {
  return graph(
    page("ContactPage", "/contact", `Contact ${site.name}`, {
      description,
      mainEntity: ref(ids.person()),
    }),
    personNode(),
    websiteNode(),
  );
}
