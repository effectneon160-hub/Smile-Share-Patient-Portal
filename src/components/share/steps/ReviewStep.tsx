import React, { useState } from 'react';
import { SendIcon, ShieldCheckIcon, PencilIcon, ClockIcon, MailIcon, UserIcon } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Card, SectionHeading } from '../../ui/Card';
import { StepBody, StickyBar } from '../StepShell';
import { formatDate } from '../../../utils/format';
import type { ShareDraft } from '../../../types';

interface Props {
  draft: ShareDraft;
  onSend: () => void;
  onEdit: (step: number) => void;
}

function Row({
  icon,
  label,
  value,
  onEdit





}: {icon: React.ReactNode;label: string;value: string;onEdit?: () => void;}) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <span className="mt-0.5 text-ink-300" aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">{label}</p>
        <p className="mt-0.5 truncate text-[15px] font-medium text-ink-900">{value}</p>
      </div>
      {onEdit &&
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 rounded-lg p-1.5 text-ink-300 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-700"
        aria-label={`${label} bearbeiten`}>
        
          <PencilIcon className="h-4 w-4" aria-hidden="true" />
        </button>
      }
    </div>);

}

export function ReviewStep({ draft, onSend, onEdit }: Props) {
  const [sending, setSending] = useState(false);
  const expires = new Date(Date.now() + draft.expiryDays * 24 * 60 * 60 * 1000).toISOString();

  return (
    <>
      <StepBody>
        <SectionHeading
          eyebrow="Schritt 5"
          title="Alles bereit?"
          description="Bitte prüfen Sie die Angaben. Danach wird der private Link per E-Mail versendet." />
        

        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          <div className="lg:order-2">
            <div className="grid grid-cols-2 gap-3">
              {[
              { label: 'Vorher', url: draft.beforeUrl },
              { label: 'Nachher', url: draft.afterUrl }].
              map((photo) =>
              <figure key={photo.label}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink-100 shadow-soft">
                    {photo.url &&
                  <img
                    src={photo.url}
                    alt={`${photo.label}-Foto in der Zusammenfassung`}
                    className="h-full w-full object-cover" />

                  }
                    <span className="absolute bottom-2 left-2 rounded-full bg-ink-900/70 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                      {photo.label}
                    </span>
                  </div>
                </figure>
              )}
            </div>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="mt-2.5 w-full rounded-lg py-2 text-[13px] font-medium text-ink-400 transition-colors duration-150 ease-premium hover:text-ink-700">
              
              Fotos ändern
            </button>
          </div>

          <Card className="divide-y divide-ink-100 p-5 lg:order-1">
            <Row
              icon={<UserIcon className="h-4 w-4" />}
              label="Patient"
              value={draft.patientName}
              onEdit={() => onEdit(1)} />
            
            <Row
              icon={<MailIcon className="h-4 w-4" />}
              label="E-Mail"
              value={draft.patientEmail}
              onEdit={() => onEdit(1)} />
            
            <Row
              icon={<ClockIcon className="h-4 w-4" />}
              label="Link gültig bis"
              value={`${formatDate(expires)} · ${draft.expiryDays} Tage`}
              onEdit={() => onEdit(4)} />
            
            <div className="flex items-start gap-3 py-3.5">
              <ShieldCheckIcon className="mt-0.5 h-4 w-4 text-mint-500" aria-hidden="true" />
              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Einwilligung</p>
                <p className="mt-0.5 text-[15px] font-medium text-mint-700">Bestätigt</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="mt-4 bg-ink-50/60 shadow-none">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Nachricht</p>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="-mr-1 -mt-1 rounded-lg p-1.5 text-ink-300 transition-colors duration-150 ease-premium hover:bg-white hover:text-ink-700"
              aria-label="Nachricht bearbeiten">
              
              <PencilIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-ink-600">
            {draft.message}
          </p>
        </Card>
      </StepBody>

      <StickyBar>
        <Button
          size="lg"
          fullWidth
          loading={sending}
          onClick={() => {
            setSending(true);
            window.setTimeout(onSend, 1100);
          }}
          iconLeft={<SendIcon className="h-[18px] w-[18px]" aria-hidden="true" />}>
          
          {sending ? 'Wird gesendet …' : 'Fotos sicher senden'}
        </Button>
        <Button variant="ghost" fullWidth onClick={() => onEdit(4)} disabled={sending}>
          Zurück bearbeiten
        </Button>
      </StickyBar>
    </>);

}