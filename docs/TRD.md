# qurico: Technical Requirements (TRD)

## 1. Stack
| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript strict |
| Runtime | Node.js 22 or later |
| Styling | Tailwind CSS with tokens from `DESIGN.md` |
| Motion | GSAP + ScrollTrigger on the landing page only; CSS transitions in the store |
| QR | `qrcode.react` |
| State | React context + `localStorage` |
| PWA | `app/manifest.ts` + a small hand-written `public/sw.js` |
| Hosting | Vercel, single project |

Use current stable versions, commit the lockfile, and follow Next.js 16 conventions (`proxy.ts`, not `middleware.ts`).

## 2. Code rules
- One job per file. Aim under 500 lines; split before it grows past that.
- Pages compose components. Logic lives in `features/` and `lib/`.
- No component reads `localStorage` directly; use `lib/storage.ts`.
- Every fake behaviour carries a comment: `// MOCK: what is faked, what replaces it`.
- Server Components by default; add `"use client"` only where needed.
- Store money as whole rupees; format with one helper.

## 3. Structure
```
src/
  app/
    layout.tsx  page.tsx  manifest.ts  sitemap.ts  robots.ts
    store/
      layout.tsx  page.tsx
      product/[slug]/page.tsx
      checkout/page.tsx
      orders/page.tsx
  components/ui/          Button, Drawer, Modal, Input, Badge, Tabs
  features/
    landing/
      welcome/            WelcomeScreen, AdPlayer
      scrubber/           FrameCanvas, useFrameLoader, frameCache, useScrollFrames
      stops/              Stop2Logo … Stop6Finale, ReviewStrip, Footer
      config.ts           frame count, stops, focal points, text tone
    catalog/              ProductCard, ProductGrid, SearchBar, Filters, Sort
    product/              Gallery, Customiser, EngravingPreview
    cart/                 CartContext, CartDrawer, CartLine, PromoInput
    checkout/             AddressForm, AddressList, UpiTab, CardTab, CodTab
    auth/                 AuthContext, SignInModal
    orders/               OrdersContext, OrderList
  data/                   products.ts, reviews.ts, offers.ts
  lib/                    storage.ts, pricing.ts, delivery.ts, format.ts, seo.ts, types.ts
  proxy.ts
public/
  frames/     frame_0001.webp … frame_0242.webp
  video/      qurico-ad.mp4
  brand/      logo.svg  wordmark.svg
  products/   real images, added later
  placeholders/  generated SVGs
```
If brand files or the video are missing, show a text wordmark or skip the welcome screen. The build must not fail.

## 4. Data model
```ts
type Category = 'wearable' | 'cipher' | 'relic' | 'kit';

interface Product {
  slug: string; sku: string; name: string; category: Category;
  price: number; mrp?: number; description: string;
  materials: string[]; tags: string[];
  images: { src: string; alt: string; position?: string }[];
  featured?: number;
  options: {
    finishes?: { id: string; label: string; hex: string }[];
    engraving?: { maxLength: number };
    note?: { maxLength: number };
  };
}
interface CartLine { id: string; slug: string; qty: number;
  custom: { finish?: string; engraving?: string; note?: string } }
interface Address { id: string; name: string; phone: string; line1: string;
  line2?: string; city: string; state: string; pin: string }
interface Order { id: string; createdAt: string; lines: OrderLine[];
  subtotal: number; discount: number; delivery: number; total: number;
  address: Address; method: 'upi' | 'card' | 'cod' }
```
`OrderLine` copies name, image and unit price, so old orders don't change when the catalog does. Cart line `id` is built from slug + options.

## 5. Landing page engine
### Config
- `FRAME_COUNT = 242`
- `STOPS = [1, 49, 97, 145, 194, 242]`. These are estimates: check each by eye and edit.
- Per stop: focal point (x, y) and text tone (light or dark).

### Scroll mapping
- A tall track with a pinned full-screen canvas.
- Each stop holds for 60vh of scroll; each transition takes 90vh.
- Progress → frame is a pure function: constant during a hold, linear during a transition.
- When scrolling goes idle inside a transition, snap to the nearest hold.
- Draw only when the frame index changes, inside `requestAnimationFrame`.
- Cover-fit the canvas, interpolating focal points between stops. Cap device pixel ratio at 2.

### Loading
1. Frames 1–25 (page is usable after these).
2. The six stop frames.
3. Every 8th, then 4th, then 2nd, then the rest.

