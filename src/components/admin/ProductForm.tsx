'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { productSchema, ProductFormValues } from '@/types/zod-schemas';
import { createProduct, updateProduct } from '@/actions/product-actions';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { Loader2 } from 'lucide-react';

interface Category {
  id: string;
  name: string;
}

interface ProductFormProps {
  initialData?: ProductFormValues & { id: string } | null;
  categories: Category[];
}

export function ProductForm({ initialData, categories }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ProductFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(productSchema) as any,
    defaultValues: initialData || {
      name: '',
      description: '',
      price: 0,
      originalPrice: '',
      inventory: 0,
      categoryId: '',
      images: [],
      isFeatured: false,
    },
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setIsLoading(true);
      setError(null);

      const action = initialData 
        ? updateProduct(initialData.id, data)
        : createProduct(data);

      const result = await action;

      if (result.success) {
        router.push('/admin/products');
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
  const images = form.watch('images');

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border shadow-sm">
      <h2 className="text-2xl font-bold mb-6">{initialData ? 'Edit Product' : 'Create Product'}</h2>
      
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
        {/* Images */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Product Images</label>
          <ImageUpload
            value={images}
            onChange={(urls) => form.setValue('images', urls)}
            onRemove={(url) => form.setValue('images', form.getValues('images').filter((val) => val !== url))}
          />
          {form.formState.errors.images && (
            <p className="text-sm text-red-500">{form.formState.errors.images.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <input
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Product name"
              {...form.register('name')}
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              {...form.register('categoryId')}
            >
              <option value="" disabled>Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {form.formState.errors.categoryId && (
              <p className="text-sm text-red-500">{form.formState.errors.categoryId.message}</p>
            )}
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Price ($)</label>
            <input
              type="number"
              step="0.01"
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="9.99"
              {...form.register('price')}
            />
            {form.formState.errors.price && (
              <p className="text-sm text-red-500">{form.formState.errors.price.message}</p>
            )}
          </div>

          {/* Original Price */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Original Price ($) (Optional)</label>
            <input
              type="number"
              step="0.01"
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="19.99"
              {...form.register('originalPrice')}
            />
            {form.formState.errors.originalPrice && (
              <p className="text-sm text-red-500">{form.formState.errors.originalPrice.message}</p>
            )}
          </div>

          {/* Inventory */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Inventory (Stock)</label>
            <input
              type="number"
              disabled={isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="100"
              {...form.register('inventory')}
            />
            {form.formState.errors.inventory && (
              <p className="text-sm text-red-500">{form.formState.errors.inventory.message}</p>
            )}
          </div>
          
          {/* Featured */}
          <div className="space-y-2 flex flex-col justify-center pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                disabled={isLoading}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                {...form.register('isFeatured')}
              />
              <span className="text-sm font-medium">Feature on Homepage</span>
            </label>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea
            disabled={isLoading}
            className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Detailed product description..."
            {...form.register('description')}
          />
          {form.formState.errors.description && (
            <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 w-full md:w-auto"
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? 'Save Changes' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}
