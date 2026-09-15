import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckIcon, MailIcon, ClockIcon } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useApp } from '../contexts/AppContext';
import { formatDate } from '../utils/format';

export function Success() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { shares } = useApp();
  const share = shares.find((item) => item.id === id) ?? shares[0];

  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="mx-auto flex w-full max-w-app flex-1 flex-col justify-center px-6 py-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-50">
          
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.24, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-500 text-white">
            
            <CheckIcon className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 text-center">
          
          <h1 className="text-[26px] font-semibold tracking-[-0.015em] text-ink-900">
            Fotos erfolgreich gesendet
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
            {share?.patientName} erhält jetzt eine E-Mail mit dem privaten Link.
          </p>
        </motion.div>

        {share &&
        <Card className="mt-8 divide-y divide-ink-100">
            <div className="flex items-start gap-3 pb-3.5">
              <MailIcon className="mt-0.5 h-4 w-4 text-ink-300" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Gesendet an</p>
                <p className="mt-0.5 truncate text-[15px] font-medium text-ink-900">
                  {share.patientEmail}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 py-3.5">
              <ClockIcon className="mt-0.5 h-4 w-4 text-ink-300" aria-hidden="true" />
              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">
                  Link gültig bis
                </p>
                <p className="mt-0.5 text-[15px] font-medium text-ink-900">
                  {formatDate(share.expiresAt)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3.5">
              <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Status</p>
              <StatusBadge status="gesendet" />
            </div>
          </Card>
        }

        <div className="mt-7 space-y-2.5">
          <Button
            size="lg"
            fullWidth
            onClick={() => navigate(share ? `/freigabe/${share.id}` : '/freigaben')}>
            
            Link anzeigen
          </Button>
          <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/dashboard')}>
            Zur Übersicht
          </Button>
        </div>
      </div>
    </div>);

}