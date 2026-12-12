# qurico: Product Requirements (PRD)

Companion files: `TRD.md` (how to build), `DESIGN.md` (how it looks), `BUILD_PLAN.md` (in what order).

## 1. Product
qurico (always lowercase) is an indie brand of tactile, customisable curiosities. The site has two experiences:

- `/`: a cinematic, scroll-driven landing page for desktop.
- `/store`: a responsive storefront, installable as an app on phones.

This release is a **demo**: no real payments, accounts, orders or backend. Data stays in the visitor's browser.

**Success:** a desktop visitor enjoys the story and reaches the store; anyone can find an item, customise it, order it and see it in history after a reload.

## 2. Entry and welcome
| ID | Requirement |
|---|---|
| E1 | Phones opening `/` go straight to `/store`. They never see the welcome screen, ad or landing page. |
| E2 | Desktop visitors first see a welcome screen over the ad's first frame, with a frosted, paper-grain overlay. |
| E3 | It reads "Welcome to qurico" and "Little objects with secrets. Come find yours." |
| E4 | "Start the experience" plays the ad full screen with sound. It has a Skip button and cuts directly to landing frame 1. |
| E5 | "Skip to website" shows landing frame 1 at once. |
| E6 | The welcome screen does not repeat within the same browser tab session. |
| E7 | If the video fails to load or play, the visitor goes to the landing page. |

## 3. Landing page
| ID | Requirement |
|---|---|
| L1 | 242 frames scrub with scroll, forwards and backwards. |
| L2 | Six stable stops hold the picture while text animates in. Movement between stops is quick. |
| L3 | If scrolling stops mid-transition, the page glides to the nearest stop. |
| L4 | Text appears only on stops, never during transitions. |
| L5 | A small "Store" button is visible from stop 2 onward. |
| L6 | The page stays usable on slow connections. |
| L7 | Visitors who prefer reduced motion get crossfades between the six stills, with no snapping. |

### Stops and copy
| Stop | Picture | Text area | Headline | Supporting line | Button |
|---|---|---|---|---|---|
| 1 | Opening logo | none | none | none | none |
| 2 | Logo on matte | left and right quarters | Curious by nature. | Left: wordmark. Right: "Tactile trinkets, secret compartments, small wonders." | Visit the store |
| 3 | Bracelet, centre | lower area, rising in | Wear a secret. | A brass barrel, a rolled note, your words. | Engrave yours |
| 4 | Hexagon, right | left two thirds | A maze for restless fingers. | Tilt, listen for the click, find the hidden compartment. | Shop pocket ciphers |
| 5 | Puzzle box, left | right two thirds | Nine lives. One way in. | Walnut, brass and a wax-sealed drawer for your riddle. Plus two sample reviews. | Explore home relics |
| 6 | Trio finale | top third; footer strip at bottom | Stay curious. | Your next small obsession is waiting. | Enter the qurico store |

Button targets: stop 2 → `/store`; 3 → bracelet product page; 4 → Pocket Ciphers filter; 5 → Home Relics filter; 6 → `/store`.

Footer strip: Store, Wearable Curios, Pocket Ciphers, Home Relics, Custom Kits, My Orders, and "Demo site".

Reviews are visibly labelled **Sample review**.

## 4. Store
### Discover
| ID | Requirement |
|---|---|
| S1 | Catalog of 12 products with image, name, price, struck-through MRP and discount badge where relevant. |
| S2 | Live search by name, material or tag. |
| S3 | Filters: All, Wearable Curios, Pocket Ciphers, Home Relics, Custom Kits. |
| S4 | Sort: Featured, Price low to high, Biggest discount. |
| S5 | Promo banner showing `CURIOUS15`. |
| S6 | Clear empty state when nothing matches, with a reset button. |

### Product page and customiser
| ID | Requirement |
|---|---|
| P1 | Each product has its own page: images, description, materials, price, discount, delivery information, sample reviews. |
| P2 | Customiser in a drawer or modal, showing only the options that product supports: finish, engraving, hidden note. |
| P3 | Engraving has a live character count and preview. |
| P4 | The same product with different options is a separate cart line. |

### Cart, address, checkout
| ID | Requirement |
|---|---|
| C1 | Slide-over cart with quantity, remove, customisation summary and live total in ₹. |
| C2 | `CURIOUS15` takes 15% off the subtotal, on top of item discounts. Invalid codes show a message. |
| C3 | Delivery is free when the subtotal after discount is ₹999 or more, otherwise ₹79. |
| C4 | Add, edit, delete and select delivery addresses, with validation. |
| C5 | Estimated delivery date is shown from the PIN code (simulated). |
| C6 | UPI tab: scannable QR for the exact total using a dummy ID, plus "Simulate Payment Confirmed". |
| C7 | Card tab: accepts only the test card `4242 4242 4242 4242`. Card details are never saved. |
| C8 | Cash on delivery tab: confirm address and place order. |
| C9 | Checkout is clearly labelled as a demo. |
| C10 | Placing an order creates an ID like `QRC-8492`, empties the cart and shows a confirmation. |

### Account and history
| ID | Requirement |
|---|---|
| A1 | Mock sign-in: "Quick Demo Login" or name and email. |
| A2 | Order history lists past orders for that profile, with items, customisations, total and address. |
| A3 | Cart, addresses, orders, saved customisations and login survive a reload. |
| A4 | Browsing and cart work signed out. Checkout asks for sign-in. |

## 5. App and search
| ID | Requirement |
|---|---|
| W1 | The store is installable on phones and works as a normal website on laptops. |
| W2 | After a first visit, the store shell and catalog open offline. |
| W3 | Public store pages have titles, descriptions, a sitemap and share previews. |

## 6. Out of scope
Real payments, real authentication, database, inventory, admin panel, emails, shipping integration, real reviews.

## 7. Known limits
- Search appearance on Google is not guaranteed and can take days or weeks.
- Google mostly crawls as a phone, so it will mainly index `/store`, not the landing page.
- Vercel's free plan is for non-commercial use. Move to a paid plan before real selling.
