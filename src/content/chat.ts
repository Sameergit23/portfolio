import { MAX_QUESTION_LENGTH, QUESTIONS_PER_HOUR } from "@/lib/chat/limits";
import { site } from "./site";

const firstName = site.name.split(" ")[0];

/** Copy for the "Ask about me" chat (src/components/chat), including the errors /api/chat returns. */
export const chatCopy = {
  launcher: "Ask about me",
  title: "Ask about me",
  intro: `Questions about ${firstName}’s work, skills and availability. Answers come only from facts on this site.`,
  suggestions: ["What has Sameer built?", "Is he available for freelance?", "What's his tech stack?"],
  inputLabel: "Your question",
  placeholder: "Ask a question",
  send: "Send",
  thinking: "Thinking…",
  /** The footer note; "email" links to the address. */
  footer: { before: "AI answers can be wrong — ", link: "email", after: " for anything important." },
  errors: {
    empty: "Type a question first.",
    tooLong: `Please keep questions under ${MAX_QUESTION_LENGTH} characters.`,
    rateLimited: `That’s ${QUESTIONS_PER_HOUR} questions in the last hour, the limit for now. Please try again later, or email ${site.email}.`,
    unavailable: `The assistant can’t answer right now. Please email ${site.email}.`,
    network: "Couldn’t reach the assistant. Check your connection and try again.",
    invalid: "Couldn’t read that message. Please try again.",
  },
};
