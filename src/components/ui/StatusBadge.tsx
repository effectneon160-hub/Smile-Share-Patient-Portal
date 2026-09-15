import React from 'react';
import { twMerge } from 'tailwind-merge';
import type { ShareStatus } from '../../types';

const styles: Record<ShareStatus, {label: string;className: string;dot: string;}> = {
  aktiv: {
    label: 'Aktiv',
    className: 'bg-mint-50 text-mint-700 border-mint-100',
    dot: 'bg-mint-500'
  },
  gesendet: {
    label: 'Gesendet',
    className: 'bg-teal-50 text-teal-700 border-teal-100',
    dot: 'bg-teal-500'
  },
  abgelaufen: {
    label: 'Abgelaufen',
    className: 'bg-ink-50 text-ink-400 border-ink-100',
    dot: 'bg-ink-300'
  }
};

export function StatusBadge({ status, className }: {status: ShareStatus;className?: string;}) {
  const style = styles[status];
  return (
    <span
      className={twMerge(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors duration-200 ease-premium',
        style.className,
        className
      )}>
      
      <span className={twMerge('h-1.5 w-1.5 rounded-full', style.dot)} aria-hidden="true" />
      {style.label}
    </span>);

}

export function TrustChip({
  icon,
  children



}: {icon: React.ReactNode;children: React.ReactNode;}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-400">
      <span className="text-teal-500">{icon}</span>
      {children}
    </span>);

}