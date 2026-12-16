import { isIP } from "node:net";

interface Bucket {
  count: number;
  reset: number;
}

const buckets = new Map<string, Bucket>();

/**
 * Fixed-window in-memory rate limit. Returns 0 when allowed, otherwise the
 * number of seconds the caller should wait. Suitable for a single Node
 * process; use a shared store when scaling to multiple instances.
 */
export function takeSlot(key: string, limit: number, windowMs: number): number {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [entryKey, bucket] of buckets) {
      if (now >= bucket.reset) buckets.delete(entryKey);
    }
  }
  const bucket = buckets.get(key);
  if (!bucket || now >= bucket.reset) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return 0;
  }
  if (bucket.count >= limit) return Math.ceil((bucket.reset - now) / 1000);
  bucket.count++;
  return 0;
}

/** Best-effort client address from proxy-aware headers. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded && isIP(forwarded)) return forwarded;
  const real = headers.get("x-real-ip")?.trim();
  if (real && isIP(real)) return real;
  return "unknown";
}

/**
 * Submission rate limit: per-IP cap plus a global per-route cap so a
 * distributed flood cannot exhaust the mailbox daily quota. Returns 0 when
 * allowed, otherwise seconds to wait.
 */
export function submissionRetryAfter(
  headers: Headers,
  bucket: string,
  ipLimit = 5,
  globalLimit = 20,
  windowMs = 60_000,
): number {
  const globalWait = takeSlot(`${bucket}:global`, globalLimit, windowMs);
  if (globalWait) return globalWait;
  return takeSlot(`${bucket}:ip:${clientIp(headers)}`, ipLimit, windowMs);
}
