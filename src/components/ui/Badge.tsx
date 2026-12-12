import type { ReactNode } from 'react';

type BadgeVariant = 'brass' | 'iris' | 'lavender' | 'error';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  // DESIGN.md: Never put brass text on a light background; brass badges use ink text.
  brass: 'bg-brass text-ink',
  iris: 'bg-iris text-parchment',
  lavender: 'bg-lavender text-ink',
  error: 'bg-error text-parchment',
};

export interface BadgeProps {
  variant?: BadgeVariant;
  mono?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = 'brass',
  mono = true,
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        mono ? 'font-mono tracking-[0.06em]' : ''
      } ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
