'use client';

import { Badge, Button } from '@/components/ui';
import { formatRupees } from '@/lib/format';
import type { Address } from '@/lib/types';

export interface CodTabProps {
  address: Address | null;
  total: number;
  disabled: boolean;
  onConfirm: () => void;
}

export function CodTab({ address, total, disabled, onConfirm }: CodTabProps) {
  return (
    <div className="space-y-4 rounded-[12px] border border-iris/15 bg-surface p-6">
      <Badge variant="lavender">Cash on delivery (Demo)</Badge>

      <p className="text-sm text-ink/85">
        Pay{' '}
        <strong className="font-mono text-iris">{formatRupees(total)}</strong>{' '}
        when your parcel arrives at:
      </p>

      {address ? (
        <div className="rounded-[12px] bg-lavender p-4 text-sm text-ink">
          <p className="font-semibold text-iris">{address.name}</p>
          <p>
            {address.line1}
            {address.line2 ? `, ${address.line2}` : ''}
          </p>
          <p>
            {address.city}, {address.state} —{' '}
            <span className="font-mono">{address.pin}</span>
          </p>
        </div>
      ) : (
        <p className="text-sm text-error">
          Add or select a delivery address above first.
        </p>
      )}

      <Button
        variant="primary"
        disabled={disabled || !address}
        onClick={onConfirm}
        className="w-full"
      >
        Place demo order
      </Button>
    </div>
  );
}
