import type { ReactNode } from 'react';
import { StoreProviders } from '@/features/store/StoreProviders';

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-parchment text-ink">
      <StoreProviders>{children}</StoreProviders>
    </div>
  );
}
