/** Copy for the blog: the /blog index ("Notes"), each post's closing strip and the RSS feed. */
export const notesIndex = {
  title: "Notes",
  /** The page's title in search results and on share cards: his name, then what the page offers. */
  searchTitle: "Notes by Sameer Akhtar, full-stack developer",
  intro: "Short write-ups on what I build and learn.",
  label: "Posts",
  /** Shown on /blog while no post is published. */
  empty: "Nothing published yet.",
};

export const postCta = {
  text: "Building something similar? Let’s talk",
  href: "/contact",
};

export const feed = {
  title: "Notes — Sameer Akhtar",
  description: notesIndex.intro,
};
