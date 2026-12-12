'use client';

import { useState } from 'react';
import { Badge, Button, Input } from '@/components/ui';
import { useCart } from '@/features/cart/CartContext';
import { useOrders } from '@/features/orders/OrdersContext';
import { estimateDeliveryFromPin, isValidPin } from '@/lib/delivery';
import type { Customisation, Product } from '@/lib/types';
import { Customiser } from './Customiser';

export interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const { savedDesigns, deleteDesign } = useOrders();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSeed, setDrawerSeed] = useState<Customisation | undefined>(undefined);
  const [drawerKey, setDrawerKey] = useState(0);

  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [checkedPin, setCheckedPin] = useState('');

  const productDesigns = savedDesigns.filter((d) => d.slug === product.slug);
  const hasCustomOptions = Boolean(
    product.options.finishes || product.options.engraving || product.options.note,
  );

  function openWithCustom(custom?: Customisation) {
    setDrawerSeed(custom);
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  }

  function handleQuickAdd() {
    const defaultFinish = product.options.finishes?.[0]?.id;
    addToCart(product.slug, defaultFinish ? { finish: defaultFinish } : {}, 1);
  }

  function handleCheckPin() {
    if (!isValidPin(pin)) {
      setPinError('Enter a valid 6-digit Indian PIN code (e.g. 560001).');
      setCheckedPin('');
      return;
    }
    setPinError('');
    setCheckedPin(pin.trim());
  }

  const estimate = checkedPin ? estimateDeliveryFromPin(checkedPin) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {hasCustomOptions ? (
          <Button variant="primary" onClick={() => openWithCustom(undefined)}>
            Customise &amp; add
          </Button>
        ) : null}
        <Button
          variant={hasCustomOptions ? 'secondary' : 'primary'}
          onClick={handleQuickAdd}
        >
          Add to cabinet
        </Button>
      </div>

      {/* Saved designs for this product */}
      {productDesigns.length > 0 ? (
        <div className="rounded-[12px] border border-iris/15 bg-surface p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.06em] text-amethyst">
              Your saved designs
            </h2>
            <Badge variant="lavender">{productDesigns.length}</Badge>
          </div>
          <ul className="space-y-2">
            {productDesigns.map((design) => (
              <li
                key={design.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-lavender px-3.5 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-iris truncate">{design.label}</p>
                  <p className="font-mono text-xs text-ink/70 truncate">
                    {[
                      design.custom.finish,
                      design.custom.engraving ? `"${design.custom.engraving}"` : null,
                      design.custom.note ? 'with note' : null,
                    ]
                      .filter(Boolean)
                      .join(' • ') || 'Standard'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openWithCustom(design.custom)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => addToCart(product.slug, design.custom, 1)}
                  >
                    Add
                  </Button>
                  <button
                    type="button"
                    onClick={() => deleteDesign(design.id)}
                    aria-label={`Delete saved design ${design.label}`}
                    className="px-2 py-1 text-xs text-error hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Simulated delivery check (PRD P1, C5) */}
      <div className="rounded-[12px] border border-iris/15 bg-surface p-4 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-amethyst">
          Delivery estimate (demo)
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div className="flex-1">
            <Input
              label="PIN code"
              mono
              maxLength={6}
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="560001"
              error={pinError || undefined}
            />
          </div>
          <Button
            variant="secondary"
            onClick={handleCheckPin}
            className="sm:mt-7"
          >
            Check PIN
          </Button>
        </div>
        {estimate ? (
          <p className="text-sm text-iris font-medium">
            Estimated arrival: <span className="font-mono">{estimate.formattedRange}</span> ({estimate.daysMin}–{estimate.daysMax} days). Free over ₹999.
          </p>
        ) : (
          <p className="text-xs text-ink/70">
            Free delivery on orders ₹999+ after discounts, otherwise ₹79.
          </p>
        )}
      </div>

      <Customiser
        key={drawerKey}
        product={product}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialCustom={drawerSeed}
      />
    </div>
  );
}
