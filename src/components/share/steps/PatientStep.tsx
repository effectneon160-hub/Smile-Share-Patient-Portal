import React, { useState } from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Field, Input } from '../../ui/Field';
import { Button } from '../../ui/Button';
import { SectionHeading } from '../../ui/Card';
import { StepBody, StickyBar } from '../StepShell';
import { isValidEmail } from '../../../utils/format';
import type { ShareDraft } from '../../../types';

interface Props {
  draft: ShareDraft;
  update: (patch: Partial<ShareDraft>) => void;
  onNext: () => void;
}

export function PatientStep({ draft, update, onNext }: Props) {
  const [touched, setTouched] = useState({ name: false, email: false });

  const nameError = touched.name && draft.patientName.trim().length < 2 ? 'Bitte Vor- und Nachname eingeben.' : '';
  const emailError =
  touched.email && !isValidEmail(draft.patientEmail) ? 'Bitte eine gültige E-Mail-Adresse eingeben.' : '';
  const ready = draft.patientName.trim().length >= 2 && isValidEmail(draft.patientEmail);

  return (
    <>
      <StepBody>
        <SectionHeading
          eyebrow="Schritt 1"
          title="Für wen sind die Fotos?"
          description="Name und E-Mail-Adresse genügen. Es wird kein Patientenkonto angelegt." />
        
        <form
          className="mt-7 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            setTouched({ name: true, email: true });
            if (ready) onNext();
          }}>
          
          <Field label="Patientenname" htmlFor="patient-name" error={nameError}>
            <Input
              id="patient-name"
              value={draft.patientName}
              placeholder="z. B. Lena Hoffmann"
              autoComplete="off"
              onChange={(event) => update({ patientName: event.target.value })}
              onBlur={() => setTouched((current) => ({ ...current, name: true }))}
              invalid={Boolean(nameError)}
              valid={draft.patientName.trim().length >= 2} />
            
          </Field>
          <Field
            label="E-Mail-Adresse"
            htmlFor="patient-email"
            hint="An diese Adresse wird der private Link gesendet."
            error={emailError}>
            
            <Input
              id="patient-email"
              type="email"
              inputMode="email"
              value={draft.patientEmail}
              placeholder="z. B. lena.hoffmann@web.de"
              autoComplete="off"
              onChange={(event) => update({ patientEmail: event.target.value })}
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
              invalid={Boolean(emailError)}
              valid={isValidEmail(draft.patientEmail)} />
            
          </Field>
          <button type="submit" className="sr-file">
            Weiter
          </button>
        </form>
      </StepBody>
      <StickyBar>
        <Button
          size="lg"
          fullWidth
          disabled={!ready}
          onClick={onNext}
          iconRight={<ArrowRightIcon className="h-[18px] w-[18px]" aria-hidden="true" />}>
          
          Weiter zu den Fotos
        </Button>
      </StickyBar>
    </>);

}