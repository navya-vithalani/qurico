'use client';

import { Badge } from '@/components/ui';
import type { SampleReview } from '@/lib/types';

export interface ReviewStripProps {
  reviews: SampleReview[];
}

export function ReviewStrip({ reviews }: ReviewStripProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {reviews.map((review) => (
        <article
          key={review.id}
          className="rounded-[12px] border border-parchment/15 bg-ink/55 p-3.5 text-left text-parchment backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-brass">
              {review.author} • {review.city}
            </span>
            <Badge variant="brass" className="px-2 py-0.5 text-[10px]">
              Sample review
            </Badge>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-parchment/90">
            &ldquo;{review.quote}&rdquo;
          </p>
        </article>
      ))}
    </div>
  );
}
