import type {
  Address,
  CartLine,
  Order,
  SavedDesign,
  UserProfile,
} from './types';

const KEYS = {
  auth: 'qurico:v1:auth',
  cart: 'qurico:v1:cart',
  coupon: 'qurico:v1:coupon',
  welcomeSeen: 'qurico:v1:welcome_seen',
  addresses: (userId: string) => `qurico:v1:${userId}:addresses`,
  orders: (userId: string) => `qurico:v1:${userId}:orders`,
  designs: (userId: string) => `qurico:v1:${userId}:designs`,
} as const;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage removal errors in restricted browsing modes.
    }
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or private-mode write errors.
  }
}

function removeKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors.
  }
}

export const storage = {
  getAuth(): UserProfile | null {
    const data = readJson<UserProfile | null>(KEYS.auth, null);
    if (data && typeof data.id === 'string' && typeof data.email === 'string') {
      return data;
    }
    return null;
  },
  setAuth(user: UserProfile | null): void {
    if (!user) {
      removeKey(KEYS.auth);
      return;
    }
    writeJson(KEYS.auth, user);
  },

  getCart(): CartLine[] {
    const data = readJson<CartLine[]>(KEYS.cart, []);
    return Array.isArray(data) ? data : [];
  },
  setCart(lines: CartLine[]): void {
    writeJson(KEYS.cart, lines);
  },

  getCoupon(): string {
    const data = readJson<string>(KEYS.coupon, '');
    return typeof data === 'string' ? data : '';
  },
  setCoupon(code: string): void {
    if (!code) {
      removeKey(KEYS.coupon);
      return;
    }
    writeJson(KEYS.coupon, code);
  },

  getAddresses(userId: string): Address[] {
    const data = readJson<Address[]>(KEYS.addresses(userId), []);
    return Array.isArray(data) ? data : [];
  },
  setAddresses(userId: string, addresses: Address[]): void {
    writeJson(KEYS.addresses(userId), addresses);
  },

  getOrders(userId: string): Order[] {
    const data = readJson<Order[]>(KEYS.orders(userId), []);
    return Array.isArray(data) ? data : [];
  },
  setOrders(userId: string, orders: Order[]): void {
    writeJson(KEYS.orders(userId), orders);
  },

  getDesigns(userId: string): SavedDesign[] {
    const data = readJson<SavedDesign[]>(KEYS.designs(userId), []);
    return Array.isArray(data) ? data : [];
  },
  setDesigns(userId: string, designs: SavedDesign[]): void {
    writeJson(KEYS.designs(userId), designs);
  },

  hasSeenWelcome(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(KEYS.welcomeSeen) === '1';
    } catch {
      return false;
    }
  },
  markWelcomeSeen(): void {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(KEYS.welcomeSeen, '1');
    } catch {
      // Ignore sessionStorage errors.
    }
  },
};
