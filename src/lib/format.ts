const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats a whole-rupee integer into an Indian Rupee string, e.g. ₹1,499.
 */
export function formatRupees(amount: number): string {
  const whole = Math.round(Number.isFinite(amount) ? amount : 0);
  return `₹${inrFormatter.format(whole)}`;
}

/**
 * Computes integer discount percentage when mrp > price; otherwise returns 0.
 */
export function getDiscountPercent(price: number, mrp?: number): number {
  if (!mrp || mrp <= price || mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
