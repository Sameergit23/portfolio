/**
 * "The story behind ByteHUB": Home shows the short version, /about#story the whole of it.
 *
 * Every line is a confirmed fact, from the ByteHUB case study, the résumé and ByteHUB's own
 * "Our story" page. Teaching offline and ByteHUB's cohorts are two different things, so keep
 * their numbers apart. His longer-term vision isn't written down anywhere yet: it's on the
 * list in docs/REQUIRED_ASSETS.md, and nothing here guesses at it.
 */
export const story = {
  title: "The story behind ByteHUB",
  lead: "I needed an internship to pass my degree, and I couldn’t find one. So I built the platform I was missing.",
  image: {
    src: "/images/work/bytehub/cover.png",
    alt: "The ByteHUB home page, with the headline “Real projects. Real mentors. Your first step into tech.”",
  },
};

export type StoryChapter = {
  /** A year or month from the timeline, or a word where there's no single date. */
  when: string;
  title: string;
  text: string;
  /** Shown on Home as well as on About. */
  onHome: boolean;
};

export const storyChapters: StoryChapter[] = [
  {
    when: "2024",
    title: "Learning on real work",
    text: "I started my BCA at SAGE University in June and took on freelance web projects on Upwork the same year.",
    onHome: false,
  },
  {
    when: "The problem",
    title: "No internship, no degree",
    text: "In my college, a three-month internship is a core subject. Without one, you fail the main exam. I was one of the students who struggled to find one.",
    onHome: true,
  },
  {
    when: "2026",
    title: "I started ByteHUB",
    text: "Students learn in live, mentor-led cohorts and finish with a real project. Those who finish get first access to internships.",
    onHome: true,
  },
  {
    when: "My part",
    title: "Founder, CEO and developer",
    text: "I built the website, the API and the payments, and I’m one of its four mentors.",
    onHome: true,
  },
  {
    when: "Offline",
    title: "I still teach in person",
    text: "I teach 55+ students offline, separately from ByteHUB. Explaining an idea to a beginner shows me whether I really understand it.",
    onHome: false,
  },
  {
    when: "Jan 2027",
    title: "The first cohort",
    text: "It’s planned for January 2027, starting with full-stack development. The aim stays the same: help students become working developers.",
    onHome: false,
  },
];
