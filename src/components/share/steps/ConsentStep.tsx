import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, ShieldCheckIcon, InfoIcon, ClockIcon, CheckIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { Button } from '../../ui/Button';
import { SectionHeading } from '../../ui/Card';
import { Checkbox } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';
import { StepBody, StickyBar } from '../StepShell';
import { formatDateTime } from '../../../utils/format';
import type { ExpiryDays, ShareDraft } from '../../../types';

interface Props {
  draft: ShareDraft;
  update: (patch: Partial<ShareDraft>) => void;
  onNext: () => void;
}

const options: ExpiryDays[] = [30, 60, 90];

export function ConsentStep({ draft, update, onNext }: Props) {
  const [infoOpen, setInfoOpen] = useState(false);
  const confirmed = Boolean(draft.consentConfirmedAt);

  return (
    <>
      <StepBody>
        <SectionHeading
          eyebrow="Schritt 4"
          title="Einwilligung & Gültigkeit"
          description="Fotos dürfen nur mit dokumentierter Einwilligung des Patienten versendet werden." />
        

        <div className="mt-7 space-y-3">
          <Checkbox
            id="consent"
            checked={confirmed}
            onChange={(checked) =>
            update({ consentConfirmedAt: checked ? new Date().toISOString() : null })
            }>
            
            Ich bestätige, dass die erforderliche Einwilligung des Patienten vorliegt.
          </Checkbox>

          <AnimatePresence initial={false}>
            {confirmed && draft.consentConfirmedAt &&
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 shadow-inset">
              
                <ShieldCheckIcon className="h-4 w-4 shrink-0 text-mint-500" aria-hidden="true" />
                <p className="text-[13px] text-ink-500">
                  Einwilligung dokumentiert am{' '}
                  <span className="font-medium text-ink-800">
                    {formatDateTime(draft.consentConfirmedAt)}
                  </span>
                </p>
              </motion.div>
            }
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="flex items-center gap-1.5 px-1 text-[13px] font-medium text-teal-600 transition-colors duration-150 ease-premium hover:text-teal-700">
            
            <InfoIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Mehr erfahren
          </button>
        </div>

        <div className="mt-9">
          <h2 className="text-[17px] font-semibold text-ink-900">Gültigkeit des Links</h2>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-500">
            Der private Link läuft automatisch nach diesem Zeitraum ab.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {options.map((option) => {
              const active = draft.expiryDays === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => update({ expiryDays: option })}
                  aria-pressed={active}
                  className={twMerge(
                    'relative rounded-xl border py-4 text-center transition-[border-color,background-color,color] duration-150 ease-premium',
                    active ?
                    'border-ink-800 bg-ink-800 text-white' :
                    'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                  )}>
                  
                  <span className="block text-[19px] font-semibold">{option}</span>
                  <span className="text-[12px] opacity-80">Tage</span>
                  {active &&
                  <CheckIcon
                    className="absolute right-2 top-2 h-3.5 w-3.5 text-teal-300"
                    aria-hidden="true" />

                  }
                </button>);

            })}
          </div>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-400">
            <ClockIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            Standard: 30 Tage
          </p>
        </div>
      </StepBody>

      <StickyBar>
        <Button
          size="lg"
          fullWidth
          disabled={!confirmed}
          onClick={onNext}
          iconRight={<ArrowRightIcon className="h-[18px] w-[18px]" aria-hidden="true" />}>
          
          Weiter zur Prüfung
        </Button>
      </StickyBar>

      <Sheet open={infoOpen} onClose={() => setInfoOpen(false)} title="Warum eine Einwilligung?">
        <div className="space-y-3 text-[14px] leading-relaxed text-ink-600">
          <p>
            Vorher-Nachher-Fotos sind Gesundheitsdaten. Sie dürfen nur verarbeitet und versendet
            werden, wenn die Patientin oder der Patient ausdrücklich zugestimmt hat (Art. 9 DSGVO).
          </p>
          <p>
            Mit Ihrer Bestätigung wird der Zeitpunkt der Einwilligung revisionssicher zur Freigabe
            gespeichert. Der Versand erfolgt ausschließlich über einen privaten, zufällig erzeugten
            Link, der nach der gewählten Frist automatisch ungültig wird.
          </p>
        </div>
        <Button className="mt-5" fullWidth variant="secondary" onClick={() => setInfoOpen(false)}>
          Verstanden
        </Button>
      </Sheet>
    </>);

}