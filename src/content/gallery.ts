/**
 * Achievements: the photos on Home and /about#gallery. Genuine photos only, captioned with what they
 * show. Leave `date` out when it isn't known. Categories with a photo become filters by
 * themselves; docs/REQUIRED_ASSETS.md lists the photos still wanted.
 */
export const galleryCategories = [
  "Hackathons",
  "Certificates & awards",
  "University",
  "Mentoring & teaching",
  "Launches",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  src: string;
  /** What the photo shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  /** The event or moment, in a few words. */
  title: string;
  /** One more fact: who gave it, or where. */
  detail: string;
  /** As shown, e.g. "2025". */
  date?: string;
  /** Where a visitor can check it, e.g. a certificate's own page. */
  verifyUrl?: string;
};

export const gallery: GalleryItem[] = [
  {
    // The year and the event name are on the banner behind him.
    src: "/images/gallery/sameer-akhtar-certificate-sage-university-2025.jpg",
    alt: "Sameer Akhtar on stage in a dark suit and white stole, holding a framed certificate, with four members of SAGE University staff beside him",
    width: 828,
    height: 737,
    category: "Certificates & awards",
    title: "On stage with a certificate",
    detail: "SAGE Students Academics Excellence, SAGE University",
    date: "2025",
  },
  {
    src: "/images/gallery/sameer-akhtar-advisory-board-meeting-sage-university.jpg",
    alt: "Sameer Akhtar standing in a dark suit before a round table of staff and guests at a SAGE University meeting",
    width: 1600,
    height: 1204,
    category: "University",
    title: "Before the advisory board",
    detail: "Advisory board meeting, SAGE University",
  },
];

/** The filters to show: only categories that have a photo, in the order above. */
export const galleryFilters = galleryCategories.filter((category) =>
  gallery.some((item) => item.category === category),
);