- A queue with up to 6 parallel requests; frames near the current position jump the queue.
- Keep compressed files for all frames, but decoded bitmaps only for about 30 around the current position. Release the others with `close()`.
- If a frame isn't ready, draw the nearest ready one.
- With data saver or a very slow connection, load only the stop frames and crossfade.

### Welcome flow
`welcome → video → landing`, or `welcome → landing`.
- Poster is the video's first frame (`qurico-ad-poster.webp`, extracted by a script; fall back to the video's own first frame).
- Start playback from the button click so sound is allowed.
- Begin loading frames while the welcome screen shows.
- Keep the video visible until frame 1 is drawn, then remove it.
- Remember the visit in `sessionStorage`.

## 6. Store logic
- **Pricing** (`pricing.ts`): subtotal = sum of price × qty; coupon = 15% of subtotal, rounded; delivery = 0 if subtotal − coupon ≥ 999, else 79; total = subtotal − coupon + delivery.
- **Delivery date:** 6-digit PIN; estimate 3–7 days derived from its first digit. `MOCK`.
- **UPI:** `upi://pay?pa=demo@invalid&pn=Qurico%20Demo&am=<TOTAL>&cu=INR`. `MOCK`. This replaces the brief's `qurico@upi`, which could belong to a real person.
- **Card:** accept only the test number; keep it in component memory. `MOCK`.
- **Auth:** interface `user`, `isAuthenticated`, `signIn()`, `signOut()`, all in `AuthContext.tsx`, with `// TODO: Replace with Supabase/Firebase Auth`.
- **Orders:** ID `QRC-` + 4 digits, unique within saved orders.

### Storage
Keys: `qurico:v1:auth`, `:cart`, and per user `:addresses`, `:orders`, `:designs`. All reads and writes are wrapped in try/catch; bad data resets to defaults. Read after mount to avoid server/client mismatches.

## 7. Catalog and placeholders
| Slug | Category | Price / MRP (₹) | Options |
|---|---|---|---|
| keyhole-locket-bracelet | wearable | 1499 / 1899 | finish, engraving, note |
| morse-code-bracelet | wearable | 699 | finish, engraving |
| cipher-ring | wearable | 899 / 1099 | finish, engraving |
| constellation-pendant | wearable | 1199 | finish, engraving, note |
| cheshire-labyrinth-keychain | cipher | 1299 / 1599 | finish, note |
| decoder-coin | cipher | 499 | finish, engraving |
| trinity-knot-puzzle | cipher | 649 / 799 | finish |
| nine-lives-puzzle-box | relic | 3499 / 4299 | finish, engraving, note |
| brass-page-finder-bookmark | relic | 399 | engraving |
| whisker-compass-tray | relic | 1099 | finish, engraving |
| wax-seal-kit | kit | 999 / 1299 | finish, engraving |
| secret-letter-kit | kit | 799 | finish, note |

**Placeholders for now**
- Bracelet, keychain and puzzle box use frames 97, 145 and 194, cropped with `position`.
- The other nine use simple branded SVGs.

**Adding real images later:** put `<slug>.webp` in `public/products/` and change that product's `images` entry. No component changes.

## 8. Phone redirect
`proxy.ts` matches `/` only. A phone user agent gets a temporary (307) redirect to `/store`. Crawlers follow the same rule. Desktops and tablets see the landing page; a narrow desktop window does not redirect.

## 9. PWA
- Manifest: `start_url` and `scope` = `/store`, standalone, icons 192, 512 and maskable.
- Register the service worker with scope `/store`.
- Cache the store shell, product pages and product images. Network first for pages, cache first for hashed assets.
- Never cache the landing frames or video.
- Show an offline page for anything uncached. Change the cache version on each release.

## 10. SEO
In code:
- Server-rendered store and product pages, built statically.
- Unique title, description, canonical URL and share image per public page.
- `sitemap.ts`, `robots.ts`, and Organization + WebSite structured data with the name "qurico".
- `noindex` on checkout and orders.
- No review or rating markup while reviews are samples. Product markup stays off while this is a demo.
- Env vars: `NEXT_PUBLIC_SITE_URL`, `GOOGLE_SITE_VERIFICATION`. Only production is indexable.

By hand after deploying: add the site to Google Search Console, verify it, submit the sitemap, request indexing.

## 11. Quality targets
- Keyboard usable, visible focus, drawers and modals trap focus and close with Escape.
- Images have alt text and fixed aspect ratios.
- No console errors; `npm run build` and type check pass.
- Unit tests for pricing and scroll mapping.
