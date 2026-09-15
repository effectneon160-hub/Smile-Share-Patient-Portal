import React from 'react';
import { ArrowRightIcon, LockIcon } from 'lucide-react';
import { Button } from '../../ui/Button';
import { SectionHeading } from '../../ui/Card';
import { StepBody, StickyBar } from '../StepShell';
import { PhotoDropzone } from '../PhotoDropzone';
import { PHOTOS } from '../../../data/shares';
import type { ShareDraft } from '../../../types';

interface Props {
  draft: ShareDraft;
  update: (patch: Partial<ShareDraft>) => void;
  onNext: () => void;
}

export function PhotosStep({ draft, update, onNext }: Props) {
  const ready = Boolean(draft.beforeUrl && draft.afterUrl);

  return (
    <>
      <StepBody>
        <SectionHeading
          eyebrow="Schritt 2"
          title="Vorher & Nachher"
          description="Zwei Aufnahmen genügen. Die Fotos werden verschlüsselt gespeichert und sind nur über den privaten Link sichtbar." />
        
        <div className="mt-7 space-y-6 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
          <PhotoDropzone
            id="photo-before"
            label="Vorher"
            helper="Ausgangssituation"
            value={draft.beforeUrl}
            demoUrl={PHOTOS.before1}
            onChange={(url) => update({ beforeUrl: url })} />
          
          <PhotoDropzone
            id="photo-after"
            label="Nachher"
            helper="Behandlungsergebnis"
            value={draft.afterUrl}
            demoUrl={PHOTOS.after1}
            onChange={(url) => update({ afterUrl: url })} />
          
        </div>
        <p className="mt-6 flex items-center gap-2 text-[13px] text-ink-400">
          <LockIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
          Fotos werden nicht öffentlich und nicht in Suchmaschinen angezeigt.
        </p>
      </StepBody>
      <StickyBar>
        {!ready &&
        <p className="text-center text-[13px] text-ink-400">
            Bitte beide Fotos hinzufügen, um fortzufahren.
          </p>
        }
        <Button
          size="lg"
          fullWidth
          disabled={!ready}
          onClick={onNext}
          iconRight={<ArrowRightIcon className="h-[18px] w-[18px]" aria-hidden="true" />}>
          
          Weiter zur Nachricht
        </Button>
      </StickyBar>
    </>);

}