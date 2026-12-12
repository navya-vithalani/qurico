'use client';

import type { ReactNode } from 'react';
import { AuthProvider } from '@/features/auth/AuthContext';
import { SignInModal } from '@/features/auth/SignInModal';
import { CartProvider } from '@/features/cart/CartContext';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { OrdersProvider } from '@/features/orders/OrdersContext';
import { StoreHeader } from './StoreHeader';

export function StoreProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <OrdersProvider>
          <StoreHeader />
          <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 md:px-8">
            {children}
          </main>
          <CartDrawer />
          <SignInModal />
        </OrdersProvider>
      </CartProvider>
    </AuthProvider>
  );
}
