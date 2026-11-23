import "server-only";

export type ChatConfig = {
  baseURL: string;
  apiKey: string;
  model: string;
};

/**
 * The "Ask about me" provider: any OpenAI-compatible chat completions API, from AI_BASE_URL,
 * AI_API_KEY and AI_MODEL (.env.example). Null, and the whole feature hidden, unless all three
 * are set.
 */
export function getChatConfig(): ChatConfig | null {
  const baseURL = process.env.AI_BASE_URL?.trim();
  const apiKey = process.env.AI_API_KEY?.trim();
  const model = process.env.AI_MODEL?.trim();
  if (!apiKey) return null;
  if (!baseURL || !model) {
    console.warn("[chat] AI_API_KEY is set but AI_BASE_URL or AI_MODEL isn't, so the chat stays hidden.");
    return null;
  }
  return { baseURL, apiKey, model };
}
