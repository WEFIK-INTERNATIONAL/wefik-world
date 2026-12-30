'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Star } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { sanitizeUserFacingError } from '@/lib/sanitize';

export interface ProductReview {
  id: string;
  rating: number;
  review_text: string | null;
  created_at: string;
  profile?: { full_name: string | null } | null;
}

interface ProductReviewsProps {
  product: { id: string; slug: string; title: string; rating_avg: number; rating_count: number };
  reviews: ProductReview[];
  canPost?: boolean;
}

const FIELD_CLASS =
  'w-full px-4 py-2.5 text-[15px] bg-[var(--surface)] border border-[var(--rail-strong)] rounded-[8px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]';

export function ProductReviews({ product, reviews, canPost = true }: ProductReviewsProps) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const hasRating = product.rating_count > 0 && product.rating_avg > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Choose a rating from 1 to 5 stars');
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        toast.error('Please sign in to post a review', {
          action: {
            label: 'Sign In',
            onClick: () => router.push(`/login?redirect=/products/${product.slug}`),
          },
        });
        return;
      }

      const { error } = await supabase.from('reviews').insert({
        product_id: product.id,
        user_id: session.user.id,
        rating,
        review_text: `${title.trim()}: ${comment.trim()}`,
      });
      if (error) throw error;

      toast.success('Thank you. Your review will appear once it has been approved.');
      setRating(0);
      setTitle('');
      setComment('');
    } catch (err: unknown) {
      toast.error(
        sanitizeUserFacingError(err, 'Your review was not saved. Reviews need a claimed or purchased license.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="reviews-heading" className="cf-card p-6 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 id="reviews-heading" className="heading-3 text-[var(--text-primary)]">
            Reviews
          </h2>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Only people with a license for {product.title} can post one.
          </p>
        </div>
        {hasRating && (
          <p className="flex items-center gap-2 text-[15px] font-semibold text-[var(--text-primary)]">
            <Star className="w-4 h-4 fill-current text-[var(--brand)]" aria-hidden="true" />
            {product.rating_avg.toFixed(1)} out of 5 ({product.rating_count})
          </p>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="mt-8 text-[15px] text-[var(--text-secondary)]">No reviews yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {reviews.map((review) => (
            <li key={review.id} className="pt-6 border-t border-[var(--border)]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {review.profile?.full_name || 'License holder'}
                </span>
                <span className="flex text-[var(--brand)]" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }, (_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </span>
              </div>
              {review.review_text && (
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{review.review_text}</p>
              )}
            </li>
          ))}
        </ul>
      )}

      {canPost && <form onSubmit={handleSubmit} className="mt-8 pt-8 border-t border-[var(--border)] space-y-4 max-w-xl">
        <h3 className="text-[17px] font-semibold text-[var(--text-primary)]">Write a review</h3>
        <fieldset>
          <legend className="text-sm text-[var(--text-secondary)]">Your rating</legend>
          <div className="mt-1 flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                aria-pressed={rating === star}
                className="p-2 -ml-0.5 text-[var(--brand)] cursor-pointer"
              >
                <Star className={`w-5 h-5 ${star <= rating ? 'fill-current' : 'opacity-50'}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="review-title" className="block mb-1.5 text-sm text-[var(--text-secondary)]">
            Title
          </label>
          <input
            id="review-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={FIELD_CLASS}
          />
        </div>
        <div>
          <label htmlFor="review-comment" className="block mb-1.5 text-sm text-[var(--text-secondary)]">
            Review
          </label>
          <textarea
            id="review-comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            className={FIELD_CLASS}
          />
        </div>
        <Button type="submit" disabled={submitting} className="h-11 px-6">
          {submitting && <Loader2 className="animate-spin" />}
          Submit review
        </Button>
      </form>}
    </section>
  );
}
