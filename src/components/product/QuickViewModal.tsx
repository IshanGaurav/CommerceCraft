'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Modal } from '@/components/ui/Modal';
import { ProductCardType } from '@/components/ui/ProductCard';
import { StockIndicator } from '@/components/ui/StockIndicator';
import { EstimatedDelivery } from '@/components/ui/EstimatedDelivery';
import { useCartStore } from '@/hooks/use-cart';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { Star, Minus, Plus, ShoppingBag, Heart, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductCardType;
}

interface FullProductDetails extends ProductCardType {
  description?: string;
  inventory?: number;
  category?: string;
}

export function QuickViewModal({ isOpen, onClose, product }: QuickViewModalProps) {
  const [fullProduct, setFullProduct] = useState<FullProductDetails>(product);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const addItem = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = wishlistItems.includes(product.id);

  useEffect(() => {
    if (!isOpen) return;
    setQuantity(1);
    setActiveImgIndex(0);
    setFullProduct(product);

    let isMounted = true;
    const fetchDetails = async () => {
      setIsLoadingDetails(true);
      try {
        const { getProductById } = await import('@/actions/product-queries');
        const details = await getProductById(product.id);
        if (isMounted && details) {
          setFullProduct((prev) => ({
            ...prev,
            ...details,
            inventory: details.inventory ?? 15,
          }));
        }
      } catch (err) {
        console.error('Failed to fetch product details for Quick View:', err);
      } finally {
        if (isMounted) setIsLoadingDetails(false);
      }
    };

    fetchDetails();
    return () => {
      isMounted = false;
    };
  }, [isOpen, product.id]);

  const images = fullProduct.images && fullProduct.images.length > 0
    ? fullProduct.images
    : [fullProduct.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'];

  const handleAddToCart = () => {
    addItem({
      id: fullProduct.id,
      name: fullProduct.name,
      slug: fullProduct.slug || fullProduct.id,
      price: fullProduct.price,
      image: images[0],
      quantity,
    });
    toast?.success?.(`${fullProduct.name} added to cart!`);
    onClose();
  };

  const handleToggleWishlist = () => {
    toggleWishlist(fullProduct.id);
    if (!isWishlisted) {
      toast?.success?.(`${fullProduct.name} saved to wishlist!`);
    } else {
      toast?.info?.(`${fullProduct.name} removed from wishlist`);
    }
  };

  const discountPercentage = fullProduct.originalPrice && fullProduct.originalPrice > fullProduct.price
    ? Math.round(((fullProduct.originalPrice - fullProduct.price) / fullProduct.originalPrice) * 100)
    : null;

  const inventory = fullProduct.inventory ?? 15;

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-4xl p-0 overflow-hidden">
      <div className="flex flex-col md:flex-row max-h-[85vh] md:max-h-[75vh] overflow-y-auto md:overflow-hidden">
        
        {/* Left: Image Gallery */}
        <div className="w-full md:w-1/2 bg-slate-100 dark:bg-slate-950/80 p-6 flex flex-col justify-between shrink-0">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-md">
            <Image
              src={images[activeImgIndex] || images[0]}
              alt={fullProduct.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-all duration-300"
            />
            {discountPercentage && (
              <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-gradient-to-r from-amber-500 to-red-500 px-3 py-1 text-xs font-black text-white shadow-md">
                -{discountPercentage}%
              </span>
            )}
          </div>

          {/* Thumbnail Selector */}
          {images.length > 1 && (
            <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImgIndex === idx
                      ? 'border-indigo-600 scale-105 shadow-md dark:border-indigo-400'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Actions */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {fullProduct.badge || fullProduct.category || 'Luxury Collection'}
              </span>
              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 dark:bg-amber-950/30">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300">
                  {fullProduct.rating ? typeof fullProduct.rating === 'number' ? fullProduct.rating.toFixed(1) : '4.8' : '4.8'}
                </span>
              </div>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              {fullProduct.name}
            </h2>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ${fullProduct.price.toFixed(2)}
              </span>
              {fullProduct.originalPrice && fullProduct.originalPrice > fullProduct.price && (
                <span className="text-base font-medium text-slate-400 line-through">
                  ${fullProduct.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock Availability Indicator */}
            <div className="mb-4">
              <StockIndicator inventory={inventory} />
            </div>

            {/* Description */}
            <div className="mb-6">
              {isLoadingDetails ? (
                <div className="space-y-2 py-2">
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-4">
                  {fullProduct.description || 'Experience superior craftsmanship, flagship performance, and timeless elegance with this curated luxury piece.'}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Quantity
              </span>
              <div className="flex items-center rounded-xl border border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-900 h-10 w-32 shadow-2xs">
                <button
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex-1 h-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="flex-1 text-center font-extrabold text-sm text-slate-900 dark:text-white border-x border-slate-200/60 dark:border-slate-800/60 h-full flex items-center justify-center">
                  {quantity}
                </span>
                <button
                  disabled={quantity >= inventory}
                  onClick={() => setQuantity((q) => Math.min(inventory, q + 1))}
                  className="flex-1 h-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={inventory <= 0}
                className="group relative flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_auto] text-white h-12 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:bg-[position:right_center] active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{inventory <= 0 ? 'Out of Stock' : 'Add to Bag'}</span>
                {inventory > 0 && <Sparkles className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" />}
              </button>

              <button
                onClick={handleToggleWishlist}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 active:scale-95 ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-300 text-rose-600 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-400 scale-105'
                    : 'border-slate-200/80 bg-slate-50 hover:bg-white hover:border-slate-300 text-slate-600 dark:border-slate-800/80 dark:bg-slate-900 dark:text-slate-400'
                }`}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Estimated Delivery */}
            <EstimatedDelivery isCompact />

            {/* View Full Product Link */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-center">
              <Link
                href={`/product/${fullProduct.slug || fullProduct.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors group"
              >
                <span>View Full Product Specifications</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </Modal>
  );
}
