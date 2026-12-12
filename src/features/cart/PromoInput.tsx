'use client';

import { useState, type FormEvent } from 'react';
import { Badge, Button } from '@/components/ui';
import { useCart } from './CartContext';

export function PromoInput() {
  const { couponCode, pricing, applyCoupon, clearCoupon } = useCart();
  const [input, setInput] = useState(couponCode || '');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const res = applyCoupon(input);
    setFeedback({ ok: res.ok, text: res.message });
  }

  return (
    <div className="space-y-2">
      {pricing.appliedOffer ? (
        <div className="flex items-center justify-between gap-2 rounded-[12px] bg-lavender px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Badge variant="brass">{pricing.appliedOffer.code}</Badge>
            <span className="text-xs font-medium text-iris">
              {pricing.appliedOffer.label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              clearCoupon();
              setInput('');
              setFeedback(null);
            }}
            className="text-xs font-medium text-error hover:underline cursor-pointer"
          >
            Remove
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="promo-code-input" className="sr-only">
            Promo code
          </label>
          <input
            id="promo-code-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Promo code (try CURIOUS15)"
            className="h-11 flex-1 rounded-[12px] border border-iris/20 bg-lavender px-3.5 font-mono text-sm uppercase text-ink placeholder:normal-case placeholder:font-sans placeholder:text-ink/50 focus:border-amethyst"
          />
          <Button type="submit" variant="secondary" size="sm" className="h-11">
            Apply
          </Button>
        </form>
      )}

      {feedback && !feedback.ok ? (
        <p className="text-xs text-error" role="alert">
          {feedback.text}
        </p>
      ) : null}
    </div>
  );
}
