'use client';

import { useRouter } from 'next/navigation';
import { Button, Drawer } from '@/components/ui';
import { formatRupees } from '@/lib/format';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/pricing';
import { useCart } from './CartContext';
import { CartLine } from './CartLine';
import { PromoInput } from './PromoInput';

export function CartDrawer() {
  const router = useRouter();
  const {
    lines,
    itemCount,
    pricing,
    drawerOpen,
    closeDrawer,
    updateQty,
    removeLine,
  } = useCart();

  function handleCheckout() {
    closeDrawer();
    router.push('/store/checkout');
  }

  return (
    <Drawer
      open={drawerOpen}
      onClose={closeDrawer}
      title="Your cabinet"
      subtitle={
        itemCount > 0
          ? `${itemCount} ${itemCount === 1 ? 'curio' : 'curios'} tucked inside`
          : undefined
      }
      footer={
        lines.length > 0 ? (
          <div className="space-y-4">
            <PromoInput />

            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/75">Subtotal</dt>
                <dd className="font-mono font-medium text-ink">
                  {formatRupees(pricing.subtotal)}
                </dd>
              </div>
              {pricing.discount > 0 ? (
                <div className="flex justify-between text-iris">
                  <dt>Discount ({pricing.appliedOffer?.code})</dt>
                  <dd className="font-mono font-medium">
                    −{formatRupees(pricing.discount)}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-ink/75">Delivery</dt>
                <dd className="font-mono font-medium text-ink">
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

            <Button
              variant="primary"
              className="w-full"
              onClick={handleCheckout}
            >
              Proceed to checkout
            </Button>
          </div>
        ) : undefined
      }
    >
      {lines.length === 0 ? (
        /* DESIGN.md voice: "Your cabinet is empty" */
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <p className="text-[20px] font-medium text-iris">
            Your cabinet is empty
          </p>
          <p className="mt-2 max-w-xs text-sm text-ink/70">
            Find a pocket cipher, secret locket, or puzzle box to start your
            collection.
          </p>
          <Button
            variant="primary"
            className="mt-6"
            onClick={() => {
              closeDrawer();
              router.push('/store');
            }}
          >
            Explore curiosities
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-[12px] bg-lavender px-3.5 py-2.5 text-xs text-iris">
            {pricing.amountToFreeDelivery === 0 ? (
              <span>You unlocked free delivery (₹{FREE_DELIVERY_THRESHOLD}+).</span>
            ) : (
              <span>
                Add{' '}
                <strong className="font-mono">
                  {formatRupees(pricing.amountToFreeDelivery)}
                </strong>{' '}
                more for free delivery.
              </span>
            )}
          </div>

          <ul className="space-y-3">
            {lines.map((line) => (
              <CartLine
                key={line.id}
                line={line}
                onUpdateQty={updateQty}
                onRemove={removeLine}
                onNavigate={closeDrawer}
              />
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
