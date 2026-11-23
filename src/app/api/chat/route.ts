import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { streamText } from "ai";
import { z } from "zod";
import { chatCopy } from "@/content/chat";
import { getChatConfig } from "@/lib/chat/config";
import { HISTORY_LENGTH, MAX_QUESTION_LENGTH } from "@/lib/chat/limits";
import { chatInstructions } from "@/lib/chat/prompt";
import { allowQuestion } from "@/lib/chat/rate-limit";
import { clientIp } from "@/lib/rate-limit";

/** About 300 tokens: room for a few short sentences, which is all the prompt asks for. */
const MAX_OUTPUT_TOKENS = 300;

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        // Earlier answers come back from the browser too: cap them, so a made-up history
        // can't inflate the request.
        content: z.string().max(2000),
      }),
    )
    .min(1)
    .max(40),
});

const reply = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

/** Name and status code only: the error object can carry the request, conversation included. */
function describeFailure(error: unknown): string {
  if (typeof error !== "object" || error === null) return "unknown error";
  const name = "name" in error ? String(error.name) : "Error";
  const status = "statusCode" in error && error.statusCode ? ` ${String(error.statusCode)}` : "";
  return `${name}${status}`;
}

/**
 * POST /api/chat with { messages: [{ role, content }] }, the last one the visitor's question.
 * Answers as streamed plain text, or { error } with a friendly message: 400 for a bad or
 * over-long question, 429 past 10 questions an hour per IP, 502 when the model can't answer,
 * 404 when the chat isn't configured. Conversations are never logged, only what kind of
 * failure happened.
 */
export async function POST(request: Request) {
  const config = getChatConfig();
  if (!config) return reply(404, chatCopy.errors.unavailable);

  // A JSON content type means a cross-site page can't send this without a CORS preflight,
  // which this route doesn't answer: other sites can't spend the API key from visitors' browsers.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply(415, chatCopy.errors.invalid);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply(400, chatCopy.errors.invalid);
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return reply(400, chatCopy.errors.invalid);

  const all = parsed.data.messages;
  const question = all[all.length - 1];
  if (question.role !== "user") return reply(400, chatCopy.errors.invalid);
  if (!question.content.trim()) return reply(400, chatCopy.errors.empty);
  if (all.some(({ role, content }) => role === "user" && content.length > MAX_QUESTION_LENGTH)) {
    return reply(400, chatCopy.errors.tooLong);
  }

  if (!allowQuestion(clientIp(request.headers))) return reply(429, chatCopy.errors.rateLimited);

  const provider = createOpenAICompatible({
    name: "ask-about-me",
    baseURL: config.baseURL,
    apiKey: config.apiKey,
  });

  const result = streamText({
    model: provider.chatModel(config.model),
    instructions: chatInstructions,
    messages: all.slice(-HISTORY_LENGTH),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    maxRetries: 1,
    timeout: { firstChunkMs: 20_000, totalMs: 45_000 },
    abortSignal: request.signal,
    onError: ({ error }) => {
      const failure = describeFailure(error);
      if (!failure.startsWith("AbortError")) console.error(`[chat] The model request failed: ${failure}.`);
    },
  });

  // Wait for the first words before replying, so a misconfigured provider (wrong key, model
  // or URL) gets an error status the panel can explain, not an empty 200. Errors never reach
  // textStream; it just ends, and onError above has the details.
  const reader = result.textStream.getReader();
  const first = await reader.read().catch(() => null);
  if (!first || first.done) return reply(502, chatCopy.errors.unavailable);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(first.value));
    },
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) controller.close();
        else controller.enqueue(encoder.encode(value));
      } catch {
        controller.close();
      }
    },
    cancel(reason) {
      void reader.cancel(reason);
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
