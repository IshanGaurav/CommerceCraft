# Troubleshooting & Future Scope

This guide addresses common operational challenges, debugging strategies, and the technical roadmap for scaling **CommerceCraft** to support enterprise-level e-commerce operations.

---

## 1. Troubleshooting Guide

### 1. Database Connection Pool Exhaustion (`PrismaClientKnownRequestError: P2024`)
- **Symptom**: During high traffic or static build generation, the server throws `Timed out fetching a new connection from the connection pool`.
- **Root Cause**: Serverless environments (like Next.js on Vercel) open multiple concurrent Lambda instances, exceeding PostgreSQL's maximum connection limit.
- **Resolution**:
  1. Ensure you are using a connection pooler (such as Neon Pooler, PgBouncer, or Supabase Pooler).
  2. Append `?pgbouncer=true&connection_limit=10` to your `DATABASE_URL` in `.env`.
  3. Verify that `src/lib/prisma.ts` uses our singleton pattern to prevent re-instantiating `PrismaClient` during hot reloads in development.

---

### 2. Clerk Authentication & User Synchronization Mismatches
- **Symptom**: A user signs in successfully, but accessing `/admin` or checkout throws `Access Denied` or returns `User record not found in database`.
- **Root Cause**: The Clerk-to-Prisma synchronization delay, or a local development database reset that deleted the user record while the Clerk browser cookie remained active.
- **Resolution**:
  1. CommerceCraft's `getDbUserId()` and `getCurrentUserRole()` automatically heal missing database records by querying the Clerk API on demand and re-inserting the user into PostgreSQL.
  2. If testing locally after `npx prisma db reset`, sign out and sign back in to force a fresh session claim and trigger profile synchronization.

---

### 3. Rate Limit Exceeded (`HTTP 429 Too Many Requests`)
- **Symptom**: API endpoints or form submissions fail with `{ error: "Too Many Requests", status: 429 }`.
- **Root Cause**: Our sliding window rate limiter in `src/middleware.ts` or `enforceActionRateLimit()` triggered after detecting automated scraping or rapid button clicks.
- **Resolution**:
  1. Inspect the HTTP response headers: `Retry-After` indicates the number of seconds until the rate limit window resets.
  2. For development testing, you can adjust the threshold in `src/middleware.ts` or clear the in-memory store by restarting the Node development server (`npm run dev`).

---

### 4. Image Upload Widget Restrictions
- **Symptom**: Uploading an image in the Admin Panel fails or is rejected by Cloudinary.
- **Root Cause**: Our secure widget configuration in `src/components/admin/ImageUpload.tsx` enforces strict client-side constraints.
- **Resolution**:
  1. Verify the file size is under **5MB** (`maxFileSize: 5000000`).
  2. Ensure the image format is in our allowed whitelist: `png`, `jpeg`, `jpg`, `webp`, or `avif`.
  3. Confirm that your Cloudinary upload preset (`commerce-craft`) is configured as **Unsigned** in your Cloudinary console dashboard.

---

### 5. Server Action CSRF Verification Failure
- **Symptom**: Mutating data (creating products, submitting reviews) throws `CSRF verification failed`.
- **Root Cause**: The HTTP `Origin` header does not match the `Host` header, or a reverse proxy/load balancer is stripping host headers.
- **Resolution**:
  1. Check your reverse proxy (Nginx, Cloudflare) configuration to ensure `X-Forwarded-Host` and `Origin` headers are preserved and passed to the Next.js container.
  2. In local development behind tunnels (like ngrok), ensure `NEXT_PUBLIC_APP_URL` matches the exact tunnel URL.

---

## 2. Future Scope & Enterprise Roadmap

As CommerceCraft evolves into a multi-region e-commerce marketplace, the following enhancements are planned for future major releases:

### 1. Distributed Caching with Redis / Upstash
- **Objective**: Replace our in-memory sliding window rate limiter and local query caching with a distributed serverless Redis cluster (Upstash).
- **Benefit**: Ensures synchronized rate limiting across globally distributed Vercel Edge nodes and sub-10ms response times for frequently queried product catalogs and promotional banners.

### 2. Multi-Currency & Internationalization (i18n)
- **Objective**: Implement Next.js 16 internationalized routing (`/en-US`, `/fr-FR`, `/ja-JP`) and automated real-time currency conversion.
- **Benefit**: Expands market reach by displaying localized pricing, date formats, and VAT/sales tax calculations based on customer IP geolocation and address selection.

### 3. AI-Powered Product Recommendations
- **Objective**: Integrate vector embeddings (using OpenAI or Google Gemini embeddings stored in pgvector within PostgreSQL).
- **Benefit**: Replaces simple category-based "Customers Also Bought" queries with semantic vector similarity searches, offering hyper-personalized product recommendations based on user browsing history and review sentiment.

### 4. B2B Wholesale & Tiered Pricing Architecture
- **Objective**: Extend the Prisma schema with `PriceTier` and `Organization` models.
- **Benefit**: Allows corporate buyers and wholesale distributors to request customized quotes, purchase in bulk at discounted price brackets, and pay via net-30 invoicing terms.

### 5. Real-Time Order Tracking via WebSockets / SSE
- **Objective**: Replace static polling on the `/track` order portal with Server-Sent Events (SSE) or WebSockets.
- **Benefit**: Provides customers and admin dispatchers with instant, live updates as orders transition through warehouse packing, courier pickup, and final GPS delivery milestones.
