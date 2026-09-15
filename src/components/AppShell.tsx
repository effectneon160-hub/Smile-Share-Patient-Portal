import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';
import { HomeIcon, PlusIcon, ListIcon, LockIcon, LogOutIcon } from 'lucide-react';
import { Logo } from './ui/Logo';
import { useApp } from '../contexts/AppContext';

const navItems = [
{ to: '/dashboard', label: 'Übersicht', icon: HomeIcon },
{ to: '/neu', label: 'Teilen', icon: PlusIcon },
{ to: '/freigaben', label: 'Freigaben', icon: ListIcon }];


export function AppShell({ children }: {children: React.ReactNode;}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useApp();

  return (
    <div className="min-h-full bg-ink-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col justify-between border-r border-ink-100 bg-white px-5 py-6 lg:flex">
        <div>
          <Logo />
          <nav className="mt-9 space-y-1" aria-label="Hauptnavigation">
            {navItems.map((item) =>
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
              twMerge(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors duration-150 ease-premium',
                isActive ?
                'bg-ink-800 text-white' :
                'text-ink-500 hover:bg-ink-50 hover:text-ink-800'
              )
              }>
              
                <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                {item.label}
              </NavLink>
            )}
          </nav>
        </div>
        <div className="space-y-4">
          <p className="flex items-center gap-2 text-[12px] font-medium text-ink-400">
            <LockIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            Sichere Verbindung
          </p>
          <div className="flex items-center justify-between border-t border-ink-100 pt-4">
            <div>
              <p className="text-[14px] font-medium text-ink-800">Dr. Matin</p>
              <p className="text-[12px] text-ink-400">Praxisinhaber</p>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="rounded-lg p-2 text-ink-300 transition-colors duration-150 ease-premium hover:bg-ink-50 hover:text-ink-700"
              aria-label="Abmelden">
              
              <LogOutIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur lg:hidden">
        <div className="mx-auto flex h-16 max-w-app items-center justify-between px-5">
          <Logo compact />
          <span className="flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-medium text-teal-700">
            <LockIcon className="h-3 w-3" aria-hidden="true" />
            Sicher
          </span>
        </div>
      </header>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-app px-5 pb-28 pt-6 lg:max-w-5xl lg:px-10 lg:pb-16 lg:pt-10">
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
        aria-label="Hauptnavigation">
        
        <ul className="mx-auto flex max-w-app">
          {navItems.map((item) => {
            const active =
            location.pathname === item.to ||
            item.to === '/freigaben' && location.pathname.startsWith('/freigabe');
            return (
              <li key={item.to} className="flex-1">
                <NavLink
                  to={item.to}
                  className={twMerge(
                    'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-150 ease-premium',
                    active ? 'text-ink-900' : 'text-ink-400'
                  )}>
                  
                  <item.icon
                    className={twMerge('h-5 w-5', active && 'text-teal-500')}
                    aria-hidden="true" />
                  
                  {item.label}
                </NavLink>
              </li>);

          })}
        </ul>
      </nav>
    </div>);

}