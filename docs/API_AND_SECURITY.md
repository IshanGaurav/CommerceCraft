# API Documentation & Security Architecture

CommerceCraft exposes its backend capabilities through a dual API strategy: **REST API Endpoints** for external integrations and automated health monitoring, and **Server Actions** for highly secure, low-latency client-to-server mutations inside the Next.js application.

---

## 1. REST API Reference

All REST endpoints return standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `429`, `500`), enforce rate limits, and provide structured JSON error messages.

### Health Check Endpoint
Monitors system availability, deployment phase, and API rate-limiting thresholds.

- **URL**: `/api/health`
- **Method**: `GET`
- **Authentication**: Public (Rate-limited to 60 req/min per IP)

#### Success Response (`200 OK`)
```json
{
  "status": "ok",
  "timestamp": "2026-07-26T18:15:00.000Z",
  "version": "1.0.0",
  "environment": "production"
}
```

#### Rate Limit Exceeded Response (`429 Too Many Requests`)
```json
{
  "error": "Too Many Requests",
  "status": 429
}
```
*Headers Included*: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`.

---

### Products API
Manages product retrieval and creation.

#### 1. Get Product Catalog
- **URL**: `/api/products?page=1&limit=12`
- **Method**: `GET`
- **Authentication**: Public (Rate-limited to 100 req/min per IP)
- **Query Parameters**:
  - `page` (optional, default: `1`): Page number (> 0)
  - `limit` (optional, default: `12`, max: `50`): Items per page

##### Success Response (`200 OK`)
```json
{
  "data": [
    {
      "id": "cm0a1b2c3d4e5f6g7h8i9j0k",
      "name": "Chronograph Automatic Watch",
      "slug": "chronograph-automatic-watch-8492",
      "description": "Premium Swiss movement watch with sapphire crystal.",
      "price": "1299.00",
      "originalPrice": "1499.00",
      "inventory": 15,
      "images": ["https://images.unsplash.com/..."],
      "isFeatured": true,
      "category": {
        "name": "Luxury Watches",
        "slug": "luxury-watches"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 45,
    "totalPages": 4
  }
}
```

#### 2. Create New Product
- **URL**: `/api/products`
- **Method**: `POST`
- **Authentication**: Admin Required (`403 Forbidden` if unauthorized)
- **Rate Limit**: 30 req/min per IP
- **Headers**: `Content-Type: application/json`

##### Request Payload
```json
{
  "name": "Leather Weekender Duffel Bag",
  "description": "Full-grain Italian leather travel bag with brass hardware.",
  "price": 349.99,
  "originalPrice": 399.99,
  "inventory": 25,
  "categoryId": "cm0cat9876543210abcdef",
  "images": [
    "https://res.cloudinary.com/demo/image/upload/sample.jpg"
  ],
  "isFeatured": false
}
```

##### Success Response (`201 Created`)
```json
{
  "success": true,
  "data": {
    "id": "cm0newprod123456789",
    "name": "Leather Weekender Duffel Bag",
    "slug": "leather-weekender-duffel-bag-3921",
    "price": "349.99",
    "inventory": 25
  },
  "status": 201
}
```

##### Validation Error Response (`400 Bad Request`)
```json
{
  "error": "Validation Error",
  "details": [
    "price: Price must be a positive number",
    "images: At least one image is required"
  ],
  "status": 400
}
```

---

## 2. Server Actions Reference

Server Actions replace traditional boilerplate API routes for internal frontend interactions. They are invoked directly from React components and return a standardized result object: `{ success: boolean, data?: T, error?: string }`.

| Action Module | Key Functions | Security Controls Enforced |
| :--- | :--- | :--- |
| `product-actions.ts` | `createProduct()`, `updateProduct()`, `deleteProduct()` | CSRF Origin Check, Admin RBAC, Zod Parsing, Sanitization |
| `category-actions.ts` | `createCategory()`, `updateCategory()`, `deleteCategory()` | CSRF Origin Check, Admin RBAC, Zod Parsing, Sanitization |
| `review-actions.ts` | `createReview()`, `updateReview()`, `deleteReview()`, `toggleReviewLike()` | CSRF Origin Check, User Auth, Rate Limit (10/min), Zod |
| `checkout-actions.ts` | `createPendingOrder()`, `createStripeIntent()`, `completeOrderAndNotify()` | CSRF Origin Check, Rate Limit (10/min), Qty > 0 Check, Zod |
| `order-actions.ts` | `cancelOrder()`, `trackGuestOrder()`, `updateOrderStatus()` | CSRF Origin Check, ID Validation, Admin/User RBAC |
| `cart-actions.ts` | `syncCart()`, `fetchUserCart()`, `validateCoupon()` | CSRF Origin Check, Non-Negative Qty Check, Rate Limit |
| `wishlist-actions.ts`| `syncWishlist()`, `fetchUserWishlist()` | CSRF Origin Check, Rate Limit (30/min), Zod Array Parse |
| `admin-actions.ts` | `exportSalesReportCSVData()` | CSRF Origin Check, Admin RBAC, Rate Limit (10/min) |

---

## 3. Enterprise Security Architecture

CommerceCraft implements defense-in-depth across 6 architectural tiers:

### 1. Cross-Site Request Forgery (CSRF) Protection
Every mutating Server Action invokes `verifyServerActionOrigin()` from `src/lib/security.ts`. This function inspects the Next.js request headers, verifying that the HTTP `Origin` header matches the `Host` header. Any cross-origin mutation attempt is immediately blocked and logged.

### 2. Global & Action-Level Rate Limiting
- **Global Middleware Rate Limiter**: A sliding-window rate limiter in `src/middleware.ts` restricts general traffic to 100 requests per minute per IP.
- **Sensitive Action Rate Limiter**: The `enforceActionRateLimit()` helper protects high-risk operations (such as payment intent creation, review submission, and coupon validation), limiting users to 10–30 requests per minute.

### 3. Comprehensive Input Sanitization & XSS Prevention
Before data reaches Zod validation or database queries, it passes through `sanitizeObject()` and `sanitizeInput()`. These utilities:
- Strip HTML `<script>` and `<iframe>` tags.
- Remove inline JavaScript event handlers (`onload=`, `onclick=`, `onerror=`).
- Eliminate dangerous URI schemes (`javascript:`, `data:`, `vbscript:`).

### 4. Zero-Trust Zod Validation
No raw client payload is ever trusted. All inputs are parsed against strict Zod schemas defined in `src/types/zod-schemas.ts`. For e-commerce security, checkout items enforce `quantity > 0` and non-negative price bounds, eliminating negative order total exploits.

### 5. Content Security Policy (CSP) & HTTP Headers
Configured globally in `src/middleware.ts` and mirrored in `next.config.ts`:
- **Content-Security-Policy**: Restricts script execution while whitelisting Clerk, Stripe, Razorpay, Cloudinary, and jsDelivr.
- **Strict-Transport-Security (HSTS)**: Enforces HTTPS connections (`max-age=31536000; includeSubDomains; preload`).
- **X-Frame-Options: DENY**: Prevents clickjacking attacks.
- **X-Content-Type-Options: nosniff**: Blocks MIME-type sniffing.

### 6. Safe Error Messaging & Secret Masking
To prevent sensitive information disclosure (such as database connection strings, internal server file paths, or SQL syntax errors), `formatActionError()` in `src/lib/logger.ts` intercepts all runtime exceptions. In production, internal server errors are replaced with a safe, generic message (`"An unexpected server error occurred. Please try again later."`), while Zod form validation issues continue to provide clean, field-specific guidance.
