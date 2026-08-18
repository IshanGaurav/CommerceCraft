import { CategoryForm } from '@/components/admin/CategoryForm';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { CategoryFormValues } from '@/types/zod-schemas';

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const category = await prisma.category.findUnique({
    where: { id: resolvedParams.id },
  });

  if (!category) {
    notFound();
  }

  const initialData: CategoryFormValues & { id: string } = {
    id: category.id,
    name: category.name,
    description: category.description || '',
    imageUrl: category.imageUrl || '',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Edit Category</h1>
      </div>
      
      <CategoryForm initialData={initialData} />
    </div>
  );
}
