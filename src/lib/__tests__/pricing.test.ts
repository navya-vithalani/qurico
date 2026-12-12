import { describe, expect, it } from 'vitest';
import { ACTIVE_OFFER, findOffer } from '@/data/offers';
import { PRODUCTS_BY_SLUG } from '@/data/products';
import { estimateDeliveryFromPin, isValidPin } from '@/lib/delivery';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import {
  buildCartLineId,
  calculatePricing,
  STANDARD_DELIVERY_FEE,
} from '@/lib/pricing';

describe('pricing helpers', () => {
  it('computes subtotal, coupon discount, and free delivery threshold', () => {
    const totals = calculatePricing(
      [{ id: '1', slug: 'keyhole-locket-bracelet', qty: 1, custom: {} }],
      PRODUCTS_BY_SLUG,
      ACTIVE_OFFER,
    );

    expect(totals.subtotal).toBe(1499);
    expect(totals.discount).toBe(225); // Math.round(1499 * 0.15)
    expect(totals.delivery).toBe(0); // 1499 - 225 = 1274 >= 999
    expect(totals.total).toBe(1274);
  });

  it('charges ₹79 delivery when discounted subtotal is below ₹999', () => {
    const totals = calculatePricing(
      [{ id: '1', slug: 'cipher-ring', qty: 1, custom: {} }],
      PRODUCTS_BY_SLUG,
      ACTIVE_OFFER,
    );

    expect(totals.subtotal).toBe(899);
    expect(totals.discount).toBe(135); // Math.round(899 * 0.15)
    expect(totals.delivery).toBe(STANDARD_DELIVERY_FEE);
    expect(totals.total).toBe(899 - 135 + 79);
  });

  it('keeps distinct customisations as separate cart line IDs', () => {
    const a = buildCartLineId('cipher-ring', { finish: 'antique-brass', engraving: 'QRC' });
    const b = buildCartLineId('cipher-ring', { finish: 'antique-brass', engraving: 'CAT' });
    expect(a).not.toBe(b);
  });

  it('matches promo codes case-insensitively', () => {
    expect(findOffer('curious15')?.code).toBe('CURIOUS15');
    expect(findOffer('INVALID')).toBeNull();
  });
});

describe('format and delivery helpers', () => {
  it('formats whole rupees with Indian grouping', () => {
    expect(formatRupees(3499)).toBe('₹3,499');
    expect(getDiscountPercent(1499, 1899)).toBe(21);
  });

  it('validates 6-digit Indian PINs and returns delivery estimates', () => {
    expect(isValidPin('560001')).toBe(true);
    expect(isValidPin('012345')).toBe(false);
    const est = estimateDeliveryFromPin('560001', new Date('2026-01-01T00:00:00Z'));
    expect(est?.daysMin).toBe(4);
    expect(est?.daysMax).toBe(6);
  });
});
