# Authentication & Role-Based Access Control (RBAC)

CommerceCraft implements zero-trust identity management and role-based access control by combining **Clerk Identity** for session authentication with a synchronized **PostgreSQL User database** managed via Prisma.

---

## 1. Authentication Flow

Authentication is handled at the edge using Next.js Middleware and Clerk's JWT tokens. When a user authenticates or registers, their user record is automatically provisioned and kept in sync with our local PostgreSQL database.

```mermaid
sequenceDiagram
    autonumber
    actor User as Client / Browser
    participant CDN as Next.js Edge / Vercel
    participant Clerk as Clerk Identity Engine
    participant Middleware as Edge Middleware (clerkMiddleware)
    participant Action as Server Action / API Route
    participant DB as PostgreSQL (Prisma ORM)

    User->>CDN: GET /admin or /checkout
    CDN->>Middleware: Intercept Request
    Middleware->>Clerk: Validate Session JWT / Cookie

    alt Session Invalid or Unauthenticated
        Clerk-->>Middleware: No valid session
        Middleware-->>User: HTTP 302 Redirect to /sign-in
    else Session Valid
        Clerk-->>Middleware: Valid Token (clerkId, email, role metadata)
        Middleware->>Action: Pass Request with Auth Context
        Action->>DB: Query User by clerkId (getDbUserId / getCurrentUserRole)
        
        alt User Not in DB (First Login / Sync Delay)
            DB-->>Action: Null
            Action->>Clerk: Fetch full user profile from Clerk API
            Action->>DB: INSERT User (clerkId, email, role: USER)
            DB-->>Action: User Record
        else User Exists in DB
            DB-->>Action: Return User (id, role)
        end

        Action-->>User: Render Protected Page / Execute Mutation
    end
```

---

## 2. Role-Based Access Control (RBAC) Flow

CommerceCraft enforces two primary access tiers: **USER** (standard customers) and **ADMIN** (store managers and administrators). RBAC is strictly validated on both the frontend (to customize navigation) and the backend (to secure Server Actions and API endpoints).

```mermaid
flowchart TD
    Start([User Initiates Request]) --> IsPublic{Is Route / Action Public?<br/>e.g., /, /products, /api/health}

    IsPublic -->|Yes| AllowPublic[Execute Route / Render Catalog]
    IsPublic -->|No| CheckAuth{Is User Authenticated?<br/>Clerk Session Token}

    CheckAuth -->|No| RedirectSignIn[Redirect to /sign-in or Return HTTP 401]
    CheckAuth -->|Yes| FetchRole[Fetch User Role from DB<br/>via getCurrentUserRole()]

    FetchRole --> IsAdminRoute{Is Requesting Admin Area?<br/>/admin/* or Admin Server Action}

    IsAdminRoute -->|No| AllowCustomer[Execute Customer Action / Render User Page]
    IsAdminRoute -->|Yes| CheckRole{Is Role == ADMIN?<br/>via isAdmin()}

    CheckRole -->|No - Role is USER| DenyAccess[Render /access-denied Page<br/>or Return HTTP 403 Forbidden]
    CheckRole -->|Yes - Role is ADMIN| VerifyCSRF{Verify CSRF Origin & Host<br/>via verifyServerActionOrigin()}

    VerifyCSRF -->|Mismatch| DenyCSRF[Reject Request & Log Security Warning]
    VerifyCSRF -->|Valid| AllowAdmin[Execute Admin Mutation / Render Dashboard]

    style DenyAccess fill:#f87171,stroke:#b91c1c,color:#fff
    style DenyCSRF fill:#f87171,stroke:#b91c1c,color:#fff
    style AllowAdmin fill:#4ade80,stroke:#15803d,color:#000
    style AllowCustomer fill:#60a5fa,stroke:#1d4ed8,color:#fff
```

---

## 3. RBAC Technical Implementation

### Core RBAC Utilities (`src/lib/rbac.ts`)

The RBAC service relies on three primary functions:

1. **`getCurrentUserRole()`**:
   Retrieves the current user's role by checking their database record via `clerkId`. To ensure responsiveness, this function caches results per request and gracefully falls back to Clerk's session `privateMetadata.role` during database synchronization events.
   ```typescript
   export type UserRole = 'USER' | 'ADMIN';
   export async function getCurrentUserRole(): Promise<UserRole>;
   ```

2. **`isAdmin()`**:
   A lightweight boolean helper used at the top of protected server actions and API routes.
   ```typescript
   export async function isAdmin(): Promise<boolean> {
     const role = await getCurrentUserRole();
     return role === 'ADMIN';
   }
   ```

3. **`requireAdmin()`**:
   A guard utility that immediately throws an error or returns a secure rejection if invoked by a non-admin user.
   ```typescript
   export async function requireAdmin(): Promise<void>;
   ```

---

## 4. Frontend & Backend Protection Strategies

### Route-Level Protection (`src/middleware.ts`)
The Edge Middleware matches incoming routes against `isPublicRoute`. Any request targeting `/admin(...)`, `/checkout`, `/orders(...)`, or `/wishlist` requires an active Clerk authentication token. If unauthenticated, users are redirected to the sign-in flow.

### UI-Level Role Adaptation (`src/components/layout/Navbar.tsx`)
On the frontend, components call `getClientRoleAction()` (a rate-limited Server Action getter) or check Clerk session claims to conditionally render navigation badges and administrative tools:
- Standard users see **Wishlist**, **Cart**, and **My Orders**.
- Administrators see an additional **Admin Panel** badge with direct access to sales analytics, inventory insights, and catalog management.

### Backend Mutation Protection
Every administrative Server Action (`createProduct`, `updateCategory`, `createCoupon`, `exportSalesReportCSVData`) executes an immediate authorization check as its first line of defense:
```typescript
export async function createProduct(data: ProductFormValues) {
  if (!(await verifyServerActionOrigin())) {
    return { success: false, error: 'CSRF verification failed.' };
  }
  await enforceActionRateLimit('admin-product', 30, 60000);

  const authorized = await isAdmin();
  if (!authorized) {
    return { success: false, error: 'Access Denied: Admin privileges required.' };
  }
  // Proceed with sanitized Zod validation and Prisma database insertion...
}
```
If a standard user attempts to bypass the UI and call an admin action directly via browser console or script, the action returns an explicit access denial without executing database queries.
