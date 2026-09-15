import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeftIcon, LockIcon } from 'lucide-react';
import { ToothMark } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';
import { useApp } from '../contexts/AppContext';
import { formatDate } from '../utils/format';

export function PatientEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { shares } = useApp();
  const share = shares.find((item) => item.token === token);
  const firstName = share?.patientName.split(' ')[0] ?? 'Patient';

  return (
    <div className="min-h-full bg-ink-100 pb-12">
      <div className="mx-auto max-w-app px-5 pt-5 lg:max-w-2xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="-ml-2 mb-4 inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[13px] font-medium text-ink-500 transition-colors duration-150 ease-premium hover:bg-white hover:text-ink-900">
          
          <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
          Zurück zur Praxisansicht
        </button>

        <p className="mb-2 text-center text-[12px] text-ink-400">
          So sieht die E-Mail beim Patienten aus
        </p>

        <div className="overflow-hidden rounded-card border border-ink-200 bg-white shadow-soft">
          <div className="border-b border-ink-100 px-5 py-4">
            <p className="text-[13px] text-ink-400">
              Von <span className="font-medium text-ink-700">Zahnarztpraxis Dr. Matin</span>
            </p>
            <p className="mt-1 text-[15px] font-semibold text-ink-900">
              Ihre Vorher-Nachher-Fotos sind bereit
            </p>
            <p className="mt-0.5 text-[12px] text-ink-400">
              An {share?.patientEmail ?? 'patient@example.de'}
            </p>
          </div>

          <div className="px-6 py-8">
            <ToothMark className="h-8 w-8" />
            <p className="mt-6 text-[17px] font-semibold text-ink-900">Hallo {firstName},</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              Ihre persönlichen Vorher-Nachher-Fotos liegen für Sie bereit. Sie können sie über den
              folgenden privaten Link ansehen.
            </p>

            <Button
              size="lg"
              fullWidth
              className="mt-6"
              onClick={() => navigate(`/share/${token}`)}>
              
              Meine Fotos ansehen
            </Button>

            <p className="mt-4 text-[13px] leading-relaxed text-ink-400">
              Der Link ist persönlich und nur für Sie bestimmt.
              {share ? ` Er ist bis zum ${formatDate(share.expiresAt)} gültig.` : ''}
            </p>

            <div className="mt-8 border-t border-ink-100 pt-5 text-[12px] leading-relaxed text-ink-400">
              <p className="font-medium text-ink-600">Zahnarztpraxis Dr. Matin</p>
              <p>Berlin · 030 89502233</p>
              <p className="mt-2 flex items-center gap-1.5">
                <LockIcon className="h-3 w-3 text-teal-500" aria-hidden="true" />
                Vertraulich · Bitte nicht weiterleiten
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>);

}