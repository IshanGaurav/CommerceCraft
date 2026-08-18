'use server';

import { prisma } from '@/lib/prisma';

export async function getProductsByIds(ids: string[]) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const validIds = ids.filter((id) => typeof id === 'string' && id.trim().length > 0).slice(0, 50); // cap at 50 to prevent query DOS
  if (validIds.length === 0) return [];
  
  const productsRaw = await prisma.product.findMany({
    where: { id: { in: validIds } },
    select: {
      id: true,
      slug: true,
      name: true,
      price: true,
      originalPrice: true,
      images: true,
      category: {
        select: { name: true },
      },
    },
  });

  // Map to ProductCard format and preserve ordering based on the `ids` array
  const formatted = productsRaw.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category.name,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    image: p.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    rating: 5,
    reviews: 0,
  }));

  // Sort according to original `ids` array (recently viewed order)
  return formatted.sort((a, b) => validIds.indexOf(a.id) - validIds.indexOf(b.id));
}

export async function getProductById(id: string) {
  if (!id || typeof id !== 'string') return null;
  const [p, reviewStats] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        price: true,
        originalPrice: true,
        inventory: true,
        images: true,
        category: { select: { name: true } },
      },
    }),
    prisma.review.aggregate({
      where: { productId: id },
      _avg: { rating: true },
      _count: { _all: true },
    }),
  ]);

  if (!p) return null;
  const reviewsCount = reviewStats._count._all;
  const rating = reviewsCount > 0 && reviewStats._avg.rating ? Number(reviewStats._avg.rating) : 4.8;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    category: p.category.name,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    inventory: p.inventory,
    images: p.images.length > 0 ? p.images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'],
    rating,
    reviewsCount,
  };
}

export async function getCustomersAlsoBought(productIds: string[], limit = 4) {
  if (!Array.isArray(productIds) || productIds.length === 0) return [];
  const validIds = productIds.filter((id) => typeof id === 'string' && id.trim().length > 0).slice(0, 20);
  if (validIds.length === 0) return [];
  const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 20);

  // 1. Find all orderIds where any of these products were ordered
  const orderItems = await prisma.orderItem.findMany({
    where: { productId: { in: validIds } },
    select: { orderId: true },
  });

  const orderIds = Array.from(new Set(orderItems.map((item) => item.orderId)));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let alsoBoughtProducts: any[] = [];

  if (orderIds.length > 0) {
    // 2. Find all products in those orders excluding the input productIds
    const relatedOrderItems = await prisma.orderItem.findMany({
      where: {
        orderId: { in: orderIds },
        productId: { notIn: productIds },
      },
      select: {
        productId: true,
        product: {
          select: {
            id: true,
            slug: true,
            name: true,
            price: true,
            originalPrice: true,
            images: true,
            category: { select: { name: true } },
          },
        },
      },
    });

    // Count frequency of each product
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const frequencyMap = new Map<string, { product: any; count: number }>();
    for (const item of relatedOrderItems) {
      if (!item.product) continue;
      const existing = frequencyMap.get(item.productId);
      if (existing) {
        existing.count += 1;
      } else {
        frequencyMap.set(item.productId, { product: item.product, count: 1 });
      }
    }

    const sorted = Array.from(frequencyMap.values()).sort((a, b) => b.count - a.count);
    alsoBoughtProducts = sorted.slice(0, limit).map((entry) => entry.product);
  }

  // 3. Fallback / Fill up to limit if order history is empty or small
  if (alsoBoughtProducts.length < limit) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const existingIds = new Set([...productIds, ...alsoBoughtProducts.map((p: any) => p.id)]);

    // Get categoryIds of the target products to find similar items
    const sourceProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { categoryId: true },
    });
    const categoryIds = Array.from(new Set(sourceProducts.map((p) => p.categoryId)));

    const fallbackProducts = await prisma.product.findMany({
      where: {
        id: { notIn: Array.from(existingIds) },
        ...(categoryIds.length > 0 ? { categoryId: { in: categoryIds } } : {}),
      },
      select: {
        id: true,
        slug: true,
        name: true,
        price: true,
        originalPrice: true,
        images: true,
        category: { select: { name: true } },
      },
      take: limit - alsoBoughtProducts.length,
      orderBy: { isFeatured: 'desc' },
    });

    // If still not enough (e.g., small category), get any popular luxury products
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let generalFallback: any[] = [];
    if (alsoBoughtProducts.length + fallbackProducts.length < limit) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const allFoundIds = new Set([...existingIds, ...fallbackProducts.map((p: any) => p.id)]);
      generalFallback = await prisma.product.findMany({
        where: { id: { notIn: Array.from(allFoundIds) } },
        select: {
          id: true,
          slug: true,
          name: true,
          price: true,
          originalPrice: true,
          images: true,
          category: { select: { name: true } },
        },
        take: limit - (alsoBoughtProducts.length + fallbackProducts.length),
        orderBy: { inventory: 'desc' },
      });
    }

    alsoBoughtProducts = [...alsoBoughtProducts, ...fallbackProducts, ...generalFallback];
  }

  // 4. Format to ProductCard format
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return alsoBoughtProducts.map((p: any) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category?.name || 'Luxury Collection',
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    image: p.images && p.images[0] ? p.images[0] : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    rating: 4.9,
    reviews: 14,
    badge: 'ALSO BOUGHT',
  }));
}
