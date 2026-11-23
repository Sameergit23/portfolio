import "server-only";
import { createRateLimiter, HOUR_MS } from "@/lib/rate-limit";
import { QUESTIONS_PER_HOUR } from "./limits";

/** Records a chat question from an IP unless it has already asked 10 in the past hour. */
export const allowQuestion = createRateLimiter({ limit: QUESTIONS_PER_HOUR, windowMs: HOUR_MS });
