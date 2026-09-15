import React from 'react';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, XIcon } from 'lucide-react';

export const STEP_TITLES = ['Patient', 'Fotos', 'Nachricht', 'Einwilligung', 'Prüfen & Senden'];

export function FlowHeader({
  step,
  onBack,
  onCancel




}: {step: number;onBack: () => void;onCancel: () => void;}) {
  const total = STEP_TITLES.length;
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-app px-5 lg:max-w-3xl">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 flex items-center gap-1 rounded-lg px-2 py-2 text-[14px] font-medium text-ink-500 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-900">
            
            <ChevronLeftIcon className="h-[18px] w-[18px]" aria-hidden="true" />
            Zurück
          </button>
          <p className="text-[13px] font-medium text-ink-400">
            Schritt {step} von {total}
            <span className="mx-1.5 text-ink-200">·</span>
            <span className="text-ink-700">{STEP_TITLES[step - 1]}</span>
          </p>
          <button
            type="button"
            onClick={onCancel}
            className="-mr-2 rounded-lg p-2 text-ink-300 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-700"
            aria-label="Vorgang abbrechen">
            
            <XIcon className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
        <div className="flex gap-1.5 pb-3" aria-hidden="true">
          {STEP_TITLES.map((title, index) =>
          <span key={title} className="h-1 flex-1 overflow-hidden rounded-full bg-ink-100">
              <motion.span
              className={twMerge(
                'block h-full rounded-full',
                index < step ? 'bg-teal-500' : 'bg-transparent'
              )}
              initial={false}
              animate={{ width: index < step ? '100%' : '0%' }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }} />
            
            </span>
          )}
        </div>
      </div>
    </header>);

}

export function StickyBar({ children }: {children: React.ReactNode;}) {
  return (
    <div className="sticky bottom-0 z-20 border-t border-ink-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto max-w-app space-y-2 px-5 py-4 lg:max-w-3xl">{children}</div>
    </div>);

}

export function StepBody({ children }: {children: React.ReactNode;}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto w-full max-w-app flex-1 px-5 py-7 lg:max-w-3xl lg:py-10">
      
      {children}
    </motion.div>);

}