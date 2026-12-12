import type { Offer } from '@/lib/types';

export const OFFERS: Offer[] = [
  {
    code: 'CURIOUS15',
    label: '15% off everything',
    description: 'Take an extra 15% off your subtotal — stacks on top of item discounts.',
    discountPercent: 15,
  },
];

export const ACTIVE_OFFER = OFFERS[0];

export function findOffer(code: string): Offer | null {
  const normalised = code.trim().toUpperCase();
  if (!normalised) return null;
  return OFFERS.find((offer) => offer.code === normalised) ?? null;
}
