'use client';

import type { ReactNode } from 'react';

export interface StopRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Animates landing stop copy in with a 24px rise + fade over 600ms.
 * With `prefers-reduced-motion: reduce`, `.stop-reveal` fades without motion.
 */
export function StopReveal({
  children,
  delayMs = 0,
  className = '',
}: StopRevealProps) {
  return (
    <div
      className={`stop-reveal ${className}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
