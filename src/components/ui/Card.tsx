import React from 'react';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'section' | 'article' | 'li';
  padded?: boolean;
}

export function Card({ as = 'div', padded = true, className, children, ...rest }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={twMerge(
        'rounded-card border border-ink-100 bg-white shadow-soft',
        padded && 'p-5',
        className
      )}
      {...rest}>
      
      {children}
    </Tag>);

}

export function SectionHeading({
  eyebrow,
  title,
  description




}: {eyebrow?: string;title: string;description?: string;}) {
  return (
    <div className="space-y-1.5">
      {eyebrow && <p className="text-[13px] font-medium text-teal-600">{eyebrow}</p>}
      <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.01em] text-ink-900">
        {title}
      </h1>
      {description && <p className="text-[15px] leading-relaxed text-ink-500">{description}</p>}
    </div>);

}