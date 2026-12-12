import type { Category, Product, ProductFinish } from '@/lib/types';

export const CATEGORY_LABELS: Record<Category | 'all', string> = {
  all: 'All',
  wearable: 'Wearable Curios',
  cipher: 'Pocket Ciphers',
  relic: 'Home Relics',
  kit: 'Custom Kits',
};

export const FINISHES = {
  antiqueBrass: { id: 'antique-brass', label: 'Antique Brass', hex: '#C89D54' },
  burnishedBronze: { id: 'burnished-bronze', label: 'Burnished Bronze', hex: '#8C6239' },
  irisEnamel: { id: 'iris-enamel', label: 'Iris & Brass', hex: '#3B2654' },
  silverPewter: { id: 'silver-pewter', label: 'Brushed Pewter', hex: '#9A97A1' },
  walnutBrass: { id: 'walnut-brass', label: 'Smoked Walnut', hex: '#5C3A28' },
  plumWax: { id: 'plum-wax', label: 'Plum & Brass', hex: '#6D4C8C' },
} satisfies Record<string, ProductFinish>;

export const PRODUCTS: Product[] = [
  {
    slug: 'keyhole-locket-bracelet',
    sku: 'QRC-WR-001',
    name: 'Keyhole Locket Bracelet',
    category: 'wearable',
    price: 1499,
    mrp: 1899,
    description:
      'A hinged brass barrel suspended on hand-braided iris and gold cord. Unlatch the cat-charm clasp to reveal an engraved brass scroll plate and a hollow chamber for a rolled paper secret.',
    materials: ['Solid Aged Brass', 'Braided Waxed Cotton', 'Cotton Rag Scroll'],
    tags: ['bracelet', 'locket', 'secret', 'engraving', 'note', 'cat'],
    images: [
      {
        src: '/frames/frame_0097.webp',
        alt: 'Keyhole Locket Bracelet with open brass barrel and engraved scroll plate on woven purple linen',
        position: '50% 56%',
        scale: 1.35,
      },
    ],
    featured: 1,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.irisEnamel, FINISHES.burnishedBronze],
      engraving: { maxLength: 24 },
      note: { maxLength: 140 },
    },
  },
  {
    slug: 'cheshire-labyrinth-keychain',
    sku: 'QRC-CP-002',
    name: 'Cheshire Labyrinth Keychain',
    category: 'cipher',
    price: 1299,
    mrp: 1599,
    description:
      'A pocket-sized hexagonal brass maze with a floating steel bearing. Tilt and listen for the subtle click that releases the side slider and opens the tucked-away compartment.',
    materials: ['CNC Milled Brass', 'Steel Bearing', 'Amethyst Acrylic Inlay'],
    tags: ['maze', 'keychain', 'puzzle', 'fidget', 'compartment', 'note'],
    images: [
      {
        src: '/frames/frame_0145.webp',
        alt: 'Cheshire Labyrinth Keychain hexagon brass maze with steel ball bearing and cat-ear keyring',
        position: '70% 48%',
        scale: 1.45,
      },
    ],
    featured: 2,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.irisEnamel, FINISHES.silverPewter],
      note: { maxLength: 90 },
    },
  },
  {
    slug: 'nine-lives-puzzle-box',
    sku: 'QRC-RL-003',
    name: 'Nine Lives Puzzle Box',
    category: 'relic',
    price: 3499,
    mrp: 4299,
    description:
      'Hand-joined walnut and brass keepsake box guarded by interlocking gears and twin sliders. Solve the sequence to spring open the velvet-lined secret drawer with a wax-sealed riddle.',
    materials: ['Seasoned Walnut', 'Machined Brass Gears', 'Iris Velvet Lining'],
    tags: ['puzzle box', 'walnut', 'drawer', 'riddle', 'heirloom', 'cat'],
    images: [
      {
        src: '/frames/frame_0194.webp',
        alt: 'Nine Lives Puzzle Box in walnut and brass with exposed gears and open drawer holding a wax-sealed scroll',
        position: '30% 50%',
        scale: 1.45,
      },
    ],
    featured: 3,
    options: {
      finishes: [FINISHES.walnutBrass, FINISHES.antiqueBrass],
      engraving: { maxLength: 32 },
      note: { maxLength: 180 },
    },
  },
  {
    slug: 'cipher-ring',
    sku: 'QRC-WR-004',
    name: 'Dual-Band Cipher Ring',
    category: 'wearable',
    price: 899,
    mrp: 1099,
    description:
      'Two precision-turned concentric bands that rotate smoothly against each other. Align the etched notches to read a hidden phrase along the inner sleeve.',
    materials: ['Brushed Brass', 'Stainless Inner Core'],
    tags: ['ring', 'cipher', 'spinner', 'wearable', 'engraving'],
    images: [
      {
        src: '/placeholders/cipher-ring.svg',
        alt: 'Dual-Band Cipher Ring illustration in warm brass and iris',
      },
    ],
    featured: 4,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.silverPewter, FINISHES.burnishedBronze],
      engraving: { maxLength: 18 },
    },
  },
  {
    slug: 'constellation-pendant',
    sku: 'QRC-WR-005',
    name: 'Constellation Secret Pendant',
    category: 'wearable',
    price: 1199,
    description:
      'A star-pierced brass medallion that slides open on a hidden pivot pin. Tuck a tiny folded slip or keepsake lock inside the velvet-backed locket.',
    materials: ['Pierced Brass', 'Enamel Starfield', '60 cm Cable Chain'],
    tags: ['pendant', 'necklace', 'locket', 'stars', 'note', 'engraving'],
    images: [
      {
        src: '/placeholders/constellation-pendant.svg',
        alt: 'Constellation Secret Pendant illustration with brass disc and star map',
      },
    ],
    featured: 5,
    options: {
      finishes: [FINISHES.irisEnamel, FINISHES.antiqueBrass],
      engraving: { maxLength: 20 },
      note: { maxLength: 100 },
    },
  },
  {
    slug: 'morse-code-bracelet',
    sku: 'QRC-WR-006',
    name: 'Morse Code Bead Bracelet',
    category: 'wearable',
    price: 699,
    description:
      'Tiny brass dots and dashes strung along hand-knotted amethyst cord, spelling a private word only you and the wearer can decode at a glance.',
    materials: ['Faceted Brass Beads', 'Waxed Linen Cord'],
    tags: ['bracelet', 'morse', 'code', 'minimal', 'engraving'],
    images: [
      {
        src: '/placeholders/morse-code-bracelet.svg',
        alt: 'Morse Code Bead Bracelet illustration on lavender cord',
      },
    ],
    featured: 6,
    options: {
      finishes: [FINISHES.irisEnamel, FINISHES.antiqueBrass, FINISHES.plumWax],
      engraving: { maxLength: 16 },
    },
  },
  {
    slug: 'wax-seal-kit',
    sku: 'QRC-KT-007',
    name: 'Curio Wax Seal Kit',
    category: 'kit',
    price: 999,
    mrp: 1299,
    description:
      'Turned rosewood handle with a swappable brass die, two plum sealing-wax sticks, and a miniature melting spoon—made for sealing secret notes and keepsake jars.',
    materials: ['Rosewood Handle', 'Engraved Brass Die', 'Plum Sealing Wax'],
    tags: ['wax', 'seal', 'stamp', 'kit', 'stationery', 'gift'],
    images: [
      {
        src: '/placeholders/wax-seal-kit.svg',
        alt: 'Curio Wax Seal Kit illustration with brass stamp and plum wax stick',
      },
    ],
    featured: 7,
    options: {
      finishes: [FINISHES.plumWax, FINISHES.antiqueBrass],
      engraving: { maxLength: 12 },
    },
  },
  {
    slug: 'decoder-coin',
    sku: 'QRC-CP-008',
    name: 'Pocket Decoder Coin',
    category: 'cipher',
    price: 499,
    description:
      'A weighty 38 mm worry coin with twin rotating cipher dials. Shift the alphabet ring by any key number to scramble or solve messages on paper.',
    materials: ['Die-Struck Brass', 'Blackened Etch'],
    tags: ['coin', 'cipher', 'fidget', 'pocket', 'engraving'],
    images: [
      {
        src: '/placeholders/decoder-coin.svg',
        alt: 'Pocket Decoder Coin illustration with concentric cipher rings',
      },
    ],
    featured: 8,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.silverPewter],
      engraving: { maxLength: 14 },
    },
  },
  {
    slug: 'whisker-compass-tray',
    sku: 'QRC-RL-009',
    name: 'Whisker Compass Desk Tray',
    category: 'relic',
    price: 1099,
    description:
      'A heavy brass catch-all valet tray featuring a spinning cat-tail pointer at its centre and a recessed base plate ready for custom initials.',
    materials: ['Spun Brass', 'Cork Footing'],
    tags: ['tray', 'desk', 'cat', 'valet', 'relic', 'engraving'],
    images: [
      {
        src: '/placeholders/whisker-compass-tray.svg',
        alt: 'Whisker Compass Desk Tray illustration in brass with cat pointer',
      },
    ],
    featured: 9,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.burnishedBronze],
      engraving: { maxLength: 24 },
    },
  },
  {
    slug: 'secret-letter-kit',
    sku: 'QRC-KT-010',
    name: 'Invisible Ink & Cipher Letter Kit',
    category: 'kit',
    price: 799,
    description:
      'Twelve deckle-edge cotton sheets, matching iris envelopes, an invisible UV ink quill pen with mini reveal torch, and a folded cipher wheel.',
    materials: ['Cotton Rag Paper', 'UV Ink Pen', 'Brass Nib'],
    tags: ['letter', 'invisible ink', 'kit', 'stationery', 'note'],
    images: [
      {
        src: '/placeholders/secret-letter-kit.svg',
        alt: 'Invisible Ink and Cipher Letter Kit illustration with parchment and quill',
      },
    ],
    featured: 10,
    options: {
      finishes: [FINISHES.irisEnamel, FINISHES.plumWax],
      note: { maxLength: 160 },
    },
  },
  {
    slug: 'trinity-knot-puzzle',
    sku: 'QRC-CP-011',
    name: 'Trinity Knot Cast Puzzle',
    category: 'cipher',
    price: 649,
    mrp: 799,
    description:
      'Three interlocking brass loops cast with subtle geometric tolerances. Smooth in the palm, maddeningly clever to separate—and just as satisfying to re-lock.',
    materials: ['Sand-Cast Brass', 'Satin Wax Polish'],
    tags: ['puzzle', 'metal', 'knot', 'brainteaser', 'pocket'],
    images: [
      {
        src: '/placeholders/trinity-knot-puzzle.svg',
        alt: 'Trinity Knot Cast Puzzle illustration with three interlocking brass rings',
      },
    ],
    featured: 11,
    options: {
      finishes: [FINISHES.antiqueBrass, FINISHES.silverPewter, FINISHES.burnishedBronze],
    },
  },
  {
    slug: 'brass-page-finder-bookmark',
    sku: 'QRC-RL-012',
    name: 'Brass Page-Finder Bookmark',
    category: 'relic',
    price: 399,
    description:
      'Wafer-thin etched brass bookmark topped with the qurico cat silhouette and a sliding brass pointer that marks the exact line where you paused.',
    materials: ['Photo-Etched Brass', 'Silk Tassel'],
    tags: ['bookmark', 'reading', 'cat', 'brass', 'engraving'],
    images: [
      {
        src: '/placeholders/brass-page-finder-bookmark.svg',
        alt: 'Brass Page-Finder Bookmark illustration with cat finial',
      },
    ],
    featured: 12,
    options: {
      engraving: { maxLength: 18 },
    },
  },
];

export const PRODUCTS_BY_SLUG: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.slug, product]),
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS_BY_SLUG[slug];
}
