import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from 'lucide-react';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Sheet({ open, onClose, title, children }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
          <motion.button
          type="button"
          aria-label="Schließen"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0 bg-ink-900/40" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.99 }}
          transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-10 w-full max-w-app rounded-t-3xl bg-white p-6 shadow-lift sm:rounded-card">
          
            <div className="mb-3 flex items-start justify-between gap-4">
              <h2 className="text-[19px] font-semibold tracking-[-0.01em] text-ink-900">{title}</h2>
              <button
              type="button"
              onClick={onClose}
              className="-mr-1 -mt-1 rounded-lg p-1.5 text-ink-400 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-700"
              aria-label="Schließen">
              
                <XIcon className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}