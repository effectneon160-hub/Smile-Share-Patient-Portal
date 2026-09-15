import React from 'react';
import { twMerge } from 'tailwind-merge';

export function ToothMark({ className }: {className?: string;}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={twMerge('h-7 w-7 text-ink-800', className)}>
      
      <path
        d="M12 2.6C7.4 2.6 4.4 5.4 4.4 9.2c0 2.9 1 4.3 1.6 6.7.6 2.3.7 5.5 2.3 5.5 1.3 0 1.5-2.8 1.9-4.7.3-1.3.6-1.9 1.8-1.9s1.5.6 1.8 1.9c.4 1.9.6 4.7 1.9 4.7 1.6 0 1.7-3.2 2.3-5.5.6-2.4 1.6-3.8 1.6-6.7 0-3.8-3-6.6-7.6-6.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round" />
      
      <path
        d="M9.1 15.1V7.9l2.9 3.2 2.9-3.2v7.2h-1.3v-4.1L12 12.7l-1.6-1.7v4.1H9.1Z"
        fill="currentColor" />
      
    </svg>);

}

export function Logo({
  compact = false,
  className,
  tone = 'dark'




}: {compact?: boolean;className?: string;tone?: 'dark' | 'light';}) {
  const dark = tone === 'dark';
  return (
    <span className={twMerge('inline-flex items-center gap-2.5', className)}>
      <ToothMark className={dark ? 'text-ink-800' : 'text-white'} />
      <span className="leading-none">
        <span
          className={twMerge(
            'block text-[15px] font-semibold tracking-[-0.01em]',
            dark ? 'text-ink-900' : 'text-white'
          )}>
          
          Smile Share
        </span>
        {!compact &&
        <span
          className={twMerge(
            'mt-0.5 block text-[11px] font-medium uppercase tracking-[0.14em]',
            dark ? 'text-ink-400' : 'text-white/70'
          )}>
          
            Zahnarztpraxis Dr. Matin
          </span>
        }
      </span>
    </span>);

}