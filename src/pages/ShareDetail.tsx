import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeftIcon,
  CopyIcon,
  CheckIcon,
  MailIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
  ClockIcon,
  LockIcon } from
'lucide-react';
import { AppShell } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { useApp } from '../contexts/AppContext';
import {
  expiryLabel,
  formatDate,
  formatDateTime,
  shareStatus,
  shareUrl } from
'../utils/format';

export function ShareDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { shares, notify } = useApp();
  const [copied, setCopied] = useState(false);
  const share = shares.find((item) => item.id === id);

  if (!share) {
    return (
      <AppShell>
        <p className="text-[15px] text-ink-500">Diese Freigabe wurde nicht gefunden.</p>
        <Button className="mt-4" variant="secondary" onClick={() => navigate('/freigaben')}>
          Zur Übersicht
        </Button>
      </AppShell>);

  }

  const status = shareStatus(share);
  const url = shareUrl(share.token);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {

      /* clipboard not available in preview */}
    setCopied(true);
    notify('Privater Link kopiert', 'info');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AppShell>
      <Link
        to="/freigaben"
        className="-ml-2 inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[14px] font-medium text-ink-500 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-900">
        
        <ChevronLeftIcon className="h-[18px] w-[18px]" aria-hidden="true" />
        Freigaben
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.015em] text-ink-900">
            {share.patientName}
          </h1>
          <p className="mt-1 text-[14px] text-ink-400">{share.patientEmail}</p>
        </div>
        <StatusBadge status={status} className="mt-1.5" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Privater Link</p>
          <p className="mt-2 break-all rounded-xl bg-ink-50 px-3.5 py-3 font-mono text-[12.5px] leading-relaxed text-ink-600">
            {url}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={copy}
              iconLeft={
              copied ?
              <CheckIcon className="h-4 w-4 text-mint-500" aria-hidden="true" /> :

              <CopyIcon className="h-4 w-4" aria-hidden="true" />

              }>
              
              {copied ? 'Kopiert' : 'Link kopieren'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate(`/mail/${share.token}`)}
              iconLeft={<MailIcon className="h-4 w-4" aria-hidden="true" />}>
              
              E-Mail ansehen
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate(`/share/${share.token}`)}
              iconLeft={<ExternalLinkIcon className="h-4 w-4" aria-hidden="true" />}>
              
              Patientenseite
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[12px] text-ink-400">
            <LockIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            Zufällig erzeugter Link · nicht öffentlich auffindbar
          </p>
        </Card>

        <Card className="divide-y divide-ink-100 lg:col-span-2">
          <div className="flex items-start gap-3 pb-3.5">
            <ClockIcon className="mt-0.5 h-4 w-4 text-ink-300" aria-hidden="true" />
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Gültigkeit</p>
              <p className="mt-0.5 text-[15px] font-medium text-ink-900">
                {formatDate(share.expiresAt)}
              </p>
              <p className="text-[13px] text-ink-400">{expiryLabel(share)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-3.5">
            <MailIcon className="mt-0.5 h-4 w-4 text-ink-300" aria-hidden="true" />
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Versand</p>
              <p className="mt-0.5 text-[15px] font-medium text-ink-900">
                {formatDate(share.sentAt)}
              </p>
              <p className="text-[13px] text-ink-400">
                {share.openedAt ? `Geöffnet am ${formatDate(share.openedAt)}` : 'Noch nicht geöffnet'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-3.5">
            <ShieldCheckIcon className="mt-0.5 h-4 w-4 text-mint-500" aria-hidden="true" />
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Einwilligung</p>
              <p className="mt-0.5 text-[15px] font-medium text-mint-700">Bestätigt</p>
              <p className="text-[13px] text-ink-400">
                {formatDateTime(share.consentConfirmedAt)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="grid grid-cols-2 gap-3 lg:col-span-2">
          {[
          { label: 'Vorher', url: share.beforeUrl },
          { label: 'Nachher', url: share.afterUrl }].
          map((photo) =>
          <figure key={photo.label} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink-100 shadow-soft">
                <img
                src={photo.url}
                alt={`${photo.label}-Foto von ${share.patientName}`}
                className="h-full w-full object-cover" />
              
              </div>
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-ink-900/70 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                {photo.label}
              </figcaption>
            </figure>
          )}
        </div>
        <Card className="bg-ink-50/60 shadow-none lg:col-span-3">
          <p className="text-[12px] uppercase tracking-[0.08em] text-ink-400">Nachricht</p>
          <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-ink-600">
            {share.message}
          </p>
        </Card>
      </div>
    </AppShell>);

}