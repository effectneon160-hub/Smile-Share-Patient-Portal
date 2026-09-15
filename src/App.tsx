import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import { Toaster } from './components/ui/Toaster';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { ShareFlow } from './pages/ShareFlow';
import { Success } from './pages/Success';
import { History } from './pages/History';
import { ShareDetail } from './pages/ShareDetail';
import { PatientEmail } from './pages/PatientEmail';
import { PatientPage } from './pages/PatientPage';
import { DEMO_TOKEN } from './data/shares';
import type { PatientLinkState } from './types';

type StartScreen = 'login' | 'dashboard' | 'patientenseite';

interface AppProps {
  /** Screen the prototype opens on */
  startScreen?: StartScreen;
  /** State the patient link resolves to when opened */
  patientLinkState?: PatientLinkState;
}

function RequireAuth({ children }: {children: React.ReactNode;}) {
  const { authenticated } = useApp();
  if (!authenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function StartRedirect({ startScreen }: {startScreen: StartScreen;}) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') return;
    if (startScreen === 'dashboard') navigate('/dashboard', { replace: true });
    if (startScreen === 'patientenseite') navigate(`/share/${DEMO_TOKEN}`, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startScreen]);

  return null;
}

export function App({
  startScreen = 'login',
  patientLinkState = 'aktiv'
}: AppProps) {
  return (
    <AppProvider
      patientLinkState={patientLinkState}
      startAuthenticated={startScreen === 'dashboard'}>
      
      <BrowserRouter>
        <StartRedirect startScreen={startScreen} />
        <Toaster />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard"
            element={
            <RequireAuth>
                <Dashboard />
              </RequireAuth>
            } />
          
          <Route
            path="/neu"
            element={
            <RequireAuth>
                <ShareFlow />
              </RequireAuth>
            } />
          
          <Route
            path="/erfolg/:id"
            element={
            <RequireAuth>
                <Success />
              </RequireAuth>
            } />
          
          <Route
            path="/freigaben"
            element={
            <RequireAuth>
                <History />
              </RequireAuth>
            } />
          
          <Route
            path="/freigabe/:id"
            element={
            <RequireAuth>
                <ShareDetail />
              </RequireAuth>
            } />
          
          <Route path="/mail/:token" element={<PatientEmail />} />
          <Route path="/share/:token" element={<PatientPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>);

}