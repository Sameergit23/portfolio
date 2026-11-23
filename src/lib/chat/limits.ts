// "Ask about me" limits, shared by the chat panel and /api/chat (which enforces them).

/** Longest question accepted, in characters. */
export const MAX_QUESTION_LENGTH = 500;

/** Questions each IP address may ask per hour. */
export const QUESTIONS_PER_HOUR = 10;

/** How many earlier messages travel with each question, so follow-ups make sense. */
export const HISTORY_LENGTH = 10;
