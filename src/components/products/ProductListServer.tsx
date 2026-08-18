import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import { ProductCard } from '@/components/ui/ProductCard';
import { Pagination } from './Pagination';

interface ProductListServerProps {
  searchParams: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    inStock?: string;
    sort?: string;
    page?: string;
  };
}

const ITEMS_PER_PAGE = 12;

export async function ProductListServer({ searchParams }: ProductListServerProps) {
  const currentPage = Number(searchParams.page) || 1;
  const skip = (currentPage - 1) * ITEMS_PER_PAGE;

  // Build the where clause dynamically
  const where: Prisma.ProductWhereInput = {};

  if (searchParams.q) {
    where.OR = [
      { name: { contains: searchParams.q, mode: 'insensitive' } },
      { description: { contains: searchParams.q, mode: 'insensitive' } },
    ];
  }

  if (searchParams.category) {
    where.category = { slug: searchParams.category };
  }

  if (searchParams.minPrice || searchParams.maxPrice) {
    where.price = {};
    if (searchParams.minPrice) where.price.gte = Number(searchParams.minPrice);
    if (searchParams.maxPrice) where.price.lte = Number(searchParams.maxPrice);
  }

  if (searchParams.inStock === 'true') {
    where.inventory = { gt: 0 };
  }

  if (searchParams.rating) {
    where.reviews = {
      some: {
        rating: { gte: Number(searchParams.rating) }
      }
    };
  }

  // Build order by
  let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: 'desc' }; // default newest
  if (searchParams.sort === 'price_asc') {
    orderBy = { price: 'asc' };
  } else if (searchParams.sort === 'price_desc') {
    orderBy = { price: 'desc' };
  } else if (searchParams.sort === 'newest') {
    orderBy = { createdAt: 'desc' };
  }

  // Fetch count and data
  const [totalItems, productsRaw] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: ITEMS_PER_PAGE,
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
    }),
  ]);

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  // Map to ProductCard props
  const products = productsRaw.map(p => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category.name,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    image: p.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    rating: 5,
    reviews: 0
  }));

  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">No products found</h3>
        <p className="text-gray-500">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {totalPages > 1 && (
        <Pagination totalPages={totalPages} />
      )}
    </div>
  );
}
