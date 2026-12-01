interface RateLimitEntry {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const DEFAULT_WINDOW_MS = 60_000;
const DEFAULT_MAX_REQUESTS = 12;
const MAX_TRACKED_KEYS = 2_000;

const requestLog = new Map<string, RateLimitEntry>();

/**
 * Simple sliding-window rate limiter suitable for single-instance or best-effort serverless protection.
 */
export function checkRateLimit(
  clientKey: string,
  maxRequests = DEFAULT_MAX_REQUESTS,
  windowMs = DEFAULT_WINDOW_MS,
  now = Date.now()
): RateLimitResult {
  const cutoff = now - windowMs;

  if (requestLog.size > MAX_TRACKED_KEYS) {
    for (const [key, entry] of requestLog.entries()) {
      const fresh = entry.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        requestLog.delete(key);
      } else {
        requestLog.set(key, { timestamps: fresh });
      }
    }
  }

  const existing = requestLog.get(clientKey);
  const activeTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : [];

  if (activeTimestamps.length >= maxRequests) {
    const oldest = activeTimestamps[0] ?? now;
    const retryAfterMs = Math.max(1_000, oldest + windowMs - now);
    requestLog.set(clientKey, { timestamps: activeTimestamps });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1_000),
    };
  }

  const nextTimestamps = [...activeTimestamps, now];
  requestLog.set(clientKey, { timestamps: nextTimestamps });

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextTimestamps.length),
    retryAfterSeconds: 0,
  };
}

export function resetRateLimitStore(): void {
  requestLog.clear();
}
