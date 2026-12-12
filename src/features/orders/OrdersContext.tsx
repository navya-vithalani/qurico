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
import { PRODUCTS_BY_SLUG } from '@/data/products';
import { useAuth } from '@/features/auth/AuthContext';
import { storage } from '@/lib/storage';
import type {
  Address,
  CartLine,
  Customisation,
  Order,
  OrderLine,
  PaymentMethod,
} from '@/lib/types';
import type { PricingBreakdown } from '@/lib/pricing';

interface OrdersContextValue {
  orders: Order[];
  addresses: Address[];
  savedDesigns: ReturnType<typeof storage.getDesigns>;
  saveAddress: (address: Omit<Address, 'id'> & { id?: string }) => Address;
  deleteAddress: (id: string) => void;
  placeOrder: (params: {
    lines: CartLine[];
    pricing: PricingBreakdown;
    address: Address;
    method: PaymentMethod;
  }) => Order;
  saveDesign: (slug: string, custom: Customisation, label?: string) => void;
  deleteDesign: (id: string) => void;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);
const emptySubscribe = () => () => {};

function generateUniqueOrderId(existing: Order[]): string {
  const used = new Set(existing.map((o) => o.id));
  for (let i = 0; i < 40; i++) {
    const digits = Math.floor(1000 + Math.random() * 9000);
    const candidate = `QRC-${digits}`;
    if (!used.has(candidate)) return candidate;
  }
  return `QRC-${String(Date.now()).slice(-4)}`;
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const { user, hydrated: authHydrated } = useAuth();
  const hydrated =
    useSyncExternalStore(
      emptySubscribe,
      () => true,
      () => false,
    ) && authHydrated;

  const userKey = user?.id ?? 'guest';

  const [ordersMap, setOrdersMap] = useState<Record<string, Order[]>>({});
  const [addressesMap, setAddressesMap] = useState<Record<string, Address[]>>({});
  const [designsMap, setDesignsMap] = useState<
    Record<string, ReturnType<typeof storage.getDesigns>>
  >({});

  const orders = useMemo(
    () =>
      !hydrated
        ? []
        : ordersMap[userKey] ?? (user ? storage.getOrders(user.id) : []),
    [hydrated, ordersMap, user, userKey],
  );

  const addresses = useMemo(
    () =>
      !hydrated
        ? []
        : addressesMap[userKey] ?? (user ? storage.getAddresses(user.id) : []),
    [addressesMap, hydrated, user, userKey],
  );

  const savedDesigns = useMemo(
    () =>
      !hydrated
        ? []
        : designsMap[userKey] ?? storage.getDesigns(userKey),
    [designsMap, hydrated, userKey],
  );

  const saveAddress = useCallback(
    (input: Omit<Address, 'id'> & { id?: string }): Address => {
      const targetUser = user?.id ?? 'guest';
      const current = storage.getAddresses(targetUser);
      const id =
        input.id ??
        `addr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const nextItem: Address = { ...input, id };
      const exists = current.some((a) => a.id === id);
      const next = exists
        ? current.map((a) => (a.id === id ? nextItem : a))
        : [nextItem, ...current];

      storage.setAddresses(targetUser, next);
      setAddressesMap((prev) => ({ ...prev, [targetUser]: next }));
      return nextItem;
    },
    [user],
  );

  const deleteAddress = useCallback(
    (id: string) => {
      const targetUser = user?.id ?? 'guest';
      const current = storage.getAddresses(targetUser);
      const next = current.filter((a) => a.id !== id);
      storage.setAddresses(targetUser, next);
      setAddressesMap((prev) => ({ ...prev, [targetUser]: next }));
    },
    [user],
  );

  // MOCK: Orders are saved locally in browser storage with generated QRC-XXXX IDs.
  const placeOrder = useCallback(
    ({
      lines,
      pricing,
      address,
      method,
    }: {
      lines: CartLine[];
      pricing: PricingBreakdown;
      address: Address;
      method: PaymentMethod;
    }): Order => {
      const targetUser = user?.id ?? 'guest';
      const current = storage.getOrders(targetUser);

      const orderLines: OrderLine[] = lines
        .map((line) => {
          const product = PRODUCTS_BY_SLUG[line.slug];
          if (!product) return null;
          return {
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            image: product.images[0],
            unitPrice: product.price,
            qty: line.qty,
            custom: line.custom,
          } satisfies OrderLine;
        })
        .filter((item): item is OrderLine => item !== null);

      const newOrder: Order = {
        id: generateUniqueOrderId(current),
        createdAt: new Date().toISOString(),
        lines: orderLines,
        subtotal: pricing.subtotal,
        discount: pricing.discount,
        delivery: pricing.delivery,
        total: pricing.total,
        couponCode: pricing.appliedOffer?.code,
        address,
        method,
      };

      const next = [newOrder, ...current];
      storage.setOrders(targetUser, next);
      setOrdersMap((prev) => ({ ...prev, [targetUser]: next }));
      return newOrder;
    },
    [user],
  );

  const saveDesign = useCallback(
    (slug: string, custom: Customisation, label?: string) => {
      const targetUser = user?.id ?? 'guest';
      const current = storage.getDesigns(targetUser);
      const product = PRODUCTS_BY_SLUG[slug];
      const entry = {
        id: `dsn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        slug,
        label:
          label?.trim() ||
          custom.engraving?.trim() ||
          `${product?.name ?? 'Curio'} custom`,
        custom,
        savedAt: new Date().toISOString(),
      };
      const next = [entry, ...current];
      storage.setDesigns(targetUser, next);
      setDesignsMap((prev) => ({ ...prev, [targetUser]: next }));
    },
    [user],
  );

  const deleteDesign = useCallback(
    (id: string) => {
      const targetUser = user?.id ?? 'guest';
      const current = storage.getDesigns(targetUser);
      const next = current.filter((d) => d.id !== id);
      storage.setDesigns(targetUser, next);
      setDesignsMap((prev) => ({ ...prev, [targetUser]: next }));
    },
    [user],
  );

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders,
      addresses,
      savedDesigns,
      saveAddress,
      deleteAddress,
      placeOrder,
      saveDesign,
      deleteDesign,
    }),
    [
      orders,
      addresses,
      savedDesigns,
      saveAddress,
      deleteAddress,
      placeOrder,
      saveDesign,
      deleteDesign,
    ],
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider');
  return ctx;
}
