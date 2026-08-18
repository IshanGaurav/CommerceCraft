import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkRateLimit } from '@/lib/rate-limit';
import { productSchema } from '@/types/zod-schemas';
import { sanitizeObject } from '@/lib/security';
import { isAdmin } from '@/lib/rbac';
import { logger } from '@/lib/logger';
import { generateSlug } from '@/lib/utils';
import { ZodError } from 'zod';

export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
    const rateLimit = await checkRateLimit({ key: `api-products-get-${ip}`, maxRequests: 100, windowMs: 60000 });

    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too Many Requests', status: 429 },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((rateLimit.reset - Date.now()) / 1000)) } }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '12', 10)));
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { category: { select: { name: true, slug: true } } },
      }),
      prisma.product.count(),
    ]);

    return NextResponse.json(
      {
        data: products,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': String(rateLimit.limit),
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      }
    );
  } catch (error) {
    logger.error('API GET /api/products failed', error);
    return NextResponse.json({ error: 'Internal Server Error', status: 500 }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
    const rateLimit = await checkRateLimit({ key: `api-products-post-${ip}`, maxRequests: 30, windowMs: 60000 });

    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too Many Requests', status: 429 },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((rateLimit.reset - Date.now()) / 1000)) } }
      );
    }

    // Verify Admin RBAC
    const authorized = await isAdmin();
    if (!authorized) {
      return NextResponse.json(
        { error: 'Forbidden: Admin privileges required to create products.', status: 403 },
        { status: 403 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload', status: 400 }, { status: 400 });
    }

    const sanitizedData = sanitizeObject(body);
    const validatedData = productSchema.parse(sanitizedData);

    const slug = `${generateSlug(validatedData.name)}-${Date.now().toString().slice(-4)}`;

    const product = await prisma.product.create({
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description,
        price: validatedData.price,
        originalPrice: validatedData.originalPrice || null,
        inventory: validatedData.inventory,
        categoryId: validatedData.categoryId,
        images: validatedData.images,
        isFeatured: validatedData.isFeatured,
      },
    });

    return NextResponse.json(
      { success: true, data: product, status: 201 },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Validation Error', details: error.issues.map((e) => `${e.path.join('.')}: ${e.message}`), status: 400 },
        { status: 400 }
      );
    }
    logger.error('API POST /api/products failed', error);
    return NextResponse.json({ error: 'Internal Server Error', status: 500 }, { status: 500 });
  }
}
