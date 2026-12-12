import type { CartLine, Customisation, Offer, Product } from './types';

export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_FEE = 79;

export interface PricingBreakdown {
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  appliedOffer: Offer | null;
  amountToFreeDelivery: number;
}

/**
 * Builds a deterministic cart line ID from product slug and normalised options
 * so identical customisations merge while distinct customisations stay separate.
 */
export function buildCartLineId(slug: string, custom: Customisation): string {
  const finish = (custom.finish ?? '').trim();
  const engraving = (custom.engraving ?? '').trim();
  const note = (custom.note ?? '').trim();
  return `${slug}::f=${finish}::e=${engraving}::n=${note}`;
}

/**
 * Calculates whole-rupee order totals according to PRD/TRD rules:
 * - subtotal = sum(price * qty)
 * - discount = Math.round(subtotal * (offer.discountPercent / 100))
 * - delivery = 0 if (subtotal - discount) >= 999 or subtotal === 0, else 79
 * - total = subtotal - discount + delivery
 */
export function calculatePricing(
  lines: CartLine[],
  productsBySlug: Record<string, Product>,
  offer: Offer | null = null,
): PricingBreakdown {
  let subtotal = 0;

  for (const line of lines) {
    const product = productsBySlug[line.slug];
    if (!product || line.qty <= 0) continue;
    subtotal += Math.round(product.price) * Math.floor(line.qty);
  }

  const discount =
    offer && subtotal > 0
      ? Math.round((subtotal * offer.discountPercent) / 100)
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const delivery =
    subtotal === 0
      ? 0
      : discountedSubtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE;

  const total = discountedSubtotal + delivery;
  const amountToFreeDelivery =
    subtotal === 0 ? FREE_DELIVERY_THRESHOLD : Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal);

  return {
    subtotal,
    discount,
    delivery,
    total,
    appliedOffer: offer && subtotal > 0 ? offer : null,
    amountToFreeDelivery,
  };
}
