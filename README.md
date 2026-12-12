# qurico — curious little things

A demo storefront and cinematic scroll-driven story for **qurico**, an indie brand of tactile, customisable curiosities with secret compartments.

> **Demo site:** All accounts, addresses, payments, PIN delivery estimates, and sample reviews run locally in the browser (`localStorage` / `sessionStorage`) with no real backend or payment processing.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 with tokens from `docs/DESIGN.md`
- **Motion:** GSAP + ScrollTrigger (landing page), CSS transitions (store)
- **QR & Testing:** `qrcode.react`, Vitest
- **PWA:** `src/app/manifest.ts` + store service worker (Pass 5)

## Scripts

```bash
npm run dev             # Start local dev server
npm run build           # Production build
npm run start           # Serve production build
npm run lint            # ESLint
npm run typecheck       # TypeScript strict check
npm run test            # Unit tests (Vitest)
npm run extract:poster  # Extract first frame of public/video/qurico-ad.mp4 via ffmpeg
```

## Project Structure

```text
docs/                   PRD, TRD, DESIGN, and BUILD_PLAN
public/
  brand/                Transparent brand marks (gold & iris) + PWA icons (generated from public/logo/)
  frames/               frame_0001.webp … frame_0242.webp
  logo/                 Source brand PNGs
  placeholders/         Branded SVG illustrations for 9 catalog items
  video/                qurico-ad.mp4 and extracted qurico-ad-poster.webp
src/
  app/
    layout.tsx          Root layout, Outfit + Space Mono fonts, JSON-LD
    page.tsx            Landing experience (/)
    manifest.ts         PWA manifest scoped to /store
    sitemap.ts          Static sitemap
    robots.ts           Crawler rules
    store/
      layout.tsx        Store header & footer shell
      page.tsx          Store catalog (/store)
      product/[slug]/   Product detail & customiser
      checkout/         Demo checkout (noindex)
      orders/           Demo order history (noindex)
  components/ui/        Button, Badge, BrandMark, Drawer, Input, Modal, Tabs
  data/                 products.ts (12 curiosities), reviews.ts, offers.ts (CURIOUS15)
  features/             Domain modules (landing, catalog, product, cart, checkout, auth, orders)
  lib/                  types, storage, pricing, delivery, format, seo
```

## Build Passes

1. **Pass 1 (Foundation):** Next.js 16 setup, design tokens, UI primitives, 12-item catalog, branded assets, placeholder routes, pricing tests.
2. **Pass 2 (Landing):** Welcome overlay, ad film player, 242-frame scroll canvas, 6 stops & reduced motion.
3. **Pass 3 (Store Logic):** Search/filter/sort, customiser & saved designs, cart drawer, promo codes, addresses, UPI/Card/COD tabs, mock sign-in, order history.
4. **Pass 4 (Polish):** Featured carousel, hover-to-expand cards, promo quick-apply, cart bump & responsive QA across 360px / 768px / 1440px.
5. **Pass 5 (PWA & Mobile):** Store service worker (`public/sw.js`), `/store/offline` fallback, phone `/` → `/store` 307 redirect (`src/proxy.ts`), promo film replay.
6. **Pass 6 (SEO & Launch):** Per-page OG share images, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization` + `WebSite`), environment config.

## Deployment & Search Console

Set these environment variables in Vercel (Production only is indexable via `VERCEL_ENV === 'production'`):

- `NEXT_PUBLIC_SITE_URL` — canonical production origin (e.g. `https://qurico.example.com`)
- `GOOGLE_SITE_VERIFICATION` — Google Search Console verification token

After deploying:
1. Verify `/sitemap.xml`, `/robots.txt`, and `/manifest.webmanifest` return HTTP 200.
2. Add the property in Google Search Console, verify using the token, and submit `sitemap.xml`.
