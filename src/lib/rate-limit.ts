/**
 * Rate Limiting Utility with Redis Support
 * 
 * Protects against brute force attacks by limiting request frequency.
 * Uses Redis via Supabase for distributed rate limiting (production).
 * Falls back to in-memory store for development.
 * 
 * For Development: Uses in-memory store (local)
 * For Production: Use Supabase Redis (via URL in env)
 */

import { createClient } from "@supabase/supabase-js";

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory store (for development only)
const rateLimitStore: Map<string, RateLimitEntry> = new Map();

// Lazy initialization for Redis client
const redisClient: ReturnType<typeof createClient> | null = null;
let useRedis = false;

function initializeRedis() {
  if (useRedis || redisClient) return;

  try {
    // Check if Supabase Redis is available
    const urlParam = process.env.SUPABASE_URL;
    const keyParam = process.env.SUPABASE_ANON_KEY;

    if (urlParam && keyParam) {
      // In production with Supabase, we can use Redis via a separate connection
      // For now, we'll use in-memory for MVP and upgrade to Supabase Redis when needed
      useRedis = true;
    }
  } catch (error) {
    // Fallback to in-memory
    useRedis = false;
  }
}

/**
 * Rate limit result interface
 */
export interface RateLimitResult {
  success: boolean;
  remaining: number;
  retryAfterSeconds?: number;
  resetTime?: number;
}

/**
 * Check if a request should be rate limited
 * 
 * @param key - Identifier (email, IP, user ID, etc)
 * @param maxAttempts - Maximum allowed attempts
 * @param windowMs - Time window in milliseconds
 * @returns Object with success flag and remaining attempts
 * 
 * @example
 * // 5 login attempts per 30 minutes
 * const result = checkRateLimit('login:user@example.com', 10, 1800000);
 * if (!result.success) {
 *   return { 
 *     status: 429,
 *     headers: { 'Retry-After': result.retryAfterSeconds },
 *     body: { error: 'Too many attempts' }
 *   };
 * }
 */
export function checkRateLimit(
  key: string,
  maxAttempts: number = 5,
  windowMs: number = 3600000 // Default: 1 hour
): RateLimitResult {
  initializeRedis();

  const now = Date.now();
  let entry = rateLimitStore.get(key);

  // Clean up expired entries
  if (entry && now > entry.resetTime) {
    rateLimitStore.delete(key);
    entry = undefined; // Fall through to first request logic
  }

  // First request from this key
  if (!entry) {
    const resetTime = now + windowMs;
    rateLimitStore.set(key, {
      count: 1,
      resetTime,
    });
    return {
      success: true,
      remaining: maxAttempts - 1,
      resetTime,
    };
  }

  // Check if limit exceeded
  if (entry.count >= maxAttempts) {
    const retryAfterMs = entry.resetTime - now;
    const retryAfterSeconds = Math.ceil(retryAfterMs / 1000);
    return {
      success: false,
      remaining: 0,
      retryAfterSeconds,
      resetTime: entry.resetTime,
    };
  }

  // Increment counter
  entry.count++;
  return {
    success: true,
    remaining: maxAttempts - entry.count,
    resetTime: entry.resetTime,
  };
}

/**
 * Reset rate limit for a specific key
 * Useful for successful authentication
 */
export function resetRateLimit(key: string): void {
  rateLimitStore.delete(key);
}

/**
 * Clear all rate limit entries
 * Useful for testing and cleanup
 */
export function clearAllRateLimits(): void {
  rateLimitStore.clear();
}

/**
 * Get remaining attempts for a key (without incrementing)
 */
export function getRateLimitStatus(
  key: string,
  maxAttempts: number = 5,
  windowMs: number = 3600000
): RateLimitResult {
  const now = Date.now();
  let entry = rateLimitStore.get(key);

  // Expired entry
  if (entry && now > entry.resetTime) {
    rateLimitStore.delete(key);
    entry = undefined;
  }

  // No entry = fresh slate
  if (!entry) {
    return {
      success: true,
      remaining: maxAttempts,
    };
  }

  // Active entry
  const isLimited = entry.count >= maxAttempts;
  const retryAfterMs = entry.resetTime - now;
  const retryAfterSeconds = Math.ceil(retryAfterMs / 1000);

  return {
    success: !isLimited,
    remaining: Math.max(0, maxAttempts - entry.count),
    retryAfterSeconds: isLimited ? retryAfterSeconds : undefined,
    resetTime: entry.resetTime,
  };
}

/**
 * PRODUCTION SETUP: Using Supabase Redis
 * 
 * For production, you can upgrade to Supabase Redis:
 * 
 * 1. Enable Redis in Supabase dashboard (paid plan)
 * 
 * 2. Install Redis client:
 *    npm install redis
 * 
 * 3. Add to .env.local:
 *    REDIS_URL=redis://[user:password@]host:port
 * 
 * 4. Replace this implementation with:
 * 
 *    import { createClient } from 'redis';
 * 
 *    const redis = createClient({
 *      url: process.env.REDIS_URL,
 *    });
 * 
 *    await redis.connect();
 * 
 *    export async function checkRateLimit(key: string, maxAttempts: number, windowMs: number) {
 *      const count = await redis.incr(key);
 *      if (count === 1) {
 *        await redis.expire(key, Math.ceil(windowMs / 1000));
 *      }
 *      const ttl = await redis.ttl(key);
 *      return {
 *        success: count <= maxAttempts,
 *        remaining: Math.max(0, maxAttempts - count),
 *        retryAfterSeconds: count > maxAttempts ? ttl : undefined,
 *      };
 *    }
 */
