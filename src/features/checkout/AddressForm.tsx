'use client';

import { useState, type FormEvent } from 'react';
import { Button, Input } from '@/components/ui';
import { isValidPin } from '@/lib/delivery';
import type { Address } from '@/lib/types';

export interface AddressFormProps {
  initial?: Address;
  onSave: (address: Omit<Address, 'id'> & { id?: string }) => void;
  onCancel?: () => void;
}

type FieldErrors = Partial<Record<keyof Address, string>>;

export function AddressForm({ initial, onSave, onCancel }: AddressFormProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [line1, setLine1] = useState(initial?.line1 ?? '');
  const [line2, setLine2] = useState(initial?.line2 ?? '');
  const [city, setCity] = useState(initial?.city ?? '');
  const [state, setState] = useState(initial?.state ?? '');
  const [pin, setPin] = useState(initial?.pin ?? '');
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = 'Enter the recipient name.';
    if (!/^[6-9][0-9]{9}$/.test(phone.trim())) {
      next.phone = 'Enter a 10-digit Indian mobile number.';
    }
    if (line1.trim().length < 5) {
      next.line1 = 'Enter your house number, building, or street.';
    }
    if (city.trim().length < 2) next.city = 'Enter your city or town.';
    if (state.trim().length < 2) next.state = 'Enter your state.';
    if (!isValidPin(pin)) next.pin = 'Enter a valid 6-digit PIN code.';
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      id: initial?.id,
      name: name.trim(),
      phone: phone.trim(),
      line1: line1.trim(),
      line2: line2.trim() || undefined,
      city: city.trim(),
      state: state.trim(),
      pin: pin.trim(),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-[12px] border border-iris/15 bg-surface p-5"
    >
      <h3 className="text-lg font-medium text-iris">
        {initial ? 'Edit delivery address' : 'Add delivery address'}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Meera Kulkarni"
          error={errors.name}
        />
        <Input
          label="Mobile number"
          mono
          maxLength={10}
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          placeholder="9876543210"
          error={errors.phone}
        />
      </div>

      <Input
        label="Address line 1"
        value={line1}
        onChange={(e) => setLine1(e.target.value)}
        placeholder="Flat 4B, Indiranagar 12th Main"
        error={errors.line1}
      />

      <Input
        label="Landmark / Line 2 (optional)"
        value={line2}
        onChange={(e) => setLine2(e.target.value)}
        placeholder="Near old banyan corner"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Bengaluru"
          error={errors.city}
        />
        <Input
          label="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          placeholder="Karnataka"
          error={errors.state}
        />
        <Input
          label="PIN code"
          mono
          maxLength={6}
          inputMode="numeric"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="560038"
          error={errors.pin}
        />
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        {onCancel ? (
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" variant="primary">
          Save address
        </Button>
      </div>
    </form>
  );
}
