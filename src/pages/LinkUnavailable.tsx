import React from 'react';
import { motion } from 'framer-motion';
import { LinkIcon, PhoneIcon } from 'lucide-react';
import { ToothMark } from '../components/ui/Logo';

export function LinkUnavailable({ variant }: {variant: 'abgelaufen' | 'ungültig';}) {
  const expired = variant === 'abgelaufen';

  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="mx-auto flex w-full max-w-app flex-1 flex-col justify-center px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}>
          
          <ToothMark className="mx-auto h-9 w-9" />
          <span className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-300">
            <LinkIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink-900">
            {expired ?
            'Dieser Link ist nicht mehr verfügbar.' :
            'Dieser Link ist leider nicht verfügbar.'}
          </h1>
          <p className="mx-auto mt-3 max-w-[320px] text-[15px] leading-relaxed text-ink-500">
            {expired ?
            'Der persönliche Link ist abgelaufen. Bitte wenden Sie sich an die Praxis Dr. Matin, wenn Sie erneut Zugriff benötigen.' :
            'Bitte öffnen Sie den Link direkt aus Ihrer E-Mail. Wenden Sie sich gerne an die Praxis Dr. Matin, wenn Sie Fragen haben.'}
          </p>

          <a
            href="tel:+493089502233"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl border border-ink-200 px-5 text-[15px] font-medium text-ink-700 transition-colors duration-150 ease-premium hover:border-ink-300 hover:bg-ink-50">
            
            <PhoneIcon className="h-4 w-4 text-teal-500" aria-hidden="true" />
            030 89502233
          </a>

          <p className="mt-10 text-[12px] text-ink-300">Zahnarztpraxis Dr. Matin · Berlin</p>
        </motion.div>
      </div>
    </div>);

}