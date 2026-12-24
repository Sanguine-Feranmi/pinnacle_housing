import { createHash } from "crypto";

// We never store a raw IP address — only a salted hash, so inquiries can
// still be rate-limited/deduplicated without retaining personal data longer
// than necessary.
export function hashIp(ip) {
  const salt = process.env.INQUIRY_IP_SALT;
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

// Best-effort client IP from standard proxy headers (Vercel sets
// x-forwarded-for). Falls back to "unknown" so rate limiting still works
// (as a single shared bucket) if headers are stripped.
export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();

  return "unknown";
}
