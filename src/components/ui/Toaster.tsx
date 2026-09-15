import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2Icon, InfoIcon, AlertTriangleIcon, XIcon } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const icons = {
  success: CheckCircle2Icon,
  info: InfoIcon,
  error: AlertTriangleIcon
};

export function Toaster() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-2 px-4 pt-4"
      role="status"
      aria-live="polite">
      
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = icons[toast.tone];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="pointer-events-auto flex w-full max-w-app items-center gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 shadow-lift">
              
              <Icon
                className={
                toast.tone === 'error' ?
                'h-[18px] w-[18px] shrink-0 text-rose-500' :
                toast.tone === 'info' ?
                'h-[18px] w-[18px] shrink-0 text-teal-500' :
                'h-[18px] w-[18px] shrink-0 text-mint-500'
                }
                aria-hidden="true" />
              
              <p className="flex-1 text-[14px] font-medium text-ink-800">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-1 text-ink-300 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-600"
                aria-label="Hinweis schließen">
                
                <XIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>);

        })}
      </AnimatePresence>
    </div>);

}