import React from 'react';
import { useNavigate } from 'react-router-dom';
import { InboxIcon } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ShareListItem } from '../components/ShareListItem';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../contexts/AppContext';
import { shareStatus } from '../utils/format';

export function History() {
  const { shares } = useApp();
  const navigate = useNavigate();
  const active = shares.filter((share) => shareStatus(share) !== 'abgelaufen');
  const expired = shares.filter((share) => shareStatus(share) === 'abgelaufen');

  return (
    <AppShell>
      <h1 className="text-[26px] font-semibold tracking-[-0.015em] text-ink-900 lg:text-[32px]">
        Freigaben
      </h1>
      <p className="mt-2 text-[15px] text-ink-500">
        Alle versendeten Links mit Status und Ablaufdatum.
      </p>

      {shares.length === 0 ?
      <Card className="mt-6 flex flex-col items-center px-6 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-300">
            <InboxIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-[15px] font-medium text-ink-800">Noch keine Freigaben</p>
          <Button className="mt-5" onClick={() => navigate('/neu')}>
            Erste Fotos teilen
          </Button>
        </Card> :

      <div className="mt-7 space-y-8">
          {active.length > 0 &&
        <section aria-labelledby="active-heading">
              <h2
            id="active-heading"
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.08em] text-ink-400">
            
                Verfügbar
              </h2>
              <ul className="space-y-2.5">
                {active.map((share) =>
            <ShareListItem key={share.id} share={share} />
            )}
              </ul>
            </section>
        }
          {expired.length > 0 &&
        <section aria-labelledby="expired-heading">
              <h2
            id="expired-heading"
            className="mb-3 text-[13px] font-medium uppercase tracking-[0.08em] text-ink-400">
            
                Abgelaufen
              </h2>
              <ul className="space-y-2.5">
                {expired.map((share) =>
            <ShareListItem key={share.id} share={share} />
            )}
              </ul>
            </section>
        }
        </div>
      }
    </AppShell>);

}