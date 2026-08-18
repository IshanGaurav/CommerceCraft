import { logger } from '@/lib/logger';

interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitRecord>();

// Clean up expired records every 5 minutes to prevent memory leaks in long-running processes
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitStore.entries()) {
      const validTimestamps = record.timestamps.filter((ts) => now - ts < 15 * 60 * 1000); // 15 mins max retain
      if (validTimestamps.length === 0) {
        rateLimitStore.delete(key);
      } else {
        record.timestamps = validTimestamps;
      }
    }
  }, 5 * 60 * 1000).unref?.();
}

export interface RateLimitOptions {
  key: string;
  maxRequests?: number;
  windowMs?: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * Checks if a request key has exceeded its rate limit using a sliding window algorithm.
 * Default: 60 requests per 60 seconds (1 minute).
 */
export async function checkRateLimit({
  key,
  maxRequests = 60,
  windowMs = 60 * 1000,
}: RateLimitOptions): Promise<RateLimitResult> {
  const now = Date.now();
  const windowStart = now - windowMs;

  let record = rateLimitStore.get(key);
  if (!record) {
    record = { timestamps: [] };
    rateLimitStore.set(key, record);
  }

  // Filter out timestamps outside the current sliding window
  record.timestamps = record.timestamps.filter((ts) => ts > windowStart);

  const currentCount = record.timestamps.length;
  const remaining = Math.max(0, maxRequests - currentCount);
  const oldestTimestamp = record.timestamps[0] || now;
  const reset = oldestTimestamp + windowMs;

  if (currentCount >= maxRequests) {
    logger.warn(`Rate limit exceeded for key: ${key}`, { count: currentCount, limit: maxRequests });
    return {
      success: false,
      limit: maxRequests,
      remaining: 0,
      reset,
    };
  }

  // Record the current request timestamp
  record.timestamps.push(now);

  return {
    success: true,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - record.timestamps.length),
    reset,
  };
}

/**
 * Helper specifically tailored for Server Actions (e.g. checkout, reviews, auth mutations).
 * Throws a formatted Error if limit is exceeded.
 */
export async function enforceActionRateLimit(key: string, maxRequests = 10, windowMs = 60 * 1000): Promise<void> {
  const result = await checkRateLimit({ key, maxRequests, windowMs });
  if (!result.success) {
    const retrySeconds = Math.ceil((result.reset - Date.now()) / 1000);
    throw new Error(`Too many requests. Please wait ${retrySeconds} seconds before trying again.`);
  }
}
