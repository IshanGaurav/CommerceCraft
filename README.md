# 🛍️ CommerceCraft — Modern Premium E-Commerce Platform

<div align="center">

![CommerceCraft Banner](https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200)

**A state-of-the-art, high-performance full-stack e-commerce web application built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma ORM, and Neon Serverless PostgreSQL.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.9-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)

[Live Demo](#-deployment) • [Documentation](#-architecture) • [Report Bug](https://github.com/yourusername/commerce-craft/issues) • [Request Feature](https://github.com/yourusername/commerce-craft/issues)

</div>

---

## 📖 Project Overview

**CommerceCraft** is an enterprise-grade e-commerce solution designed to deliver an unforgettable, premium shopping experience. Featuring modern glassmorphism aesthetics, curated color palettes, fluid animations, and skeleton loading states, the platform bridges visual excellence with robust full-stack engineering.

Under the hood, CommerceCraft leverages **Next.js Server Actions** for secure, seamless data mutations, **Zustand** for blazing-fast client-side state management, and **Prisma ORM** powered by `@prisma/adapter-pg` over a serverless **Neon PostgreSQL** database. It integrates industry-standard services including **Clerk** for authentication, **Stripe & Razorpay** for multi-gateway checkout, **Cloudinary** for media management, and **Resend** for automated transactional email notifications.

---

## 📚 Enterprise Technical Documentation Suite

For comprehensive, deep-dive architectural and operational documentation, explore our dedicated markdown documentation suite in the `docs/` directory:

| Document | Description | Key Contents |
| :--- | :--- | :--- |
| **[System Architecture & Database](file:///c:/Users/ishan/OneDrive/Desktop/CC/commerce-craft/docs/ARCHITECTURE_AND_DATABASE.md)** | Full system topography and database relational design | Mermaid Architecture Diagram, Mermaid ER Diagram, Indexing Strategy |
| **[API & Security Architecture](file:///c:/Users/ishan/OneDrive/Desktop/CC/commerce-craft/docs/API_AND_SECURITY.md)** | Backend API contracts and 6-layer defense strategy | REST API Reference (`/api/*`), Server Actions Table, CSRF, Rate Limiting, Zod |
| **[Authentication & RBAC Flow](file:///c:/Users/ishan/OneDrive/Desktop/CC/commerce-craft/docs/AUTHENTICATION_AND_RBAC.md)** | Zero-trust identity and role-based access control | Mermaid Sequence & Flowchart Diagrams, `isAdmin()` & Clerk JWT sync |
| **[Setup, Installation & Deployment](file:///c:/Users/ishan/OneDrive/Desktop/CC/commerce-craft/docs/SETUP_AND_DEPLOYMENT.md)** | Complete developer onboarding and production deployment | ASCII Folder Structure Tree, Environment Variables Table, Vercel Guide |
| **[Troubleshooting & Future Scope](file:///c:/Users/ishan/OneDrive/Desktop/CC/commerce-craft/docs/TROUBLESHOOTING_AND_FUTURE.md)** | Operational error resolution and strategic roadmap | Connection Pool Fixes, Rate Limit 429s, Redis Caching, i18n, WebSockets |

---

## ✨ Features

### 🛒 Customer Storefront Experience
- **Dynamic Hero Banners**: Promotional banner carousels with scheduled visibility and instant CTA routing.
- **Advanced Catalog & Filtering**: Instant case-insensitive keyword search, category filtering, and price range sorting.
- **Interactive Product Galleries**: Smooth image zoom on hover, stock status indicators, and floating discount badges.
- **Persistent Cart & Wishlist**: Real-time client state management via Zustand with database synchronization upon authentication.
- **Product Reviews & Ratings**: 1–5 star rating submissions with automatic aggregate calculations and verified buyer badges.
- **Guest & User Order Tracking**: Real-time order tracking by email and UUID, complete with printable HTML/PDF invoice generation.
- **Luxury Dark Mode**: Seamless theme toggling with high-contrast, tailored dark mode palettes and micro-animations.

### 🏢 Executive Admin Suite
- **Analytics Dashboard**: Real-time KPI summary cards (Total Revenue, Active Orders, Customer Base, Product Count) and 30-day revenue trend charts powered by Recharts.
- **Low Stock Intelligence**: Automated inventory alerting for products reaching critical threshold levels (`inventory <= 10`).
- **Order Fulfillment Control**: Comprehensive order management with instant fulfillment transitions (`PENDING` ➔ `PROCESSING` ➔ `SHIPPED` ➔ `DELIVERED` ➔ `CANCELLED`).
- **Coupon & Promotion Engine**: Create and manage `PERCENTAGE` or `FLAT` discount codes with usage limits, expiration dates, and active toggles.
- **Product & Banner Management**: Complete CRUD capabilities with Cloudinary image upload integration.

---

## 🛠️ Tech Stack

| Category | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | [Next.js 16 (App Router)](https://nextjs.org/), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Styling & UI** | [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/), [Embla Carousel](https://www.embla-carousel.com/) |
| **State Management** | [Zustand](https://docs.pmnd.rs/zustand/) (Client Cart/Wishlist), [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) (Form Validation) |
| **Backend & ORM** | [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations), [Prisma ORM v7](https://www.prisma.io/), [`@prisma/adapter-pg`](https://www.prisma.io/docs/orm/overview/databases/postgresql) |
| **Database** | [Neon Serverless PostgreSQL](https://neon.tech/) |
| **Authentication** | [Clerk](https://clerk.com/) (Secure user & role-based admin authentication) |
| **Payments** | [Stripe](https://stripe.com/) (Payment Intents API), [Razorpay](https://razorpay.com/) (Indian Payment Gateway) |
| **Media & Emails** | [Cloudinary](https://cloudinary.com/) (Image CDN & Optimization), [Resend](https://resend.com/) (Transactional Emails) |
| **Charts & Alerts** | [Recharts](https://recharts.org/), [Sonner](https://sonner.emilkowal.ski/) (Toast notifications) |

---

## 🏛️ Architecture

CommerceCraft follows a modern **Server-First Architecture** utilizing Next.js App Router conventions:

```mermaid
graph TD
    Client[Client Storefront / Admin UI] -->|Server Actions & Form Mutations| Server[Next.js Server Layer]
    Client -->|Client State / LocalStorage| Zustand[Zustand Cart & Wishlist Store]
    Server -->|Auth & Metadata Verification| Clerk[Clerk Auth SDK]
    Server -->|SQL Queries via @prisma/adapter-pg| Prisma[Prisma ORM Layer]
    Prisma -->|Serverless TCP / WebSocket| DB[(Neon PostgreSQL Database)]
    Server -->|Payment Intent Creation| Stripe[Stripe API / Razorpay API]
    Stripe -->|Webhook Notification| Server
    Server -->|Transactional Confirmation| Resend[Resend Email Service]
```

1. **Server Actions (`src/actions/`)**: Direct backend functions replace traditional API endpoints for CRUD operations, checkout validation, and admin mutations, ensuring maximum type safety and zero client bundling overhead.
2. **Database Adapter Layer**: Utilizes Node Postgres (`pg`) wrapped in `@prisma/adapter-pg` for optimal connection pooling with serverless PostgreSQL.
3. **Resilient Fallback Design**: Built-in development mocks allow the application to process checkout flows and generate invoice HTML templates even when external payment or email API keys are unconfigured in local development.

---

## 📂 Folder Structure

```text
commerce-craft/
├── prisma/
│   ├── schema.prisma       # Database schema definitions (User, Product, Order, Coupon, Banner, Review)
│   └── seed.ts             # Initial database seeding script
├── src/
│   ├── actions/            # Next.js Server Actions (Product, Order, Checkout, Cart, Coupon, Review, Banner)
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── (auth)/         # Clerk authentication routes (/sign-in, /sign-up)
│   │   ├── admin/          # Executive Admin Dashboard & management views
│   │   ├── cart/           # Shopping cart view
│   │   ├── categories/     # Category browsing routes
│   │   ├── checkout/       # Multi-step checkout & payment flow
│   │   ├── orders/         # Order tracking & printable invoice pages
│   │   ├── product/        # Dynamic product detail pages
│   │   ├── products/       # Storefront catalog & search view
│   │   ├── wishlist/       # User wishlist page
│   │   ├── globals.css     # Global Tailwind styling, design tokens & keyframe animations
│   │   └── layout.tsx      # Root layout with Clerk and Theme providers
│   ├── components/         # Reusable UI primitives and feature components
│   │   ├── admin/          # Analytics cards, charts, low stock alerts, order tables
│   │   ├── cart/           # Cart summary, item cards
│   │   ├── checkout/       # Address forms, payment selectors, Stripe/Razorpay forms
│   │   ├── home/           # Banner carousels, category grids, hero banners
│   │   ├── layout/         # Header navigation, footer, mobile sidebar
│   │   ├── orders/         # Fulfillment timeline, invoice layouts
│   │   ├── product/        # Product cards, image galleries, reviews, share buttons
│   │   └── ui/             # Glassmorphic modals, skeletons, empty states, theme toggles
│   ├── hooks/              # Custom React hooks & Zustand state stores (use-cart, use-wishlist)
│   └── lib/                # Shared utilities (Prisma client singleton, Resend email helper, Cloudinary)
├── public/                 # Static assets and icons
├── package.json            # Project dependencies and npm scripts
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Installation

### Prerequisites
- **Node.js**: Version 20.x or higher
- **npm**: Version 10.x or higher (or pnpm / yarn / bun)
- **PostgreSQL Database**: A [Neon](https://neon.tech/) serverless database instance

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/commerce-craft.git
cd commerce-craft
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Copy the example environment configuration file to create your local `.env`:
```bash
cp .env.example .env
```
*(See [Environment Variables](#-environment-variables) below for required keys).*

---

## 🔑 Environment Variables

Create a `.env` file in the root directory and configure the following variables:

| Variable Name | Description | Required | Development Fallback |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string (Neon Serverless URL) | **Yes** | None (Required for DB access) |
| `NEXT_PUBLIC_APP_URL` | Base public URL of the application (`http://localhost:3000`) | **Yes** | Defaults to `http://localhost:3000` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Auth frontend publishable key | **Yes** | Auth components will prompt setup |
| `CLERK_SECRET_KEY` | Clerk Auth backend secret key | **Yes** | Required for server auth |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe client publishable key | Optional | Fallback mock payment simulation |
| `STRIPE_SECRET_KEY` | Stripe backend secret key | Optional | Fallback mock payment simulation |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay gateway key ID | Optional | Fallback mock payment simulation |
| `RAZORPAY_KEY_SECRET` | Razorpay gateway secret key | Optional | Fallback mock payment simulation |
| `RESEND_API_KEY` | Resend API key for sending order emails | Optional | Logs invoice HTML to console in dev |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for media assets | Optional | Standard URL input fallback |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Optional | Standard URL input fallback |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Optional | Standard URL input fallback |

> [!NOTE]
> **Developer Experience Feature**: If payment gateway or email API keys are left blank during local development, CommerceCraft automatically activates development fallback mocks. You can complete orders, verify checkout math, and preview generated HTML invoices without external service accounts!

---

## 🗄️ Database Setup

CommerceCraft uses Prisma ORM to manage database migrations and schemas.

### 1. Generate Prisma Client
```bash
npx prisma generate
```

### 2. Push Schema to Database
Push the database schema directly to your Neon PostgreSQL instance:
```bash
npx prisma db push
```
*(Alternatively, run `npx prisma migrate dev` if you want to create migration history files).*

### 3. Seed Initial Data
Populate the database with sample categories, luxury products, promotional banners, and initial coupons:
```bash
npm run seed
# or directly via tsx:
npx tsx prisma/seed.ts
```

---

## 💻 Running Locally

Start the Next.js development server with Turbopack enabled:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the customer storefront.
To access the executive admin panel, navigate to [http://localhost:3000/admin](http://localhost:3000/admin) *(ensure your Clerk user account has the `role: "ADMIN"` public metadata assigned in the Clerk dashboard).*

### Available Scripts
- `npm run dev`: Starts the local development server.
- `npm run build`: Compiles and optimizes the application for production deployment.
- `npm run start`: Runs the production server locally after building.
- `npm run lint`: Runs ESLint across the codebase to check for code quality and styling errors.

---

## 🌐 Deployment

CommerceCraft is optimized for seamless deployment on [Vercel](https://vercel.com/):

1. **Push your code** to a GitHub, GitLab, or Bitbucket repository.
2. **Import the project** into your Vercel account.
3. **Configure Environment Variables** in the Vercel Project Settings (paste all production keys from your `.env`).
4. **Deploy**: Vercel will automatically detect Next.js, run `npx prisma generate` during the install phase, execute `npm run build`, and deploy your storefront to a global Edge CDN.

### Database Connection Pooling in Production
When deploying to serverless platforms like Vercel, ensure your `DATABASE_URL` uses Neon's **Pooled Connection String** (port `6543` with `?sslmode=require&pgbouncer=true` or similar) to prevent database connection exhaustion during traffic spikes.

---

## 📸 Screenshots Placeholder

| Storefront Homepage | Dynamic Product Detail |
| :---: | :---: |
| ![Homepage Placeholder](https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=600) *Glassmorphic hero banners and product cards* | ![Product Detail Placeholder](https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600) *Interactive image zoom and verified review ratings* |

| Secure Multi-Gateway Checkout | Executive Admin Analytics Dashboard |
| :---: | :---: |
| ![Checkout Placeholder](https://images.unsplash.com/photo-1556742049-0a67d55febc4?auto=format&fit=crop&q=80&w=600) *Stripe & Razorpay payment integration with coupon calculation* | ![Admin Dashboard Placeholder](https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600) *Recharts revenue tracking and low stock inventory alerts* |

---

## 🔮 Future Improvements

We are continuously evolving CommerceCraft. Here are key items on our architectural roadmap:

- [ ] **AI-Powered Product Recommendations**: Integrate the OpenAI API to analyze customer search queries and browsing history, providing smart, personalized product suggestions with lightweight explanations.
- [ ] **Internationalization (i18n) & Multi-Currency**: Automatic currency conversion and localized translations (English, Spanish, French, Hindi) based on customer geolocation.
- [ ] **Real-Time Inventory WebSockets**: Live stock level countdowns and instant notification broadcasts when items sell out during high-demand flash sales.
- [ ] **Customer Loyalty & Rewards Program**: Points accumulation system allowing verified buyers to redeem points for checkout discounts or exclusive product access.
- [ ] **Automated PDF Invoice Attachment**: Directly attach generated PDF invoices to Resend order confirmation emails using server-side PDF rendering libraries.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

```text
MIT License

Copyright (c) 2026 CommerceCraft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🤝 Contributors

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

### How to Contribute
1. **Fork the Project** (`https://github.com/yourusername/commerce-craft/fork`)
2. **Create your Feature Branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your Changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the Branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Core Team & Acknowledgments
- **Project Lead & Core Architect**: CommerceCraft Development Team
- **Special Thanks**: Thanks to the Vercel, Neon, Clerk, and Prisma communities for their outstanding developer tools and documentation.

---

<div align="center">
  <p>Built with ❤️ and passion for exceptional web design.</p>
  <a href="#top">⬆️ Back to Top</a>
</div>
