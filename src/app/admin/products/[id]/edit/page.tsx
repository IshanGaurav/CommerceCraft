import { ProductForm } from '@/components/admin/ProductForm';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ProductFormValues } from '@/types/zod-schemas';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id: resolvedParams.id },
    }),
    prisma.category.findMany({
      select: { id: true, name: true },
      orderBy: { name: 'asc' }
    })
  ]);

  if (!product) {
    notFound();
  }

  const initialData: ProductFormValues & { id: string } = {
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    originalPrice: product.originalPrice ? Number(product.originalPrice) : '',
    inventory: product.inventory,
    categoryId: product.categoryId,
    images: product.images,
    isFeatured: product.isFeatured,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
      </div>
      
      <ProductForm categories={categories} initialData={initialData} />
    </div>
  );
}
