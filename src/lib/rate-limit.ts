import "server-only";

export const HOUR_MS = 60 * 60 * 1000;

/**
 * A sliding-window limit per key (an IP address): `allow(key)` records a request and says
 * whether it's within `limit` per `windowMs`. It lives in memory, so it resets when the server
 * restarts and isn't shared between server instances: fine for now, but move it to a shared
 * store (Redis, a database) if the site runs on several instances.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const requestedAt = new Map<string, number[]>();

  return function allow(key: string, now = Date.now()): boolean {
    const recent = (requestedAt.get(key) ?? []).filter((time) => now - time < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    requestedAt.set(key, recent);

    // Forget keys that have gone quiet, so the map can't grow without limit.
    if (requestedAt.size > 1000) {
      for (const [entry, times] of requestedAt) {
        if (times.every((time) => now - time >= windowMs)) requestedAt.delete(entry);
      }
    }
    return allowed;
  };
}

/** The visitor's IP as reported by the host's proxy. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
