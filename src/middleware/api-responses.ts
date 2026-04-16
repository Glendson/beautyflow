/**
 * API Response Utilities
 * 
 * Provides standardized response handling for API routes,
 * including rate limit 429 responses with proper headers
 */

import { RateLimitResult } from "@/lib/rate-limit";
import { ValidationError } from "./validation";

/**
 * Standard API response envelope
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  details?: ValidationError[];
  meta?: {
    timestamp: string;
    path?: string;
  };
}

/**
 * Success response
 */
export function apiSuccess<T>(data: T, path?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      path,
    },
  };
}

/**
 * Error response
 */
export function apiError(error: string, details?: ValidationError[], path?: string): ApiResponse {
  return {
    success: false,
    error,
    details,
    meta: {
      timestamp: new Date().toISOString(),
      path,
    },
  };
}

/**
 * Rate limit exceeded response (429)
 * Returns proper response with Retry-After header in seconds
 */
export function rateLimitResponse(rateLimitResult: RateLimitResult) {
  const retryAfterSeconds = rateLimitResult.retryAfterSeconds || 3600;

  return {
    status: 429,
    headers: {
      "Content-Type": "application/json",
      "Retry-After": retryAfterSeconds.toString(),
    },
    body: apiError("Too many requests. Please try again later.", undefined),
  };
}

/**
 * Creates a Next.js Response object for rate limit exceeded
 */
export function rateLimitResponse_NextJS(rateLimitResult: RateLimitResult): Response {
  const retryAfterSeconds = rateLimitResult.retryAfterSeconds || 3600;

  return new Response(
    JSON.stringify(
      apiError(
        `Too many requests. Please try again in ${retryAfterSeconds} seconds.`
      )
    ),
    {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": retryAfterSeconds.toString(),
      },
    }
  );
}

/**
 * Creates a Next.js Response object for validation errors
 */
export function validationErrorResponse_NextJS(
  message: string,
  details?: ValidationError[]
): Response {
  return new Response(
    JSON.stringify(apiError(message, details)),
    {
      status: 400,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}

/**
 * Creates a Next.js Response object for unauthorized
 */
export function unauthorizedResponse_NextJS(): Response {
  return new Response(
    JSON.stringify(apiError("Unauthorized. Please log in.")),
    {
      status: 401,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}

/**
 * Creates a Next.js Response object for success
 */
export function successResponse_NextJS<T>(data: T, status: number = 200): Response {
  return new Response(
    JSON.stringify(apiSuccess(data)),
    {
      status,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}

/**
 * Creates a Next.js Response object for errors
 */
export function errorResponse_NextJS(
  message: string,
  status: number = 500,
  details?: ValidationError[]
): Response {
  return new Response(
    JSON.stringify(apiError(message, details)),
    {
      status,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
}
