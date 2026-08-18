# System Architecture & Database Design

This document details the enterprise-grade technical architecture and relational database schema powering **CommerceCraft**.

---

## 1. System Architecture Diagram

CommerceCraft is built on **Next.js 16 (App Router)** utilizing a hybrid architecture of React Server Components (RSC), Server Actions for mutating business logic, and standard REST API endpoints for external integrations.

```mermaid
graph TB
    subgraph ClientLayer ["Client Layer (Browser / PWA)"]
        UI["React 19 Client Components (Zustand State, TailwindCSS)"]
        CommandPalette["Global Command Palette (Ctrl+K)"]
    end

    subgraph CDNLayer ["CDN & Edge Security Layer"]
        VercelCDN["Vercel Edge Network / Cloudflare"]
        EdgeMiddleware["Next.js Edge Middleware (Clerk Auth, CSP, Rate Limiter)"]
    end

    subgraph AppLayer ["Application Server Layer (Next.js 16 App Router)"]
        RSC["Server Components (Data Fetching, SEO Metadata)"]
        ServerActions["Mutating Server Actions (CSRF, Sanitization, Zod)"]
        RESTAPI["REST API Endpoints (/api/health, /api/products)"]
        RBACService["RBAC Security Service (Role Validation)"]
    end

    subgraph DataLayer ["Data & Storage Layer"]
        PrismaORM["Prisma ORM (Parameterized Queries, Connection Pool)"]
        PostgresDB[("PostgreSQL Database (Neon / Supabase)")]
    end

    subgraph ExternalServices ["Third-Party Enterprise Integrations"]
        ClerkAuth["Clerk Identity & Authentication Engine"]
        CloudinaryMedia["Cloudinary Image Storage & CDN"]
        StripePay["Stripe Payment Gateway"]
        RazorpayPay["Razorpay Payment Gateway"]
        ResendEmail["Resend Transactional Email API"]
    end

    %% Flow connections
    UI <-->|HTTP / Server Actions / RSC| VercelCDN
    CommandPalette --> UI
    VercelCDN --> EdgeMiddleware
    EdgeMiddleware -->|Authorized Requests| AppLayer
    EdgeMiddleware <-->|Token Verification| ClerkAuth

    RSC --> PrismaORM
    ServerActions --> RBACService
    ServerActions --> PrismaORM
    RESTAPI --> PrismaORM

    PrismaORM <-->|SSL / TCP| PostgresDB
    ServerActions <-->|Webhooks / API| StripePay
    ServerActions <-->|Webhooks / API| RazorpayPay
    ServerActions -->|Secure URL Uploads| CloudinaryMedia
    ServerActions -->|Order Invoices| ResendEmail
```

---

## 2. Architectural Highlights

### Server Components vs. Client Components
- **React Server Components (RSC)**: Used by default for all page layouts, product listings, category detail views, and blog pages. This eliminates client-side bundle bloat, ensures 100% SEO metadata rendering, and enables zero-latency database querying.
- **Client Components**: Strictly localized to interactive UI elements such as the shopping cart drawer, wishlist toggle buttons, review photo upload widgets, interactive charts (`recharts`), and the global command palette (`cmdk`).

### Defense-in-Depth Security Layers
1. **Edge Middleware Layer**: Intercepts every request to evaluate global rate limits (100 req/min), enforce HTTP security headers (CSP, HSTS, X-Frame-Options), and verify Clerk session cookies before reaching route handlers.
2. **Action Verification Layer**: All 12 mutating Server Action modules execute mandatory CSRF checks (cross-verifying `Origin` and `Host` headers), action-level rate limits, and input sanitization (stripping XSS scripts and inline handlers).
3. **Zod Schema Enforcement**: Primitives and complex payloads are validated against strict Zod schemas before interacting with the database.

---

## 3. Database Entity-Relationship (ER) Diagram

The CommerceCraft relational database is managed via **Prisma ORM** and backed by PostgreSQL. The schema implements strict foreign key constraints, cascading deletions where appropriate, and multi-column indexing for query optimization.

