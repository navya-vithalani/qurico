'use client';

import { useId, useRef, type ReactNode } from 'react';
import { useDialogEffects } from './useDialogEffects';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useDialogEffects(open, onClose, panelRef);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-ink/45 backdrop-blur-xs md:items-stretch"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* DESIGN.md: Drawer slides from the right on desktop, from the bottom on phones */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex max-h-[88dvh] w-full flex-col rounded-t-[12px] bg-surface text-ink shadow-card md:h-full md:max-h-full md:max-w-[440px] md:rounded-t-none md:rounded-l-[12px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-iris/10 px-6 py-4">
          <div>
            <h2 id={titleId} className="text-[22px] font-semibold text-iris">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-sm text-ink/70">{subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-lavender hover:text-ink cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>

        {footer ? (
          <div className="border-t border-iris/10 bg-surface px-6 py-4">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
