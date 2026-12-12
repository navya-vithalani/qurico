# qurico: Design System

**Mood:** a curiosity cabinet inside an indie maker's studio. Warm, tactile, playful, a little mysterious. Not sterile, not gothic.

## 1. Colour
| Token | Hex | Use |
|---|---|---|
| iris | #3B2654 | Primary buttons, headings, footer |
| amethyst | #6D4C8C | Hover, links, selected filters |
| brass | #C89D54 | Thin rules, icons, badges, accents on dark |
| parchment | #F7F3EC | Page background |
| lavender | #ECE5F0 | Cards, panels, inputs |
| ink | #1C1426 | Body text |
| surface | #FFFDF9 | Drawers and modals |
| error | #9B2C3A | Form errors |

- Never put brass text on a light background; it is hard to read. Brass badges use ink text.
- Roughly 70% parchment, 20% lavender and ink, 10% iris and brass.
- The store has a light theme only.

## 2. Type
- **Outfit** for headings and text. **Space Mono** for SKUs, codes, prices in order summaries and engraving previews.
- Load both with `next/font`. Check that ₹ renders cleanly.

| Style | Desktop / phone | Weight |
|---|---|---|
| Display (landing) | 64 / 40 px | 600 |
| H1 | 40 / 30 px | 600 |
| H2 | 28 / 22 px | 600 |
| H3 | 20 / 18 px | 500 |
| Body | 16 px, line height 1.6 | 400 |
| Small | 14 px | 400 |
| Label (mono) | 12 px, letter spacing 0.06em | 400 |

The wordmark is always lowercase `qurico`.

## 3. Space and shape
- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 64, 96 px.
- Content width up to 1200 px; side padding 16 px phone, 32 px desktop.
- Radius: 12 px for cards, inputs and drawers. Buttons and filter chips are pills. Nothing else.
- One soft shadow: `0 8px 24px rgb(28 20 38 / 0.08)`.
- Grid: 2 columns phone, 3 tablet, 4 desktop.

## 4. Components
- **Primary button:** iris fill, parchment text, 48 px tall. On dark frames, brass fill with ink text.
- **Secondary button:** transparent with a 1.5 px iris border.
- **Product card:** square image, name, price, MRP struck through, discount badge. Lifts 4 px on hover.
- **Chip:** lavender; iris fill when selected.
- **Input:** 48 px, label above, error below.
- **Drawer:** from the right on desktop, from the bottom on phones.
- **Sample review:** quote card with a visible "Sample review" tag.

## 5. Landing
- Text sits in the free area of each stop (see PRD), never over the object.
- At most one headline, one or two supporting lines and one button per stop.
- Each stop sets light or dark text to suit its frame. Add a soft gradient behind text if needed.
- **Welcome overlay:** frosted glass (blur 18 px, parchment at 55%) with a faint paper grain. Centred content.
- **Footer strip:** iris at 75% with blur, one slim row, no more than 15% of screen height.

## 6. Motion
- Landing text: rises 24 px and fades in over 600 ms, 80 ms stagger. Fades out quickly on leaving.
- Store: 150–250 ms ease-out. Small press effect on buttons, cart badge bump on add.
- With reduced motion, use fades only.

## 7. Voice
Short, curious, warm. "Your cabinet is empty" for an empty cart. "Nothing hiding here. Try another word." for no results. Errors stay plain and say how to fix the problem.