```mermaid
erDiagram
    USER ||--o{ ADDRESS : "has many"
    USER ||--o{ ORDER : "places"
    USER ||--o{ REVIEW : "writes"
    USER ||--o{ REVIEW_LIKE : "likes"
    USER ||--o| CART : "owns"
    USER ||--o| WISHLIST : "maintains"

    CATEGORY ||--o{ PRODUCT : "categorizes"
    PRODUCT ||--o{ REVIEW : "receives"
    PRODUCT ||--o{ ORDER_ITEM : "included in"
    PRODUCT ||--o{ CART_ITEM : "added to"
    PRODUCT ||--o{ WISHLIST_ITEM : "saved in"

    REVIEW ||--o{ REVIEW_LIKE : "accumulates"

    CART ||--o{ CART_ITEM : "contains"
    WISHLIST ||--o{ WISHLIST_ITEM : "stores"

    ORDER ||--o{ ORDER_ITEM : "consists of"
    ORDER ||--o| PAYMENT : "processed by"
    ORDER }|--|| ADDRESS : "shipped to"

    USER {
        string id PK
        string clerkId UK
        string email UK
        string firstName
        string lastName
        enum role "USER | ADMIN"
        datetime createdAt
        datetime updatedAt
    }

    ADDRESS {
        string id PK
        string userId FK
        string email
        string phone
        string street
        string city
        string state
        string postalCode
        string country
        boolean isDefault
    }

    CATEGORY {
        string id PK
        string name
        string slug UK
        string description
        string imageUrl
    }

    PRODUCT {
        string id PK
        string categoryId FK
        string name
        string slug UK
        string description
        decimal price
        decimal originalPrice
        int inventory
        string[] images
        boolean isFeatured
    }

    REVIEW {
        string id PK
        string productId FK
        string userId FK
        int rating "1 to 5"
        string comment
        string[] images
        boolean isVerifiedPurchase
    }

    REVIEW_LIKE {
        string id PK
        string reviewId FK
        string userId FK
    }

    CART {
        string id PK
        string userId FK, UK
    }

    CART_ITEM {
        string id PK
        string cartId FK
        string productId FK
        int quantity
    }

    WISHLIST {
        string id PK
        string userId FK, UK
    }

    WISHLIST_ITEM {
        string id PK
        string wishlistId FK
        string productId FK
    }

    ORDER {
        string id PK
        string userId FK
        string addressId FK
        decimal total
        enum status "PENDING | PROCESSING | SHIPPED | DELIVERED | CANCELLED"
    }

    ORDER_ITEM {
        string id PK
        string orderId FK
        string productId FK
        int quantity
        decimal price
    }

    PAYMENT {
        string id PK
        string orderId FK, UK
        decimal amount
        enum provider "STRIPE | RAZORPAY"
        enum status "PENDING | COMPLETED | FAILED | REFUNDED"
        string transactionId
    }

    COUPON {
        string id PK
        string code UK
        enum discountType "PERCENTAGE | FLAT"
        decimal discountValue
        int maxUses
        int usedCount
        datetime expiryDate
        boolean isActive
    }

    BANNER {
        string id PK
        string title
        string imageUrl
        string link
        boolean isActive
        int position
        datetime startDate
        datetime endDate
    }
```

---

## 4. Key Database Optimization & Indexing Strategy

To maintain sub-50ms database response times under heavy e-commerce traffic, CommerceCraft enforces the following compound indexes:
- `Product`: `@@index([categoryId])`, `@@index([isFeatured, inventory])`, and `@@index([createdAt])` ensure high-speed filtering for storefront listings, deals pages, and new arrivals.
- `Review`: `@@index([productId, rating])` allows instantaneous aggregation of average product ratings without table scans.
- `Order`: `@@index([userId])` and `@@index([status, createdAt])` optimize admin dashboard analytics and customer order history lookups.
- `CartItem` & `WishlistItem`: Indexed by both foreign keys (`cartId`/`wishlistId` and `productId`) to speed up state synchronization.
