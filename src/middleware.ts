import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher(['/', '/sign-in(.*)', '/sign-up(.*)', '/categories(.*)', '/deals(.*)', '/about(.*)', '/product(.*)', '/api/health']);

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100;

export default clerkMiddleware(async (auth, request) => {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const now = Date.now();
  
  let record = rateLimitMap.get(ip);
  if (!record || now - record.lastReset > RATE_LIMIT_WINDOW) {
    record = { count: 0, lastReset: now };
  }
  
  record.count++;
  rateLimitMap.set(ip, record);

  if (record.count > MAX_REQUESTS) {
    const retryAfter = Math.ceil((record.lastReset + RATE_LIMIT_WINDOW - now) / 1000);
    return new NextResponse(
      JSON.stringify({
        error: 'Too Many Requests',
        message: `Rate limit exceeded. Please retry after ${retryAfter} seconds.`,
        status: 429,
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'X-RateLimit-Limit': String(MAX_REQUESTS),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.floor((record.lastReset + RATE_LIMIT_WINDOW) / 1000)),
          'Retry-After': String(retryAfter),
        },
      }
    );
  }

  if (!isPublicRoute(request)) {
    await auth.protect();
  }
  
  const response = NextResponse.next();
  const remaining = Math.max(0, MAX_REQUESTS - record.count);
  const resetTime = Math.floor((record.lastReset + RATE_LIMIT_WINDOW) / 1000);

  // Content Security Policy
  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.clerk.accounts.dev https://*.clerk.com https://js.stripe.com https://checkout.razorpay.com https://cdn.jsdelivr.net;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' blob: data: https://*.cloudinary.com https://images.unsplash.com https://plus.unsplash.com https://img.clerk.com https://*.stripe.com;
    font-src 'self' https://fonts.gstatic.com data:;
    connect-src 'self' https://*.clerk.accounts.dev https://*.clerk.com https://api.stripe.com https://api.razorpay.com https://*.cloudinary.com wss://*.clerk.accounts.dev;
    frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://checkout.razorpay.com https://*.clerk.accounts.dev https://*.clerk.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, ' ').trim();

  response.headers.set('Content-Security-Policy', cspHeader);
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()');
  response.headers.set('X-RateLimit-Limit', String(MAX_REQUESTS));
  response.headers.set('X-RateLimit-Remaining', String(remaining));
  response.headers.set('X-RateLimit-Reset', String(resetTime));
  
  return response;
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
