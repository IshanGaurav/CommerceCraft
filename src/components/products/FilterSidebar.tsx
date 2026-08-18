'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useState, useEffect } from 'react';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface FilterSidebarProps {
  categories: Category[];
}

export function FilterSidebar({ categories }: FilterSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Local state for debouncing price
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      params.delete('page'); // reset pagination on filter change
      return params.toString();
    },
    [searchParams]
  );

  const toggleCategory = (slug: string) => {
    const current = searchParams.get('category');
    if (current === slug) {
      router.push(`${pathname}?${createQueryString('category', '')}`);
    } else {
      router.push(`${pathname}?${createQueryString('category', slug)}`);
    }
  };

  const toggleInStock = () => {
    const current = searchParams.get('inStock');
    router.push(`${pathname}?${createQueryString('inStock', current ? '' : 'true')}`);
  };
  
  const setRating = (rating: string) => {
    const current = searchParams.get('rating');
    if (current === rating) {
      router.push(`${pathname}?${createQueryString('rating', '')}`);
    } else {
      router.push(`${pathname}?${createQueryString('rating', rating)}`);
    }
  };

  // Debounce price changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (minPrice) params.set('minPrice', minPrice);
      else params.delete('minPrice');
      
      if (maxPrice) params.set('maxPrice', maxPrice);
      else params.delete('maxPrice');
      
      const newQuery = params.toString();
      if (newQuery !== searchParams.toString()) {
         router.push(`${pathname}?${newQuery}`);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [minPrice, maxPrice, pathname, router, searchParams]);

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={searchParams.get('category') === cat.slug}
                onChange={() => toggleCategory(cat.slug)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Price Range</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full h-9 rounded-md border px-3 text-sm"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full h-9 rounded-md border px-3 text-sm"
          />
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Availability</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={searchParams.get('inStock') === 'true'}
            onChange={toggleInStock}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm">In Stock Only</span>
        </label>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Minimum Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={searchParams.get('rating') === rating.toString()}
                onChange={() => setRating(rating.toString())}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm flex items-center gap-1">
                {rating} Stars & Up
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
