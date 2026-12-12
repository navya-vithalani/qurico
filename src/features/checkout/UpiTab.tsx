'use client';

import { QRCodeSVG } from 'qrcode.react';
import { Badge, Button } from '@/components/ui';
import { formatRupees } from '@/lib/format';

export interface UpiTabProps {
  total: number;
  disabled: boolean;
  onConfirm: () => void;
}

export function UpiTab({ total, disabled, onConfirm }: UpiTabProps) {
  // MOCK: Uses demo@invalid dummy VPA instead of a real merchant UPI ID.
  const upiUri = `upi://pay?pa=demo@invalid&pn=Qurico%20Demo&am=${total}&cu=INR`;

  return (
    <div className="flex flex-col items-center gap-4 rounded-[12px] border border-iris/15 bg-surface p-6 text-center">
      <Badge variant="lavender">Simulated UPI QR</Badge>

      <div className="rounded-[12px] border border-iris/15 bg-parchment p-4">
        <QRCodeSVG
          value={upiUri}
          size={176}
          bgColor="#F7F3EC"
          fgColor="#1C1426"
          level="M"
        />
      </div>

      <div className="space-y-1 text-sm">
        <p className="font-medium text-iris">
          Scan to pay{' '}
          <span className="font-mono font-bold">{formatRupees(total)}</span>
        </p>
        <p className="font-mono text-xs text-ink/65">UPI ID: demo@invalid</p>
      </div>

      <Button
        variant="primary"
        disabled={disabled}
        onClick={onConfirm}
        className="w-full sm:w-auto"
      >
        Simulate Payment Confirmed
      </Button>
    </div>
  );
}
