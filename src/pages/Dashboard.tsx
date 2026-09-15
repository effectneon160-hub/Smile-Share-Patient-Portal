import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusIcon, InboxIcon, ArrowRightIcon } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ShareListItem } from '../components/ShareListItem';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../contexts/AppContext';
import { shareStatus } from '../utils/format';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Guten Morgen';
  if (hour < 18) return 'Guten Tag';
  return 'Guten Abend';
}

export function Dashboard() {
  const { shares } = useApp();
  const navigate = useNavigate();
  const recent = shares.slice(0, 4);
  const open = shares.filter((share) => shareStatus(share) !== 'abgelaufen').length;

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
        
        <p className="text-[14px] text-ink-400">{greeting()},</p>
        <h1 className="mt-0.5 text-[26px] font-semibold tracking-[-0.015em] text-ink-900 lg:text-[32px]">
          Dr. Matin
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
          {open > 0 ?
          `${open} private Links sind derzeit für Patienten verfügbar.` :
          'Derzeit sind keine Links aktiv.'}
        </p>

        <div className="mt-6 lg:grid lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={() => navigate('/neu')}
              className="group w-full rounded-card bg-ink-800 p-6 text-left shadow-lift transition-[background-color,transform] duration-150 ease-premium hover:bg-ink-900 active:scale-[0.99]">
              
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
                <PlusIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-4 block text-[19px] font-semibold tracking-[-0.01em] text-white">
                Neuen Patienten teilen
              </span>
              <span className="mt-1.5 block text-[14px] leading-relaxed text-white/60">
                Fotos hochladen, Einwilligung bestätigen und in unter zwei Minuten sicher versenden.
              </span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-teal-200">
                Jetzt starten
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform duration-150 ease-premium group-hover:translate-x-0.5"
                  aria-hidden="true" />
                
              </span>
            </button>
          </div>

          <section className="mt-8 lg:col-span-3 lg:mt-0" aria-labelledby="recent-heading">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 id="recent-heading" className="text-[17px] font-semibold text-ink-900">
                Letzte Freigaben
              </h2>
              {shares.length > 0 &&
              <Link
                to="/freigaben"
                className="text-[13px] font-medium text-teal-600 transition-colors duration-150 ease-premium hover:text-teal-700">
                
                  Alle anzeigen
                </Link>
              }
            </div>

            {recent.length === 0 ?
            <Card className="flex flex-col items-center px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-300">
                  <InboxIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[15px] font-medium text-ink-800">Noch keine Freigaben</p>
                <p className="mt-1 max-w-[260px] text-[14px] leading-relaxed text-ink-400">
                  Sobald Sie Fotos versenden, erscheinen sie hier mit Status und Ablaufdatum.
                </p>
                <Button className="mt-5" onClick={() => navigate('/neu')}>
                  Erste Fotos teilen
                </Button>
              </Card> :

            <ul className="space-y-2.5">
                {recent.map((share) =>
              <ShareListItem key={share.id} share={share} />
              )}
              </ul>
            }
          </section>
        </div>
      </motion.div>
    </AppShell>);

}