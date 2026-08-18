'use client';

import { useState } from 'react';
import { Star, MessageSquarePlus, Sparkles } from 'lucide-react';
import { ReviewForm } from './ReviewForm';
import { ReviewCard, ReviewCardType } from './ReviewCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ReviewsSectionProps {
  productId: string;
  currentUserId: string | null;
  reviews: ReviewCardType[];
}

export function ReviewsSection({ productId, currentUserId, reviews }: ReviewsSectionProps) {
  const [showForm, setShowForm] = useState(false);

  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  const userHasReviewed = currentUserId ? reviews.some(r => r.user.id === currentUserId) : false;

  return (
    <div className="mt-24 pt-16 border-t border-slate-200/80 dark:border-slate-800/80" id="reviews">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
        <div>
          <SectionHeading 
            title="Client Reviews & Ratings" 
            subtitle="Real experiences and honest feedback from our verified community."
          />
          <div className="flex items-center gap-5 mt-6 bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 max-w-md shadow-2xs">
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-amber-500">{averageRating}</div>
            <div className="space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`h-5 w-5 ${star <= Math.round(Number(averageRating)) ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]' : 'text-slate-300 dark:text-slate-700'}`} 
                  />
                ))}
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Based on {totalReviews} verified {totalReviews === 1 ? 'review' : 'reviews'}</p>
            </div>
          </div>
        </div>

        <div>
          {!showForm && !userHasReviewed && (
            <button 
              onClick={() => setShowForm(true)}
              className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white text-white dark:text-slate-950 px-7 py-4 rounded-2xl font-extrabold text-sm tracking-wide uppercase shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <MessageSquarePlus className="h-4 w-4 text-amber-400 dark:text-indigo-600 transition-transform duration-300 group-hover:rotate-12" />
              Write a Review
            </button>
          )}
        </div>
      </div>

      {showForm && !userHasReviewed && (
        <div className="mb-14 animate-in fade-in-50 slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Share Your Experience</h3>
          </div>
          <ReviewForm productId={productId} onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-slate-200/80 dark:border-slate-800/80">
        {reviews.length === 0 ? (
          <div className="py-20 text-center bg-slate-50/50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 mt-6">
            <Star className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-3 stroke-1" />
            <p className="text-base font-bold text-slate-700 dark:text-slate-300">No reviews yet</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Be the first to share your thoughts on this luxury piece!</p>
          </div>
        ) : (
          reviews.map(review => (
            <ReviewCard 
              key={review.id}
              review={review}
              currentUserId={currentUserId}
              productId={productId}
            />
          ))
        )}
      </div>
    </div>
  );
}

