# Setup, Installation & Deployment Guide

This guide provides step-by-step instructions for installing, configuring, locally developing, and deploying **CommerceCraft** to enterprise production environments.

---

## 1. Complete Folder Structure

CommerceCraft is structured according to Next.js 16 App Router best practices, enforcing strict domain separation between routing, server actions, client components, and security infrastructure.

```text
commerce-craft/
├── .clerk/                      # Clerk local development overrides & cache
├── docs/                        # Enterprise technical documentation suite
│   ├── ARCHITECTURE_AND_DATABASE.md
│   ├── API_AND_SECURITY.md
│   ├── AUTHENTICATION_AND_RBAC.md
│   ├── SETUP_AND_DEPLOYMENT.md
│   └── TROUBLESHOOTING_AND_FUTURE.md
├── prisma/                      # Database ORM configuration
│   ├── schema.prisma            # PostgreSQL relational schema & models
│   └── seed.ts                  # Seed script for initial catalog & luxury watches
├── public/                      # Static assets, robots.txt, sitemap.xml fallback
├── src/
│   ├── actions/                 # Mutating Server Actions & DB queries
│   │   ├── admin-actions.ts     # Sales CSV export & dashboard analytics
│   │   ├── admin-banner-actions.ts # Promotional banner management
│   │   ├── admin-coupon-actions.ts # Discount code lifecycle
│   │   ├── cart-actions.ts      # Zustand cart DB synchronization & coupon checks
│   │   ├── category-actions.ts  # Category CRUD operations
│   │   ├── checkout-actions.ts  # Stripe/Razorpay payment intent & order completion
│   │   ├── order-actions.ts     # Order tracking, status updates & cancellations
│   │   ├── product-actions.ts   # Product catalog CRUD operations
│   │   ├── product-queries.ts   # High-speed catalog retrieval & recommendations
│   │   ├── rbac-actions.ts      # Secure client role verification getter
│   │   ├── review-actions.ts    # Product reviews & like toggling
│   │   └── wishlist-actions.ts  # Wishlist synchronization
│   ├── app/                     # Next.js App Router pages & endpoints
│   │   ├── (auth)/              # Clerk sign-in & sign-up route groups
│   │   ├── admin/               # Protected Admin Panel & management suites
│   │   ├── api/                 # REST API Endpoints (/api/health, /api/products)
│   │   ├── cart/                # Shopping cart page
│   │   ├── categories/          # Category catalog browsing
│   │   ├── checkout/            # Multi-step checkout & payment flow
│   │   ├── deals/               # Promotional storefront page
│   │   ├── orders/              # User order history & invoice viewer
│   │   ├── product/[slug]/      # Dynamic product detail page (RSC)
│   │   ├── track/               # Guest order tracking portal
│   │   ├── wishlist/            # Saved items wishlist page
│   │   ├── error.tsx            # Global error boundary (masked error handling)
│   │   ├── layout.tsx           # Root layout with providers & command palette
│   │   ├── not-found.tsx        # Custom 404 page
│   │   ├── page.tsx             # Storefront homepage (featured, hero, reviews)
│   │   ├── robots.ts            # Dynamic robots.txt SEO generator
│   │   └── sitemap.ts           # Dynamic sitemap.xml SEO generator
│   ├── components/              # Modular React UI Components
│   │   ├── admin/               # Admin charts, forms, and image uploaders
│   │   ├── cart/                # Cart drawer & line item components
│   │   ├── checkout/            # Address forms, payment buttons & summaries
│   │   ├── layout/              # Navbar, footer, breadcrumbs & command palette
│   │   ├── products/            # Product cards, grids, filters & quick-view modals
│   │   ├── reviews/             # Star ratings, review lists & submit modals
│   │   └── ui/                  # Reusable UI primitives & skeleton loaders
│   ├── hooks/                   # Custom client-side React hooks (Zustand stores)
│   │   ├── use-cart.ts          # Persistent cart state & DB sync hook
│   │   └── use-wishlist.ts      # Persistent wishlist state hook
│   ├── lib/                     # Core system utilities & configurations
│   │   ├── auth-user.ts         # Clerk-to-Prisma user DB synchronizer
│   │   ├── email.ts             # Resend email invoice & notification service
│   │   ├── env.ts               # Startup Zod environment variable validator
│   │   ├── logger.ts            # Centralized logging & error masking service
│   │   ├── prisma.ts            # Singleton Prisma ORM client with pg adapter
│   │   ├── rate-limit.ts        # In-memory sliding window rate limiter
│   │   ├── rbac.ts              # Role-Based Access Control security service
│   │   ├── security.ts          # CSRF checks, sanitization & URL validators
│   │   └── utils.ts             # Currency formatting, slug generator & cn utility
│   ├── types/                   # TypeScript definitions & Zod validation schemas
│   │   ├── index.ts             # Global domain interfaces
│   │   └── zod-schemas.ts       # Unified Zod input schemas for all server actions
│   └── middleware.ts            # Global Edge Middleware (Clerk auth, rate limit, CSP)
├── .env                         # Local environment configurations (ignored in git)
├── next.config.ts               # Next.js compiler, Turbopack & CSP header rules
├── package.json                 # Project scripts & dependencies
└── tsconfig.json                # TypeScript compiler configuration
```

