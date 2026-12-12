'use client';

import { useState } from 'react';
import { Badge, Button, Tabs } from '@/components/ui';
import { PRODUCTS_BY_SLUG } from '@/data/products';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/cart/CartContext';
import { PromoInput } from '@/features/cart/PromoInput';
import { useOrders } from '@/features/orders/OrdersContext';
import { formatRupees } from '@/lib/format';
import type { Order, PaymentMethod } from '@/lib/types';
import { AddressList } from './AddressList';
import { CardTab } from './CardTab';
import { CodTab } from './CodTab';
import { UpiTab } from './UpiTab';

export function CheckoutClient() {
  const { isAuthenticated, openSignInModal, quickDemoLogin } = useAuth();
  const { lines, pricing, clearCart } = useCart();
  const { addresses, saveAddress, deleteAddress, placeOrder } = useOrders();

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [paymentTab, setPaymentTab] = useState<PaymentMethod>('upi');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0] ?? null;

  function handleConfirmOrder(method: PaymentMethod) {
    if (!activeAddress || lines.length === 0) return;
    const order = placeOrder({
      lines,
      pricing,
      address: activeAddress,
      method,
    });
    clearCart();
    setConfirmedOrder(order);
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 rounded-[12px] bg-surface p-8 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="brass">Demo order confirmed</Badge>
          <span className="font-mono text-sm font-bold text-iris">
            {confirmedOrder.id}
          </span>
        </div>

        <h1 className="text-[30px] font-semibold text-iris">
          Your curiosities are tucked away!
        </h1>
        <p className="text-base text-ink/80">
          Order <strong className="font-mono text-iris">{confirmedOrder.id}</strong>{' '}
          has been saved to your local demo history. No real charge was made.
        </p>

        <div className="rounded-[12px] bg-lavender p-4 text-sm space-y-2">
          <p className="font-semibold text-iris">
            Delivering to {confirmedOrder.address.name}
          </p>
          <p className="text-ink/80">
            {confirmedOrder.address.line1}
            {confirmedOrder.address.line2
              ? `, ${confirmedOrder.address.line2}`
              : ''}
            , {confirmedOrder.address.city}, {confirmedOrder.address.state} —{' '}
            <span className="font-mono">{confirmedOrder.address.pin}</span>
          </p>
          <p className="font-mono font-bold text-iris">
            Total paid ({confirmedOrder.method.toUpperCase()}):{' '}
            {formatRupees(confirmedOrder.total)}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="/store/orders" variant="primary">
            View order history
          </Button>
          <Button href="/store" variant="secondary">
            Back to store
          </Button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl space-y-6 rounded-[12px] bg-surface p-8 text-center shadow-card">
        <Badge variant="brass">Demo checkout</Badge>
        <h1 className="text-[30px] font-semibold text-iris">
          Sign in to complete your order
        </h1>
        <p className="text-base text-ink/80">
          Your cabinet items stay safe while you sign in. Your addresses and
          order history will be tied to your demo profile.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={quickDemoLogin}>
            Quick Demo Login
          </Button>
          <Button variant="secondary" onClick={openSignInModal}>
            Sign in with email
          </Button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl space-y-6 rounded-[12px] bg-surface p-8 text-center shadow-card">
        <h1 className="text-[30px] font-semibold text-iris">
          Your cabinet is empty
        </h1>
        <p className="text-base text-ink/80">
          Add a curiosity to your cabinet before checking out.
        </p>
        <Button href="/store" variant="primary">
          Explore curiosities
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-lavender px-6 py-4">
        <div>
          <h1 className="text-[28px] font-semibold text-iris md:text-[34px]">
            Checkout
          </h1>
          <p className="text-sm text-ink/75">
            Demo checkout — no real payment, card storage, or courier dispatch.
          </p>
        </div>
        <Badge variant="brass">Demo site</Badge>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <AddressList
            addresses={addresses}
            selectedId={activeAddress?.id ?? null}
            onSelect={setSelectedAddressId}
            onSave={saveAddress}
            onDelete={deleteAddress}
          />

          <section aria-label="Payment method" className="space-y-4">
            <h2 className="text-[22px] font-semibold text-iris">2. Payment</h2>
            <Tabs<PaymentMethod>
              value={paymentTab}
              onChange={setPaymentTab}
              ariaLabel="Payment methods"
              items={[
                {
                  id: 'upi',
                  label: 'UPI',
                  content: (
                    <UpiTab
                      total={pricing.total}
                      disabled={!activeAddress}
                      onConfirm={() => handleConfirmOrder('upi')}
                    />
                  ),
                },
                {
                  id: 'card',
                  label: 'Card',
                  content: (
                    <CardTab
                      total={pricing.total}
                      disabled={!activeAddress}
                      onConfirm={() => handleConfirmOrder('card')}
                    />
                  ),
                },
                {
                  id: 'cod',
                  label: 'Cash on delivery',
                  content: (
                    <CodTab
                      address={activeAddress}
                      total={pricing.total}
                      disabled={!activeAddress}
                      onConfirm={() => handleConfirmOrder('cod')}
                    />
                  ),
                },
              ]}
            />
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-4 rounded-[12px] bg-surface p-6 shadow-card">
            <h2 className="text-[20px] font-medium text-iris">Order summary</h2>

            <ul className="divide-y divide-iris/10">
              {lines.map((line) => {
                const product = PRODUCTS_BY_SLUG[line.slug];
                if (!product) return null;
                return (
                  <li key={line.id} className="flex justify-between gap-3 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium text-ink">
                        {product.name} × {line.qty}
                      </p>
                      {line.custom.finish ||
                      line.custom.engraving ||
                      line.custom.note ? (
                        <p className="mt-0.5 font-mono text-xs text-ink/65 truncate">
                          {[
                            line.custom.finish,
                            line.custom.engraving
                              ? `"${line.custom.engraving}"`
                              : null,
                            line.custom.note ? 'note included' : null,
                          ]
                            .filter(Boolean)
                            .join(' • ')}
                        </p>
                      ) : null}
                    </div>
                    <span className="shrink-0 font-mono font-medium text-iris">
                      {formatRupees(product.price * line.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <PromoInput />

            <dl className="space-y-2 border-t border-iris/15 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/75">Subtotal</dt>
                <dd className="font-mono text-ink">
                  {formatRupees(pricing.subtotal)}
                </dd>
              </div>
              {pricing.discount > 0 ? (
                <div className="flex justify-between text-iris">
                  <dt>Promo ({pricing.appliedOffer?.code})</dt>
                  <dd className="font-mono">−{formatRupees(pricing.discount)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-ink/75">Delivery</dt>
                <dd className="font-mono text-ink">
                  {pricing.delivery === 0
                    ? 'FREE'
                    : formatRupees(pricing.delivery)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-iris/15 pt-2 text-base font-semibold text-iris">
                <dt>Total</dt>
                <dd className="font-mono">{formatRupees(pricing.total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
