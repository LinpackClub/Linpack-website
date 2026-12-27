const rateLimitMap = new Map();
const MAX_REQUESTS = 10;
const WINDOW_MS = 60 * 1000;

/**
 * Sliding-window in-memory rate limiter for /api/chat (10 requests/minute per IP).
 * @param {string} identifier
 * @returns {{ isLimited: boolean, remaining: number }}
 */
function checkRateLimit(identifier) {
  const now = Date.now();

  if (rateLimitMap.size > 500) {
    for (const [key, entry] of rateLimitMap.entries()) {
      if (now - entry.startTime > WINDOW_MS) {
        rateLimitMap.delete(key);
      }
    }
  }

  const record = rateLimitMap.get(identifier);

  if (!record || now - record.startTime > WINDOW_MS) {
    rateLimitMap.set(identifier, { count: 1, startTime: now });
    return { isLimited: false, remaining: MAX_REQUESTS - 1 };
  }

  if (record.count >= MAX_REQUESTS) {
    return { isLimited: true, remaining: 0 };
  }

  record.count += 1;
  rateLimitMap.set(identifier, record);
  return { isLimited: false, remaining: MAX_REQUESTS - record.count };
}

module.exports = { checkRateLimit };
