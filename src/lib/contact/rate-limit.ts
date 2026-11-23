import "server-only";
import { createRateLimiter, HOUR_MS } from "@/lib/rate-limit";

/** Records a contact form submission from an IP unless it has already sent 3 in the past hour. */
export const allowSubmission = createRateLimiter({ limit: 3, windowMs: HOUR_MS });
