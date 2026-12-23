/** The blog's categories. Only those with a listed article show as filters on /blog. */
export const blogCategories = [
  "Full-Stack Development",
  "System Design",
  "Artificial Intelligence",
  "Backend Development",
  "Founder Journey",
  "Case Studies",
  "Startup and Entrepreneurship",
  "Career and Mentoring",
] as const;

export type BlogCategory = (typeof blogCategories)[number];
