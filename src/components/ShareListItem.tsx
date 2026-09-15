import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { StatusBadge } from './ui/StatusBadge';
import { expiryLabel, initials, relativeSent, shareStatus } from '../utils/format';
import type { Share } from '../types';

export function ShareListItem({ share }: {share: Share;}) {
  const status = shareStatus(share);
  return (
    <li>
      <Link
        to={`/freigabe/${share.id}`}
        className="group flex items-center gap-3.5 rounded-card border border-ink-100 bg-white p-4 shadow-soft transition-[border-color,box-shadow,transform] duration-150 ease-premium hover:border-ink-200 hover:shadow-lift active:scale-[0.995]">
        
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-50 text-[14px] font-semibold text-ink-600"
          aria-hidden="true">
          
          {initials(share.patientName)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-[15px] font-medium text-ink-900">
              {share.patientName}
            </span>
            <StatusBadge status={status} />
          </span>
          <span className="mt-1 block truncate text-[13px] text-ink-400">
            {relativeSent(share.sentAt)}
            <span className="mx-1.5 text-ink-200">·</span>
            {expiryLabel(share)}
          </span>
        </span>
        <ChevronRightIcon
          className="h-[18px] w-[18px] shrink-0 text-ink-200 transition-colors duration-150 ease-premium group-hover:text-ink-400"
          aria-hidden="true" />
        
      </Link>
    </li>);

}