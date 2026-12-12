'use client';

import { useState, type FormEvent } from 'react';
import { Badge, Button, Input } from '@/components/ui';
import { formatRupees } from '@/lib/format';

export interface CardTabProps {
  total: number;
  disabled: boolean;
  onConfirm: () => void;
}

const TEST_CARD_DIGITS = '4242424242424242';

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

export function CardTab({ total, disabled, onConfirm }: CardTabProps) {
  // MOCK: Card fields remain strictly in React memory and are never persisted.
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    if (digits !== TEST_CARD_DIGITS) {
      setError('Only test card 4242 4242 4242 4242 is accepted in demo mode.');
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry.trim())) {
      setError('Enter an expiry date in MM/YY format (e.g. 12/29).');
      return;
    }
    if (!/^[0-9]{3}$/.test(cvc.trim())) {
      setError('Enter any 3-digit CVC (e.g. 424).');
      return;
    }
    setError('');
    onConfirm();
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-[12px] border border-iris/15 bg-surface p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="lavender">Test card only • Never saved</Badge>
        <button
          type="button"
          onClick={() => {
            setCardNumber('4242 4242 4242 4242');
            setExpiry('12/29');
            setCvc('424');
            setError('');
          }}
          className="font-mono text-xs font-medium text-amethyst hover:underline cursor-pointer"
        >
          Fill test card
        </button>
      </div>

      <Input
        label="Card number"
        mono
        inputMode="numeric"
        maxLength={19}
        value={cardNumber}
        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
        placeholder="4242 4242 4242 4242"
        hint="Use test card 4242 4242 4242 4242."
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Expiry (MM/YY)"
          mono
          maxLength={5}
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          placeholder="12/29"
        />
        <Input
          label="CVC"
          mono
          maxLength={3}
          inputMode="numeric"
          value={cvc}
          onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
          placeholder="424"
        />
      </div>

      {error ? (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        disabled={disabled}
        className="w-full"
      >
        Pay {formatRupees(total)} (Demo)
      </Button>
    </form>
  );
}
