import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// In-memory fallback for local development when Upstash env vars are
// absent. NOT suitable for production (state is per-instance and resets on
// restart), which is why it only ever gets used when those vars are unset.
class InMemoryStore {
  constructor() {
    this.hits = new Map();
  }

  async limit(key, limit, windowMs) {
    const now = Date.now();
    const entry = this.hits.get(key);

    if (!entry || entry.resetAt <= now) {
      this.hits.set(key, { count: 1, resetAt: now + windowMs });
      return { success: true, remaining: limit - 1, reset: now + windowMs };
    }

    entry.count += 1;
    const success = entry.count <= limit;
    return { success, remaining: Math.max(0, limit - entry.count), reset: entry.resetAt };
  }
}

const hasUpstash = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

const redis = hasUpstash
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

const memoryStore = hasUpstash ? null : new InMemoryStore();

function makeLimiter(requests, window, prefix) {
  if (redis) {
    return {
      limit: (key) =>
        new Ratelimit({
          redis,
          limiter: Ratelimit.slidingWindow(requests, window),
          prefix,
        }).limit(key),
    };
  }

  const windowMs = parseWindowMs(window);
  return {
    limit: (key) => memoryStore.limit(`${prefix}:${key}`, requests, windowMs),
  };
}

function parseWindowMs(window) {
  const match = /^(\d+)\s*(s|m|h|d)$/.exec(window);
  if (!match) throw new Error(`Invalid rate limit window: ${window}`);
  const [, amount, unit] = match;
  const unitMs = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[unit];
  return Number(amount) * unitMs;
}

// name -> { requests, window }. One limiter instance per rule, reused
// across requests.
const limiters = new Map();

export async function rateLimit(name, key, requests, window) {
  const cacheKey = `${name}:${requests}:${window}`;
  if (!limiters.has(cacheKey)) {
    limiters.set(cacheKey, makeLimiter(requests, window, name));
  }
  return limiters.get(cacheKey).limit(key);
}
