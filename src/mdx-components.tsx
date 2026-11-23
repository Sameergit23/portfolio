import type { MDXComponents } from "mdx/types";

// Required by @next/mdx. Case studies pass their own components when they render
// (src/components/case-study/body-components.tsx), so nothing is mapped globally.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
