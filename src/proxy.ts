import { NextResponse, type NextRequest } from 'next/server';
import { isPhoneUserAgent } from '@/lib/phoneDetect';

/**
 * TRD Section 8: Redirect phone user agents (and mobile crawlers) visiting `/`
 * straight to `/store` with a 307 temporary redirect.
 */
export function proxy(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') ?? '';
  if (isPhoneUserAgent(userAgent)) {
    const url = new URL('/store', request.url);
    return NextResponse.redirect(url, { status: 307 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/',
};
