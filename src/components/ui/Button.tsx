import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'brass' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'sm';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-iris text-parchment hover:bg-amethyst border border-transparent shadow-card',
  brass:
    'bg-brass text-ink hover:brightness-105 border border-transparent shadow-card',
  secondary:
    'bg-transparent text-iris border-[1.5px] border-iris hover:bg-lavender',
  ghost:
    'bg-transparent text-ink hover:bg-lavender border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-4 text-sm',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
