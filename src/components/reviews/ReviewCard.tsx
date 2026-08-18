'use client';

import { useState } from 'react';
import { Star, CheckCircle, ThumbsUp, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import { ReviewForm } from './ReviewForm';
import { toggleReviewLike, deleteReview } from '@/actions/review-actions';
import { toast } from 'sonner';

export interface ReviewCardType {
  id: string;
  rating: number;
  comment: string | null;
  images: string[];
  isVerifiedPurchase: boolean;
  createdAt: Date;
  user: { id: string; firstName: string | null; lastName: string | null };
  likes: { userId: string }[];
}

interface ReviewCardProps {
  review: ReviewCardType;
  currentUserId: string | null;
  productId: string;
}

export function ReviewCard({ review, currentUserId, productId }: ReviewCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLikeLoading, setIsLikeLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const isAuthor = currentUserId === review.user.id;
  const hasLiked = currentUserId ? review.likes.some(like => like.userId === currentUserId) : false;
  const likesCount = review.likes.length;

  const handleLike = async () => {
    if (!currentUserId) {
      toast?.error?.('Please sign in to like reviews');
      return;
    }
    setIsLikeLoading(true);
    const res = await toggleReviewLike(review.id);
    if (!res.success) {
      toast?.error?.(res.error || 'Failed to like review');
    }
    setIsLikeLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this review?')) return;
    
    const res = await deleteReview(review.id);
    if (res.success) {
      toast?.success?.('Review deleted');
    } else {
      toast?.error?.(res.error || 'Failed to delete review');
    }
  };

  if (isEditing) {
    return (
      <div className="py-8 border-b border-slate-200/80 dark:border-slate-800/80">
        <ReviewForm 
          productId={productId} 
          initialData={review} 
          onSuccess={() => setIsEditing(false)} 
          onCancel={() => setIsEditing(false)} 
        />
      </div>
    );
  }

  return (
    <div className="py-8 group transition-colors hover:bg-slate-50/40 dark:hover:bg-slate-900/20 px-4 -mx-4 rounded-2xl">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-4">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-500 p-0.5 shadow-md shadow-indigo-500/20 shrink-0">
            <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center font-extrabold text-base text-slate-900 dark:text-white">
              {review.user.firstName ? review.user.firstName[0].toUpperCase() : 'U'}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-extrabold text-base text-slate-900 dark:text-white">{review.user.firstName} {review.user.lastName}</span>
              {review.isVerifiedPurchase && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wide uppercase text-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-300 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-500/30">
                  <CheckCircle className="h-3 w-3 text-emerald-500" />
                  Verified Buyer
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5 mt-1.5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`h-4 w-4 ${star <= review.rating ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.4)]' : 'text-slate-200 dark:text-slate-700'}`} 
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                • {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
              </span>
            </div>
          </div>
        </div>

        {isAuthor && (
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowMenu(!showMenu)} 
              className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="More options"
            >
              <MoreVertical className="h-5 w-5" />
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-xl overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-150">
                <button 
                  type="button"
                  onClick={() => { setIsEditing(true); setShowMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                >
                  <Edit2 className="h-3.5 w-3.5 text-indigo-500" /> Edit
                </button>
                <button 
                  type="button"
                  onClick={() => { handleDelete(); setShowMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold uppercase tracking-wider text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-left border-t border-slate-100 dark:border-slate-800"
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-500" /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {review.comment && (
        <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap mb-5 leading-relaxed font-normal text-sm sm:text-base">
          {review.comment}
        </p>
      )}

      {review.images.length > 0 && (
        <div className="flex gap-4 mb-5 overflow-x-auto pb-2 custom-scrollbar">
          {review.images.map((img, i) => (
            <div key={i} className="relative h-28 w-28 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shrink-0 cursor-pointer hover:opacity-95 hover:scale-102 transition-all shadow-sm">
              <Image src={img} alt="Review attachment" fill sizes="112px" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4">
        <button 
          type="button"
          onClick={handleLike}
          disabled={isLikeLoading}
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-full px-4 py-2 border shadow-2xs active:scale-95 ${
            hasLiked 
              ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300 scale-105' 
              : 'border-slate-200/80 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50'
          }`}
        >
          <ThumbsUp className={`h-3.5 w-3.5 ${hasLiked ? 'fill-indigo-600 text-indigo-600 dark:fill-indigo-400 dark:text-indigo-400' : ''}`} />
          {likesCount > 0 ? `${likesCount} Helpful` : 'Helpful'}
        </button>
      </div>
    </div>
  );
}

