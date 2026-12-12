'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { AuthProvider } from '@/features/auth/AuthContext';
import { SignInModal } from '@/features/auth/SignInModal';
import { CartProvider } from '@/features/cart/CartContext';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { OrdersProvider } from '@/features/orders/OrdersContext';
import { PromoVideoModal } from './PromoVideoModal';
import { ServiceWorkerRegister } from './ServiceWorkerRegister';
import { StoreFooter } from './StoreFooter';
import { StoreHeader } from './StoreHeader';

interface StoreFilmContextValue {
  openPromoFilm: () => void;
}

const StoreFilmContext = createContext<StoreFilmContextValue | null>(null);

export function useStoreFilm(): StoreFilmContextValue {
  const ctx = useContext(StoreFilmContext);
  if (!ctx) throw new Error('useStoreFilm must be used inside StoreProviders');
  return ctx;
}

export function StoreProviders({ children }: { children: ReactNode }) {
  const [filmOpen, setFilmOpen] = useState(false);

  const openPromoFilm = useCallback(() => setFilmOpen(true), []);
  const closePromoFilm = useCallback(() => setFilmOpen(false), []);

  return (
    <AuthProvider>
      <CartProvider>
        <OrdersProvider>
          <StoreFilmContext.Provider value={{ openPromoFilm }}>
            <ServiceWorkerRegister />
            <StoreHeader />
            <main className="mx-auto w-full max-w-[1200px] flex-1 overflow-x-clip px-4 py-8 md:px-8">
              {children}
            </main>
            <StoreFooter />
            <CartDrawer />
            <SignInModal />
            <PromoVideoModal open={filmOpen} onClose={closePromoFilm} />
          </StoreFilmContext.Provider>
        </OrdersProvider>
      </CartProvider>
    </AuthProvider>
  );
}
