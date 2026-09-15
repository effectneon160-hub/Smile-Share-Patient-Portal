import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { PatientLinkState, Share } from '../types';
import { initialShares } from '../data/shares';

interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  shares: Share[];
  addShare: (share: Share) => void;
  markOpened: (token: string) => void;
  authenticated: boolean;
  login: () => void;
  logout: () => void;
  toasts: Toast[];
  notify: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
  patientLinkState: PatientLinkState;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  children,
  patientLinkState,
  startAuthenticated




}: {children: React.ReactNode;patientLinkState: PatientLinkState;startAuthenticated: boolean;}) {
  const [shares, setShares] = useState<Share[]>(initialShares);
  const [authenticated, setAuthenticated] = useState(startAuthenticated);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: Toast['tone'] = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((current) => [...current, { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 3200);
    },
    []
  );

  const addShare = useCallback((share: Share) => {
    setShares((current) => [share, ...current]);
  }, []);

  const markOpened = useCallback((token: string) => {
    setShares((current) =>
    current.map((share) =>
    share.token === token && !share.openedAt ?
    { ...share, openedAt: new Date().toISOString() } :
    share
    )
    );
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      shares,
      addShare,
      markOpened,
      authenticated,
      login: () => setAuthenticated(true),
      logout: () => setAuthenticated(false),
      toasts,
      notify,
      dismissToast,
      patientLinkState
    }),
    [shares, addShare, markOpened, authenticated, toasts, notify, dismissToast, patientLinkState]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}