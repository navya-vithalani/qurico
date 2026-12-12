'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { findOffer } from '@/data/offers';
import { PRODUCTS_BY_SLUG } from '@/data/products';
import {
  buildCartLineId,
  calculatePricing,
  type PricingBreakdown,
} from '@/lib/pricing';
import { storage } from '@/lib/storage';
import type { CartLine, Customisation } from '@/lib/types';

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  couponCode: string;
  pricing: PricingBreakdown;
  drawerOpen: boolean;
  bumpKey: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (slug: string, custom: Customisation, qty?: number) => void;
  updateQty: (lineId: string, qty: number) => void;
  removeLine: (lineId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  clearCoupon: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const emptySubscribe = () => () => {};

function normaliseCustom(custom: Customisation): Customisation {
  const result: Customisation = {};
  if (custom.finish?.trim()) result.finish = custom.finish.trim();
  if (custom.engraving?.trim()) result.engraving = custom.engraving.trim();
  if (custom.note?.trim()) result.note = custom.note.trim();
  return result;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [linesOverride, setLinesOverride] = useState<CartLine[] | undefined>(undefined);
  const [couponOverride, setCouponOverride] = useState<string | undefined>(undefined);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);

  const lines = useMemo(
    () =>
      !hydrated
        ? []
        : linesOverride !== undefined
          ? linesOverride
          : storage.getCart(),
    [hydrated, linesOverride],
  );

  const couponCode = !hydrated
    ? ''
    : couponOverride !== undefined
      ? couponOverride
      : storage.getCoupon();

  const commitLines = useCallback((next: CartLine[]) => {
    storage.setCart(next);
    setLinesOverride(next);
  }, []);

  const addToCart = useCallback(
    (slug: string, custom: Customisation, qty = 1) => {
      if (!PRODUCTS_BY_SLUG[slug] || qty <= 0) return;
      const cleanCustom = normaliseCustom(custom);
      const lineId = buildCartLineId(slug, cleanCustom);
      const current = storage.getCart();
      const existingIndex = current.findIndex((item) => item.id === lineId);

      const next = [...current];
      if (existingIndex >= 0) {
        next[existingIndex] = {
          ...next[existingIndex],
          qty: next[existingIndex].qty + qty,
        };
      } else {
        next.push({ id: lineId, slug, qty, custom: cleanCustom });
      }

      commitLines(next);
      setBumpKey((k) => k + 1);
      setDrawerOpen(true);
    },
    [commitLines],
  );

  const updateQty = useCallback(
    (lineId: string, qty: number) => {
      const current = storage.getCart();
      if (qty <= 0) {
        commitLines(current.filter((item) => item.id !== lineId));
        return;
      }
      commitLines(
        current.map((item) => (item.id === lineId ? { ...item, qty } : item)),
      );
    },
    [commitLines],
  );

  const removeLine = useCallback(
    (lineId: string) => {
      const current = storage.getCart();
      commitLines(current.filter((item) => item.id !== lineId));
    },
    [commitLines],
  );

  const applyCoupon = useCallback((code: string) => {
    const trimmed = code.trim();
    if (!trimmed) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const offer = findOffer(trimmed);
    if (!offer) {
      return {
        ok: false,
        message: 'That code does not match any active offer. Try CURIOUS15.',
      };
    }
    storage.setCoupon(offer.code);
    setCouponOverride(offer.code);
    return { ok: true, message: `${offer.code} applied — ${offer.label}.` };
  }, []);

  const clearCoupon = useCallback(() => {
    storage.setCoupon('');
    setCouponOverride('');
  }, []);

  const clearCart = useCallback(() => {
    commitLines([]);
    storage.setCoupon('');
    setCouponOverride('');
  }, [commitLines]);

  const appliedOffer = useMemo(
    () => (couponCode ? findOffer(couponCode) : null),
    [couponCode],
  );

  const pricing = useMemo(
    () => calculatePricing(lines, PRODUCTS_BY_SLUG, appliedOffer),
    [lines, appliedOffer],
  );

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty, 0),
    [lines],
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount,
      couponCode,
      pricing,
      drawerOpen,
      bumpKey,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQty,
      removeLine,
      applyCoupon,
      clearCoupon,
      clearCart,
    }),
    [
      lines,
      itemCount,
      couponCode,
      pricing,
      drawerOpen,
      bumpKey,
      openDrawer,
      closeDrawer,
      addToCart,
      updateQty,
      removeLine,
      applyCoupon,
      clearCoupon,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
