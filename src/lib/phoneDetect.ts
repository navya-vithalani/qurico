const TABLET_UA_REGEX = /iPad|Tablet|PlayBook|Kindle|Silk(?!.*Mobile)/i;
const PHONE_UA_REGEX =
  /iPhone|iPod|Windows Phone|IEMobile|BlackBerry|Opera Mini|BB10|webOS|Mobile/i;

/**
 * Detects phone user agents (including mobile search crawlers) while keeping
 * desktops and tablets on the landing page.
 */
export function isPhoneUserAgent(userAgent: string): boolean {
  if (!userAgent) return false;
  if (TABLET_UA_REGEX.test(userAgent)) return false;
  if (/Android/i.test(userAgent) && !/Mobile/i.test(userAgent)) return false;
  return PHONE_UA_REGEX.test(userAgent);
}
