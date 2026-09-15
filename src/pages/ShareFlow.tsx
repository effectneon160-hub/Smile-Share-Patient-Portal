import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FlowHeader } from '../components/share/StepShell';
import { PatientStep } from '../components/share/steps/PatientStep';
import { PhotosStep } from '../components/share/steps/PhotosStep';
import { MessageStep } from '../components/share/steps/MessageStep';
import { ConsentStep } from '../components/share/steps/ConsentStep';
import { ReviewStep } from '../components/share/steps/ReviewStep';
import { useApp } from '../contexts/AppContext';
import { defaultMessage, randomToken } from '../utils/format';
import type { Share, ShareDraft } from '../types';

const emptyDraft: ShareDraft = {
  patientName: '',
  patientEmail: '',
  beforeUrl: null,
  afterUrl: null,
  message: '',
  consentConfirmedAt: null,
  expiryDays: 30
};

export function ShareFlow() {
  const navigate = useNavigate();
  const { addShare, notify } = useApp();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<ShareDraft>(emptyDraft);
  const [messageEdited, setMessageEdited] = useState(false);

  const update = (patch: Partial<ShareDraft>) => {
    if ('message' in patch) setMessageEdited(true);
    setDraft((current) => ({ ...current, ...patch }));
  };

  const goNext = () => {
    if (step === 1 && !messageEdited) {
      setDraft((current) => ({ ...current, message: defaultMessage(current.patientName) }));
    }
    setStep((current) => Math.min(5, current + 1));
  };

  const goBack = () => {
    if (step === 1) {
      navigate('/dashboard');
      return;
    }
    setStep((current) => current - 1);
  };

  const handleSend = () => {
    const now = new Date();
    const share: Share = {
      id: `shr_${randomToken(6)}`,
      token: randomToken(24),
      patientName: draft.patientName.trim(),
      patientEmail: draft.patientEmail.trim(),
      beforeUrl: draft.beforeUrl ?? '',
      afterUrl: draft.afterUrl ?? '',
      message: draft.message,
      consentConfirmedAt: draft.consentConfirmedAt ?? now.toISOString(),
      expiryDays: draft.expiryDays,
      sentAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + draft.expiryDays * 24 * 60 * 60 * 1000).toISOString(),
      openedAt: null
    };
    addShare(share);
    notify('Fotos sicher gesendet');
    navigate(`/erfolg/${share.id}`);
  };

  return (
    <div className="flex min-h-full flex-col bg-ink-50">
      <FlowHeader step={step} onBack={goBack} onCancel={() => navigate('/dashboard')} />
      <div className="flex flex-1 flex-col">
        {step === 1 && <PatientStep key="s1" draft={draft} update={update} onNext={goNext} />}
        {step === 2 && <PhotosStep key="s2" draft={draft} update={update} onNext={goNext} />}
        {step === 3 && <MessageStep key="s3" draft={draft} update={update} onNext={goNext} />}
        {step === 4 && <ConsentStep key="s4" draft={draft} update={update} onNext={goNext} />}
        {step === 5 && <ReviewStep key="s5" draft={draft} onSend={handleSend} onEdit={setStep} />}
      </div>
    </div>);

}