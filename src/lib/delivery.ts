const PIN_REGEX = /^[1-9][0-9]{5}$/;

export interface DeliveryEstimate {
  daysMin: number;
  daysMax: number;
  formattedRange: string;
}

export function isValidPin(pin: string): boolean {
  return PIN_REGEX.test(pin.trim());
}

/**
 * Estimates a 3–7 day delivery window from the first digit of a 6-digit Indian PIN.
 */
// MOCK: Simulates PIN-based courier transit estimation; replace with courier serviceability API.
export function estimateDeliveryFromPin(
  pin: string,
  fromDate: Date = new Date(),
): DeliveryEstimate | null {
  const clean = pin.trim();
  if (!isValidPin(clean)) return null;

  const firstDigit = Number(clean[0]);
  // Zones 1–4 (metros & major hubs): 3–4 days; 5–7: 4–6 days; 8–9: 5–7 days.
  let daysMin = 4;
  let daysMax = 6;
  if (firstDigit <= 4) {
    daysMin = 3;
    daysMax = 4;
  } else if (firstDigit >= 8) {
    daysMin = 5;
    daysMax = 7;
  }

  const start = new Date(fromDate);
  start.setDate(start.getDate() + daysMin);
  const end = new Date(fromDate);
  end.setDate(end.getDate() + daysMax);

  const fmt = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return {
    daysMin,
    daysMax,
    formattedRange: `${fmt.format(start)} – ${fmt.format(end)}`,
  };
}
