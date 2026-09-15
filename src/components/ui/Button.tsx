import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Loader2Icon } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const base =
'relative inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-premium active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 select-none';

const variants: Record<Variant, string> = {
  primary: 'bg-ink-800 text-white hover:bg-ink-900 shadow-soft',
  secondary: 'bg-white text-ink-700 border border-ink-200 hover:border-ink-300 hover:bg-ink-50',
  ghost: 'bg-transparent text-ink-500 hover:text-ink-800 hover:bg-ink-100',
  danger: 'bg-white text-rose-600 border border-rose-100 hover:bg-rose-50'
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-4 text-[15px]',
  lg: 'h-[54px] px-6 text-base'
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      {...rest}>
      
      {loading ?
      <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" /> :

      iconLeft
      }
      <span>{children}</span>
      {!loading && iconRight}
    </button>);

}