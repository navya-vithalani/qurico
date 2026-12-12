import type { SampleReview } from '@/lib/types';

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    productSlug: 'nine-lives-puzzle-box',
    author: 'Aarav M.',
    city: 'Bengaluru',
    rating: 5,
    quote:
      'Took me twenty quiet minutes to find the third slide. The brass catch clicks like an old pocket watch.',
    isSample: true,
  },
  {
    id: 'rev-2',
    productSlug: 'nine-lives-puzzle-box',
    author: 'Meera K.',
    city: 'Pune',
    rating: 5,
    quote:
      'Hid a birthday riddle inside the velvet drawer. Nobody at dinner guessed there was a secret compartment.',
    isSample: true,
  },
  {
    id: 'rev-3',
    productSlug: 'keyhole-locket-bracelet',
    author: 'Rhea S.',
    city: 'Mumbai',
    rating: 5,
    quote:
      'Heavy enough to feel real, light enough for every day. The rolled scroll inside actually stays dry and snug.',
    isSample: true,
  },
  {
    id: 'rev-4',
    productSlug: 'cheshire-labyrinth-keychain',
    author: 'Kabir T.',
    city: 'Delhi',
    rating: 5,
    quote:
      'My hands reach for it on every call. Solving the ball maze to pop the back lid never gets old.',
    isSample: true,
  },
  {
    id: 'rev-5',
    productSlug: 'cipher-ring',
    author: 'Nisha V.',
    city: 'Chennai',
    rating: 4,
    quote:
      'Spins smoothly without rattling. Having our anniversary coordinates inside makes it feel quietly ours.',
    isSample: true,
  },
  {
    id: 'rev-6',
    productSlug: 'wax-seal-kit',
    author: 'Devika R.',
    city: 'Jaipur',
    rating: 5,
    quote:
      'The plum wax melts clean and the brass stamp leaves crisp edges. Turned plain envelopes into keepsakes.',
    isSample: true,
  },
];

export function getReviewsForProduct(slug: string): SampleReview[] {
  const exact = SAMPLE_REVIEWS.filter((review) => review.productSlug === slug);
  if (exact.length >= 2) return exact;
  const general = SAMPLE_REVIEWS.filter((review) => review.productSlug !== slug);
  return [...exact, ...general].slice(0, 2);
}

export const LANDING_REVIEWS: SampleReview[] = SAMPLE_REVIEWS.slice(0, 2);
