'use client';

import { useState } from 'react';
import { Badge, Button } from '@/components/ui';
import { estimateDeliveryFromPin } from '@/lib/delivery';
import type { Address } from '@/lib/types';
import { AddressForm } from './AddressForm';

export interface AddressListProps {
  addresses: Address[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onSave: (address: Omit<Address, 'id'> & { id?: string }) => Address;
  onDelete: (id: string) => void;
}

export function AddressList({
  addresses,
  selectedId,
  onSelect,
  onSave,
  onDelete,
}: AddressListProps) {
  const [editing, setEditing] = useState<Address | null>(null);
  const [adding, setAdding] = useState(false);

  const showForm = adding || editing !== null || addresses.length === 0;
  const activeAddress =
    addresses.find((a) => a.id === selectedId) ?? addresses[0] ?? null;
  const estimate = activeAddress
    ? estimateDeliveryFromPin(activeAddress.pin)
    : null;

  function handleSave(input: Omit<Address, 'id'> & { id?: string }) {
    const saved = onSave(input);
    onSelect(saved.id);
    setAdding(false);
    setEditing(null);
  }

  return (
    <section aria-label="Delivery address" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[22px] font-semibold text-iris">
          1. Delivery address
        </h2>
        {!showForm ? (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setEditing(null);
              setAdding(true);
            }}
          >
            + Add address
          </Button>
        ) : null}
      </div>

      {showForm ? (
        <AddressForm
          key={editing?.id ?? 'new'}
          initial={editing ?? undefined}
          onSave={handleSave}
          onCancel={
            addresses.length > 0
              ? () => {
                  setAdding(false);
                  setEditing(null);
                }
              : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => {
            const selected = addr.id === activeAddress?.id;
            return (
              <div
                key={addr.id}
                className={`rounded-[12px] border p-4 transition-colors ${
                  selected
                    ? 'border-iris bg-surface shadow-card'
                    : 'border-iris/15 bg-lavender/60'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <label className="flex flex-1 cursor-pointer items-start gap-3">
                    <input
                      type="radio"
                      name="delivery-address"
                      checked={selected}
                      onChange={() => onSelect(addr.id)}
                      className="mt-1 h-4 w-4 accent-iris"
                    />
                    <div className="text-sm">
                      <p className="font-semibold text-iris">
                        {addr.name}{' '}
                        <span className="font-mono text-xs font-normal text-ink/70">
                          • {addr.phone}
                        </span>
                      </p>
                      <p className="mt-0.5 text-ink/85">
                        {addr.line1}
                        {addr.line2 ? `, ${addr.line2}` : ''}
                      </p>
                      <p className="text-ink/75">
                        {addr.city}, {addr.state} —{' '}
                        <span className="font-mono">{addr.pin}</span>
                      </p>
                    </div>
                  </label>

                  <div className="flex items-center gap-3 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        setAdding(false);
                        setEditing(addr);
                      }}
                      className="text-iris hover:text-amethyst cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(addr.id)}
                      className="text-error hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {estimate ? (
            <div className="flex flex-wrap items-center gap-2 rounded-[12px] bg-lavender px-4 py-3 text-sm text-iris">
              <Badge variant="brass">Estimated delivery</Badge>
              <span>
                Arrives{' '}
                <strong className="font-mono">{estimate.formattedRange}</strong>{' '}
                ({estimate.daysMin}–{estimate.daysMax} days, simulated from PIN{' '}
                {activeAddress?.pin})
              </span>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
