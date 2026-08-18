'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { categorySchema, CategoryFormValues } from '@/types/zod-schemas';
import { createCategory, updateCategory } from '@/actions/category-actions';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { Loader2 } from 'lucide-react';

interface CategoryFormProps {
  initialData?: CategoryFormValues & { id: string } | null;
}

export function CategoryForm({ initialData }: CategoryFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<CategoryFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(categorySchema) as any,
    defaultValues: initialData || {
      name: '',
      description: '',
      imageUrl: '',
    },
  });

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      setIsLoading(true);
      setError(null);

      const action = initialData 
        ? updateCategory(initialData.id, data)
        : createCategory(data);

      const result = await action;

      if (result.success) {
        router.push('/admin/categories');
        router.refresh();
      } else {
        setError(result.error || 'Something went wrong');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/incompatible-library
  const images = form.watch('imageUrl') ? [form.watch('imageUrl') as string] : [];

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border shadow-sm">
      <h2 className="text-2xl font-bold mb-6">{initialData ? 'Edit Category' : 'Create Category'}</h2>
      
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
        {/* Image */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Category Image</label>
          <ImageUpload
            value={images}
            onChange={(urls) => form.setValue('imageUrl', urls[0] || '')}
            onRemove={() => form.setValue('imageUrl', '')}
          />
          {form.formState.errors.imageUrl && (
            <p className="text-sm text-red-500">{form.formState.errors.imageUrl.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <input
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Category name"
              {...form.register('name')}
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
            )}
          </div>
          
          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              disabled={isLoading}
              className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Brief description..."
              {...form.register('description')}
            />
            {form.formState.errors.description && (
              <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
            )}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 w-full md:w-auto"
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? 'Save Changes' : 'Create Category'}
        </button>
      </form>
    </div>
  );
}