---

## 2. Environment Variables Reference

CommerceCraft validates all critical environment variables on startup via `src/lib/env.ts`. If required keys are missing or malformed during runtime, the application halts boot immediately to protect system integrity.

| Variable Name | Required | Type | Description | Example Value |
| :--- | :---: | :---: | :--- | :--- |
| `DATABASE_URL` | **Yes** | URL | PostgreSQL connection string (Neon/Supabase) | `postgresql://user:pass@ep-host.neon.tech/db?sslmode=require` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | **Yes** | String | Clerk frontend authentication key | `pk_test_Y2xlcmsu...` |
| `CLERK_SECRET_KEY` | **Yes** | String | Clerk backend API secret key | `sk_test_1234567890abcdef...` |
| `NEXT_PUBLIC_APP_URL` | No | URL | Canonical application domain | `https://commercecraft.com` |
| `NODE_ENV` | No | Enum | Environment mode (`development` \| `production`) | `production` |
| `STRIPE_SECRET_KEY` | No | String | Stripe payment gateway API secret | `sk_test_51Mz...` |
| `STRIPE_WEBHOOK_SECRET` | No | String | Stripe webhook endpoint signature secret | `whsec_abc123...` |
| `RAZORPAY_KEY_ID` | No | String | Razorpay India gateway client ID | `rzp_test_12345...` |
| `RAZORPAY_KEY_SECRET` | No | String | Razorpay India gateway secret key | `supersecretkey123` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL`| No | Path | Clerk custom sign-in route | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL`| No | Path | Clerk custom sign-up route | `/sign-up` |

---

## 3. Installation & Setup Guide

### Prerequisites
- **Node.js**: Version `20.x` or later (LTS recommended).
- **Package Manager**: `npm` (v10+), `pnpm`, or `yarn`.
- **Database**: A running PostgreSQL instance (local Postgres or serverless Neon/Supabase).
- **Clerk Account**: A Clerk dashboard project configured with email/password authentication.

### Step 1: Clone & Install Dependencies
```bash
git clone https://github.com/your-username/commerce-craft.git
cd commerce-craft
npm install
```

### Step 2: Configure Environment Variables
Create a local `.env` file in the project root and populate it with your credentials:
```bash
cp .env.example .env
```
Edit `.env` with your actual database URL and Clerk keys:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/commerce_craft?sslmode=disable"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_your_key_here"
CLERK_SECRET_KEY="sk_test_your_secret_here"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 3: Database Migration & Seeding
Push the Prisma relational schema to your database and execute the seed script to generate luxury watches, sample categories, and test coupons:
```bash
# Push database schema without creating migration files (ideal for prototyping & Neon)
npx prisma db push

# Execute the database seeding script
npx prisma db seed
```

### Step 4: Start Local Development Server
Launch the Next.js development server with Turbopack acceleration:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. You can access the command palette at any time by pressing `Ctrl + K` (or `Cmd + K` on macOS).

---

## 4. Enterprise Deployment Guide

CommerceCraft is optimized for deployment on modern serverless edge platforms such as **Vercel**, **AWS Amplify**, or **Docker/Container environments**.

### Deploying to Vercel (Recommended)

1. **Connect Repository**: Import your Git repository into the Vercel Dashboard.
2. **Configure Build Settings**:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
3. **Set Environment Variables**: In the Vercel Project Settings under **Environment Variables**, add:
   - `DATABASE_URL` (Ensure your database allows connections from Vercel's IP range or uses a connection pooler like Neon/Supabase Pooler).
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.
   - `NEXT_PUBLIC_APP_URL` (Set to your primary Vercel domain, e.g., `https://your-store.vercel.app`).
4. **Trigger Deployment**: Click **Deploy**. Vercel will automatically execute static generation for all 36 routes and deploy edge middleware globally.

### Build Verification & Compiler Checks
Before deploying to production, verify locally that all TypeScript definitions, Zod schemas, and security headers compile cleanly:
```bash
npm run build
```
A successful build output will confirm:
- `✓ Compiled successfully`
- `✓ Generating static pages (25/25)`
- Zero TypeScript errors and zero unresolved import paths.
