import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2Icon, LockIcon, StarIcon, ExternalLinkIcon, PhoneIcon } from 'lucide-react';
import { ToothMark } from '../components/ui/Logo';
import { BeforeAfter } from '../components/share/BeforeAfter';
import { LinkUnavailable } from './LinkUnavailable';
import { useApp } from '../contexts/AppContext';
import { GOOGLE_REVIEW_URL } from '../data/shares';
import { daysLeft, formatDate } from '../utils/format';

export function PatientPage() {
  const { token } = useParams();
  const { shares, markOpened, patientLinkState } = useApp();
  const [checking, setChecking] = useState(true);

  const share = shares.find((item) => item.token === token);

  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 750);
    return () => window.clearTimeout(timer);
  }, [token]);

  useEffect(() => {
    if (!checking && share && patientLinkState === 'aktiv' && daysLeft(share.expiresAt) > 0) {
      markOpened(share.token);
    }
  }, [checking, share, markOpened, patientLinkState]);

  if (checking) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center bg-white px-6 text-center">
        <ToothMark className="h-9 w-9" />
        <Loader2Icon className="mt-8 h-5 w-5 animate-spin text-teal-500" aria-hidden="true" />
        <p className="mt-4 text-[14px] text-ink-400">Privater Link wird geprüft …</p>
      </div>);

  }

  if (patientLinkState === 'ungültig' || !share) {
    return <LinkUnavailable variant="ungültig" />;
  }

  if (patientLinkState === 'abgelaufen' || daysLeft(share.expiresAt) <= 0) {
    return <LinkUnavailable variant="abgelaufen" />;
  }

  const firstName = share.patientName.split(' ')[0];

  return (
    <div className="min-h-full bg-white">
      <header className="border-b border-ink-100">
        <div className="mx-auto flex h-16 max-w-app items-center justify-between px-6 lg:max-w-3xl">
          <span className="inline-flex items-center gap-2.5">
            <ToothMark className="h-7 w-7" />
            <span className="leading-none">
              <span className="block text-[14px] font-semibold text-ink-900">Dr. Matin</span>
              <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-ink-400">
                Smile Share
              </span>
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink-400">
            <LockIcon className="h-3 w-3 text-teal-500" aria-hidden="true" />
            Privater Link
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-app px-6 pb-16 lg:max-w-3xl">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="pt-10">
          
          <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.02em] text-ink-900 lg:text-[38px]">
            Hallo {firstName}
          </h1>
          <p className="mt-4 whitespace-pre-line text-[16px] leading-[1.75] text-ink-600">
            {share.message}
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="mt-9"
          aria-label="Ihre Vorher-Nachher-Fotos">
          
          <BeforeAfter beforeUrl={share.beforeUrl} afterUrl={share.afterUrl} />
        </motion.section>

        <p className="mt-6 text-center text-[12px] text-ink-300">
          Diese Seite ist nur über Ihren persönlichen Link erreichbar und bis zum{' '}
          {formatDate(share.expiresAt)} verfügbar.
        </p>

        <hr className="mt-12 border-ink-100" />

        <section className="mt-12" aria-labelledby="review-heading">
          <h2
            id="review-heading"
            className="text-[20px] font-semibold tracking-[-0.01em] text-ink-900">
            
            Wie zufrieden sind Sie?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
            Wenn Sie mögen, freuen wir uns über eine kurze Bewertung. Das ist vollkommen optional –
            Ihre Fotos bleiben unabhängig davon verfügbar.
          </p>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-12 items-center gap-2 rounded-xl border border-ink-200 px-5 text-[15px] font-medium text-ink-700 transition-[border-color,background-color] duration-150 ease-premium hover:border-ink-300 hover:bg-ink-50">
            
            <StarIcon className="h-4 w-4 text-amber-500" aria-hidden="true" />
            Google-Bewertung abgeben
            <ExternalLinkIcon className="h-3.5 w-3.5 text-ink-300" aria-hidden="true" />
          </a>
        </section>

        <footer className="mt-14 border-t border-ink-100 pt-6 text-[13px] leading-relaxed text-ink-400">
          <p className="font-medium text-ink-700">Zahnarztpraxis Dr. Matin</p>
          <p>Berlin</p>
          <a
            href="tel:+493089502233"
            className="mt-2 inline-flex items-center gap-1.5 text-ink-500 transition-colors duration-150 ease-premium hover:text-ink-800">
            
            <PhoneIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            030 89502233
          </a>
        </footer>
      </main>
    </div>);

}