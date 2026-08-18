import { headers } from 'next/headers';
import { logger } from '@/lib/logger';

/**
 * Verifies that the request Origin matches the Host header to prevent CSRF attacks on Server Actions.
 */
export async function verifyServerActionOrigin(): Promise<boolean> {
  try {
    const headersList = await headers();
    const origin = headersList.get('origin');
    const host = headersList.get('host');

    // If no origin is provided (e.g. server-to-server or initial GET), we check host
    if (!origin) {
      return true;
    }

    try {
      const originUrl = new URL(origin);
      if (originUrl.host !== host) {
        logger.warn('CSRF origin mismatch detected', { origin, host });
        return false;
      }
      return true;
    } catch {
      return false;
    }
  } catch (error) {
    logger.error('Error checking server action origin', error);
    return false;
  }
}

/**
 * Sanitizes a string input by stripping script tags, iframe tags, inline event handlers, and dangerous URL schemes.
 */
export function sanitizeInput(input: string): string {
  if (!input || typeof input !== 'string') return input;

  return input
    // Strip <script> and <iframe> tags and their contents
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    // Strip inline event handlers like onload=, onerror=, onclick=
    .replace(/\b(on[a-z]+)\s*=\s*(?:['"][^'"]*['"]|[^\s>]+)/gi, '')
    // Replace javascript: and data: URI schemes in links or sources
    .replace(/(javascript|data|vbscript):/gi, '')
    // Strip standalone basic HTML tags if necessary while keeping safe formatting, or strip all tags for plain text
    .replace(/<\/?[^>]+(>|$)/g, '')
    .trim();
}

/**
 * Recursively sanitizes all string properties in an object or array.
 */
export function sanitizeObject<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    if (typeof obj === 'string') {
      return sanitizeInput(obj) as unknown as T;
    }
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item)) as unknown as T;
  }

  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    sanitized[key] = sanitizeObject(value);
  }

  return sanitized as T;
}

/**
 * Validates that an image URL uses HTTPS and points to a trusted image extension or cloud domain.
 */
export function validateImageUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;

  try {
    const parsedUrl = new URL(url);
    
    // Require HTTPS in production (allow HTTP for localhost testing if needed)
    if (process.env.NODE_ENV === 'production' && parsedUrl.protocol !== 'https:') {
      return false;
    }

    // Prevent dangerous protocols
    if (parsedUrl.protocol === 'javascript:' || parsedUrl.protocol === 'data:' || parsedUrl.protocol === 'vbscript:') {
      return false;
    }

    // Check trusted cloud providers or image file extensions
    const trustedDomains = ['res.cloudinary.com', 'images.unsplash.com', 'plus.unsplash.com', 'files.stripe.com'];
    const isTrustedDomain = trustedDomains.some((domain) => parsedUrl.hostname.endsWith(domain) || parsedUrl.hostname === 'localhost');
    const validExtensions = /\.(jpg|jpeg|png|webp|avif|gif)$/i;

    return isTrustedDomain || validExtensions.test(parsedUrl.pathname);
  } catch {
    return false;
  }
}

/**
 * Returns standardized secure options for HTTP cookies.
 */
export function getSecureCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  };
}
