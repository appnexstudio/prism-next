const WINDOW_MS = 60 * 1000;
const LIMIT = 10;

const buckets = new Map();

export function checkRateLimit(key) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now - bucket.startedAt >= WINDOW_MS) {
    buckets.set(key, { startedAt: now, count: 1 });
    return { ok: true, remaining: LIMIT - 1 };
  }

  if (bucket.count >= LIMIT) {
    return { ok: false, retryAfterMs: WINDOW_MS - (now - bucket.startedAt) };
  }

  bucket.count += 1;
  return { ok: true, remaining: LIMIT - bucket.count };
}
