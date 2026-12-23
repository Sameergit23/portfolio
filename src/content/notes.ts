/** Copy for the blog: the /blog index, what every article ends with, and the RSS feed. */
export const notesIndex = {
  title: "Blog",
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Blog by Sameer Akhtar — Full-stack development & ByteHUB",
  intro: "What I build, what broke, and what I learned from it.",
  /** For search results, where the page needs more words than its intro. */
  description:
    "Articles by Sameer Akhtar, a full-stack developer in Indore and founder of ByteHUB: authentication, payments, real-time features, AI agents and building a startup.",
  label: "Articles",
  /** Shown on /blog while no post is published. */
  empty: "Nothing published yet.",
};

/** Headings and lines around an article. */
export const articlePage = {
  contents: "On this page",
  author: "Written by",
  bio: "Full-stack developer in Indore, India, and the founder and CEO of ByteHUB.",
  share: "Share",
  related: "Read next",
};

/** The line that closes every article. */
export const postCta = "Building something similar? Let’s talk";

export const feed = {
  title: "Blog — Sameer Akhtar",
  description: notesIndex.intro,
};
