'use client';

import { useState, type FormEvent } from 'react';
import { Badge, Button, Input, Modal } from '@/components/ui';
import { useAuth } from './AuthContext';

export function SignInModal() {
  const { signInModalOpen, closeSignInModal, signIn, quickDemoLogin } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    signIn(trimmedName, trimmedEmail);
  }

  return (
    <Modal
      open={signInModalOpen}
      onClose={closeSignInModal}
      title="Sign in to qurico"
      description="Keep your saved designs, addresses, and demo orders across reloads."
    >
      <div className="space-y-5">
        <div className="rounded-[12px] bg-lavender p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-iris">Fastest way to test</p>
            <Badge variant="brass">Demo</Badge>
          </div>
          <p className="mt-1 text-xs text-ink/75">
            One click signs you in as Curious Keeper (keeper@qurico.demo).
          </p>
          <Button
            variant="primary"
            className="mt-3 w-full"
            onClick={quickDemoLogin}
          >
            Quick Demo Login
          </Button>
        </div>

        <div className="relative flex items-center py-1">
          <div className="flex-1 border-t border-iris/15" />
          <span className="px-3 font-mono text-xs uppercase tracking-[0.06em] text-ink/55">
            or use your details
          </span>
          <div className="flex-1 border-t border-iris/15" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Name"
            placeholder="Aarav Mehta"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="aarav@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error || undefined}
            required
          />
          <div className="flex justify-end gap-3 pt-1">
            <Button variant="ghost" onClick={closeSignInModal}>
              Cancel
            </Button>
            <Button type="submit" variant="secondary">
              Save & Sign in
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
