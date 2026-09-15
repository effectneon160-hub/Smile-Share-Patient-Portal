import type { Share, ShareStatus } from '../types';

const dateFmt = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
});

const dateTimeFmt = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

export function formatDate(iso: string): string {
  return dateFmt.format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return `${dateTimeFmt.format(new Date(iso))} Uhr`;
}

export function daysLeft(iso: string): number {
  const diff = new Date(iso).getTime() - Date.now();
  return Math.ceil(diff / (24 * 60 * 60 * 1000));
}

export function shareStatus(share: Share): ShareStatus {
  if (daysLeft(share.expiresAt) <= 0) return 'abgelaufen';
  return share.openedAt ? 'aktiv' : 'gesendet';
}

export function expiryLabel(share: Share): string {
  const left = daysLeft(share.expiresAt);
  if (left <= 0) return `Abgelaufen am ${formatDate(share.expiresAt)}`;
  if (left === 1) return 'Läuft morgen ab';
  return `Läuft in ${left} Tagen ab`;
}

export function relativeSent(iso: string): string {
  const diffH = Math.floor((Date.now() - new Date(iso).getTime()) / (60 * 60 * 1000));
  if (diffH < 1) return 'gerade eben gesendet';
  if (diffH < 24) return `vor ${diffH} Std. gesendet`;
  const days = Math.floor(diffH / 24);
  if (days === 1) return 'gestern gesendet';
  if (days < 30) return `vor ${days} Tagen gesendet`;
  return `gesendet am ${formatDate(iso)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());
}

export function randomToken(length = 24): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function shareUrl(token: string): string {
  return `https://smile.drmatin.de/share/${token}`;
}

export function defaultMessage(name: string): string {
  const first = name.trim().split(' ')[0] || 'Patient';
  return `Hallo ${first},

wir freuen uns, Ihnen hier Ihre Vorher-Nachher-Fotos zu zeigen.

Bei Fragen können Sie sich jederzeit gerne an uns wenden.

Herzliche Grüße
Dr. Matin`;
}

export function initials(name: string): string {
  return name.
  trim().
  split(' ').
  filter(Boolean).
  slice(0, 2).
  map((part) => part[0]?.toUpperCase() ?? '').
  join('');
}