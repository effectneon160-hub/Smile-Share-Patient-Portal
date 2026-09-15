import React, { useState } from 'react';
import { ArrowRightIcon, EyeIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '../../ui/Button';
import { SectionHeading } from '../../ui/Card';
import { Textarea } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';
import { StepBody, StickyBar } from '../StepShell';
import { defaultMessage } from '../../../utils/format';
import type { ShareDraft } from '../../../types';

interface Props {
  draft: ShareDraft;
  update: (patch: Partial<ShareDraft>) => void;
  onNext: () => void;
}

export function MessageStep({ draft, update, onNext }: Props) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const firstName = draft.patientName.trim().split(' ')[0] || 'Patient';
  const ready = draft.message.trim().length > 10;

  return (
    <>
      <StepBody>
        <SectionHeading
          eyebrow="Schritt 3"
          title="Ihre persönliche Nachricht"
          description="Der Text ist vorbereitet – passen Sie ihn gerne an." />
        

        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="message" className="text-sm font-medium text-ink-700">
              Nachricht an {firstName}
            </label>
            <button
              type="button"
              onClick={() => update({ message: defaultMessage(draft.patientName) })}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium text-ink-400 transition-colors duration-150 ease-premium hover:text-ink-700">
              
              <RotateCcwIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Vorlage
            </button>
          </div>
          <Textarea
            id="message"
            rows={11}
            value={draft.message}
            maxLength={600}
            onChange={(event) => update({ message: event.target.value })} />
          
          <div className="mt-2 flex items-center justify-between text-[13px] text-ink-400">
            <span>Kurz und persönlich wirkt am besten.</span>
            <span>{draft.message.length}/600</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white py-3 text-[14px] font-medium text-ink-600 transition-colors duration-150 ease-premium hover:border-ink-300 hover:bg-ink-50">
          
          <EyeIcon className="h-4 w-4" aria-hidden="true" />
          Vorschau wie beim Patienten
        </button>
      </StepBody>

      <StickyBar>
        <Button
          size="lg"
          fullWidth
          disabled={!ready}
          onClick={onNext}
          iconRight={<ArrowRightIcon className="h-[18px] w-[18px]" aria-hidden="true" />}>
          
          Weiter zur Einwilligung
        </Button>
      </StickyBar>

      <Sheet open={previewOpen} onClose={() => setPreviewOpen(false)} title="Vorschau">
        <div className="rounded-card border border-ink-100 bg-ink-50 p-5">
          <p className="text-[19px] font-semibold tracking-[-0.01em] text-ink-900">
            Hallo {firstName}
          </p>
          <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-ink-600">
            {draft.message}
          </p>
        </div>
        <p className="mt-4 text-[13px] text-ink-400">
          So erscheint Ihre Nachricht oberhalb der Fotos auf der privaten Seite.
        </p>
      </Sheet>
    </>);

}