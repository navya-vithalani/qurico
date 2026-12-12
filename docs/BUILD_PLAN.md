# qurico: Build Plan

Six passes. Run one at a time, check it yourself, commit, then start the next.

**Prompt to paste for each pass:**
> Read docs/PRD.md, docs/TRD.md, docs/DESIGN.md and docs/BUILD_PLAN.md. Do Pass N only. Follow the code rules, mark all fake behaviour with `// MOCK:`, run the build, then list what you did and anything you couldn't.

**Before Pass 1:** put the frames in `public/frames/` named `frame_0001.webp` to `frame_0242.webp`, the ad at `public/video/qurico-ad.mp4`, and logos in `public/brand/` if ready. SVG text should be converted to outlines.

## Pass 1: Foundation
- Next.js project, folder structure, design tokens, fonts, UI primitives.
- Data model, 12 products, placeholders, sample reviews.
- Empty routes and storage helper.

**Done when:** every route opens, the build passes, placeholders show.

## Pass 2: Landing page
- Welcome screen, ad player, frame loader, scroll mapping, snapping.
- Six stops with copy, footer, reduced motion.

**Done when:** text never shows mid-transition; scrolling back works; Slow 4G stays usable; the ad cuts to frame 1 with no flash; stop frame numbers are confirmed by eye.

## Pass 3: Store logic
- Search, filters, sort, product pages, customiser.
- Cart, coupon, addresses, three payment tabs, mock sign-in, order history.

**Done when:** a full order works end to end and survives a reload; pricing tests pass.

## Pass 4: Store design and cleanup
- Apply `DESIGN.md` everywhere, empty and error states, small interactions.
- Split large files, remove dead code, fix layout and keyboard issues.

**Done when:** it looks like one product at 360 px, 768 px and 1440 px.

## Pass 5: PWA and phone
- Manifest, icons, service worker, offline page, phone redirect, touch polish.

**Done when:** installs on Android and iPhone, opens at `/store`, works offline after one visit, phones never see the landing page.

## Pass 6: SEO and launch
- Metadata, sitemap, robots, structured data, share images, final performance check.
- Deploy to Vercel and set the env vars.
- You: verify in Google Search Console and submit the sitemap.

**Done when:** sitemap and robots load on the live site and Search Console accepts the sitemap.

## Later: real images
Add files to `public/products/` and update `products.ts`.
