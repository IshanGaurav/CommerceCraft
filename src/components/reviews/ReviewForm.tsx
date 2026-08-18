'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { CldUploadWidget } from 'next-cloudinary';
import { createReview, updateReview } from '@/actions/review-actions';
import { Star, ImagePlus, X, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  comment: z.string().min(10, 'Review must be at least 10 characters').max(1000, 'Review is too long'),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  productId: string;
  initialData?: {
    id: string;
    rating: number;
    comment: string | null;
    images: string[];
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function ReviewForm({ productId, initialData, onSuccess, onCancel }: ReviewFormProps) {
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: initialData?.rating || 0,
      comment: initialData?.comment || '',
    }
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const rating = watch('rating');

  const handleImageUpload = (result: { info?: string | { secure_url?: string } }) => {
    if (result.info && typeof result.info === 'object' && result.info.secure_url) {
      if (images.length >= 3) {
        toast?.error?.('Maximum 3 images allowed');
        return;
      }
      setImages(prev => [...prev, (result.info as { secure_url: string }).secure_url]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ReviewFormData) => {
    setIsSubmitting(true);
    
    let res;
    if (initialData) {
      res = await updateReview(initialData.id, { ...data, images });
    } else {
      res = await createReview({ productId, ...data, images });
    }

    if (res.success) {
      toast?.success?.(initialData ? 'Review updated!' : 'Review submitted successfully!');
      if (onSuccess) onSuccess();
    } else {
      toast?.error?.(res.error || 'Failed to submit review');
    }
    
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-slate-50/70 dark:bg-slate-900/40 p-7 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-md">
      
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">Overall Rating</label>
        <div className="flex gap-1.5 items-center" onMouseLeave={() => setHoveredStar(0)}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setValue('rating', star, { shouldValidate: true })}
              onMouseEnter={() => setHoveredStar(star)}
              className="p-1 focus:outline-none transition-transform hover:scale-125 active:scale-95"
            >
              <Star 
                className={`h-8 w-8 transition-colors duration-200 ${
                  star <= (hoveredStar || rating) 
                    ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]' 
                    : 'text-slate-300 dark:text-slate-700 hover:text-amber-300'
                }`} 
              />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-3 inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
              {rating} / 5 Stars
            </span>
          )}
        </div>
        {errors.rating && <p className="text-rose-500 text-xs font-semibold mt-2">{errors.rating.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">Your Detailed Review</label>
        <textarea 
          {...register('comment')}
          placeholder="What did you like or dislike? How does it feel and fit into your lifestyle?"
          rows={4}
          className="w-full p-4 rounded-2xl border border-slate-200/80 bg-white dark:bg-slate-900 dark:border-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none resize-none text-sm sm:text-base font-normal transition-all"
        />
        {errors.comment && <p className="text-rose-500 text-xs font-semibold mt-2">{errors.comment.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">Attach Photos (Optional, max 3)</label>
        
        <div className="flex gap-4 flex-wrap">
          {images.map((url, i) => (
            <div key={i} className="relative h-24 w-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm group">
              <Image src={url} alt={`Review upload ${i + 1}`} fill sizes="96px" className="object-cover transition-transform group-hover:scale-110 duration-300" />
              <button 
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1.5 right-1.5 bg-slate-900/80 text-white rounded-full p-1 hover:bg-rose-600 transition-colors shadow-md"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          
          {images.length < 3 && (
            <CldUploadWidget uploadPreset="commerce_preset" onSuccess={handleImageUpload}>
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="h-24 w-24 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 flex flex-col items-center justify-center text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all bg-white/50 dark:bg-slate-900/30 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 active:scale-95"
                >
                  <ImagePlus className="h-6 w-6 mb-1" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">Add Photo</span>
                </button>
              )}
            </CldUploadWidget>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
        {onCancel && (
          <button 
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 rounded-xl transition-colors active:scale-95"
          >
            Cancel
          </button>
        )}
        <button 
          type="submit"
          disabled={isSubmitting}
          className="group bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500 bg-[length:200%_auto] text-white px-8 py-3.5 rounded-xl font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-indigo-500/20 hover:bg-[position:right_center] transition-all duration-300 active:scale-95 flex items-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : (
            <>
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              {initialData ? 'Update Review' : 'Submit Review'}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

