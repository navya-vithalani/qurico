'use client';

import { useState } from 'react';
import { Button, Drawer, Input } from '@/components/ui';
import { useCart } from '@/features/cart/CartContext';
import { useOrders } from '@/features/orders/OrdersContext';
import { formatRupees } from '@/lib/format';
import type { Customisation, Product } from '@/lib/types';
import { EngravingPreview } from './EngravingPreview';

export interface CustomiserProps {
  product: Product;
  open: boolean;
  onClose: () => void;
  initialCustom?: Customisation;
}

export function Customiser({
  product,
  open,
  onClose,
  initialCustom,
}: CustomiserProps) {
  const { addToCart } = useCart();
  const { saveDesign } = useOrders();

  const defaultFinish = product.options.finishes?.[0]?.id ?? '';
  const [finish, setFinish] = useState(initialCustom?.finish ?? defaultFinish);
  const [engraving, setEngraving] = useState(initialCustom?.engraving ?? '');
  const [note, setNote] = useState(initialCustom?.note ?? '');
  const [savedFeedback, setSavedFeedback] = useState(false);

  const selectedFinishObj =
    product.options.finishes?.find((f) => f.id === finish) ??
    product.options.finishes?.[0];

  function buildCustomisation(): Customisation {
    const custom: Customisation = {};
    if (product.options.finishes && finish) custom.finish = finish;
    if (product.options.engraving && engraving.trim()) {
      custom.engraving = engraving.trim();
    }
    if (product.options.note && note.trim()) {
      custom.note = note.trim();
    }
    return custom;
  }

  function handleSaveDesign() {
    saveDesign(product.slug, buildCustomisation());
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2200);
  }

  function handleAdd() {
    addToCart(product.slug, buildCustomisation(), 1);
    onClose();
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={`Customise ${product.name}`}
      subtitle={`${formatRupees(product.price)} • Personalise what this piece supports`}
      footer={
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="secondary"
            onClick={handleSaveDesign}
            className="sm:flex-1"
          >
            {savedFeedback ? 'Saved to designs ✓' : 'Save design'}
          </Button>
          <Button variant="primary" onClick={handleAdd} className="sm:flex-1">
            Add to cabinet
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {product.options.finishes ? (
          <div>
            <p className="text-sm font-medium text-ink">
              Finish:{' '}
              <span className="text-iris">
                {selectedFinishObj?.label ?? 'Standard'}
              </span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.options.finishes.map((item) => {
                const selected = item.id === finish;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFinish(item.id)}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'border-iris bg-iris text-parchment'
                        : 'border-iris/20 bg-lavender text-ink hover:border-amethyst'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border border-parchment/40"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {product.options.engraving ? (
          <div className="space-y-3">
            <Input
              label="Engraving"
              mono
              maxLength={product.options.engraving.maxLength}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="Initials, date, or secret word"
              hint={`Up to ${product.options.engraving.maxLength} characters.`}
            />
            <EngravingPreview
              text={engraving}
              maxLength={product.options.engraving.maxLength}
              finishHex={selectedFinishObj?.hex}
            />
          </div>
        ) : null}

        {product.options.note ? (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="hidden-note-input" className="text-sm font-medium text-ink">
                Hidden rolled note
              </label>
              <span className="font-mono text-xs text-ink/65">
                {note.length}/{product.options.note.maxLength}
              </span>
            </div>
            <textarea
              id="hidden-note-input"
              rows={3}
              maxLength={product.options.note.maxLength}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a secret riddle or keepsake message to tuck inside…"
              className="w-full rounded-[12px] border border-iris/20 bg-lavender p-3.5 text-base text-ink placeholder:text-ink/50 focus:border-amethyst"
            />
          </div>
        ) : null}
      </div>
    </Drawer>
  );
}
