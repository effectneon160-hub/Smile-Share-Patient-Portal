export type ShareStatus = 'gesendet' | 'aktiv' | 'abgelaufen';

export type ExpiryDays = 30 | 60 | 90;

export interface Share {
  id: string;
  token: string;
  patientName: string;
  patientEmail: string;
  beforeUrl: string;
  afterUrl: string;
  message: string;
  consentConfirmedAt: string;
  expiryDays: ExpiryDays;
  sentAt: string;
  expiresAt: string;
  openedAt: string | null;
}

export interface ShareDraft {
  patientName: string;
  patientEmail: string;
  beforeUrl: string | null;
  afterUrl: string | null;
  message: string;
  consentConfirmedAt: string | null;
  expiryDays: ExpiryDays;
}

export type PatientLinkState = 'aktiv' | 'abgelaufen' | 'ungültig';