// Markdown imported as plain text (the *.md rule in next.config.ts), e.g. the chat's facts:
//   import aboutMe from "@/content/about-me.md";
declare module "*.md" {
  const text: string;
  export default text;
}
