import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LockIcon, AlertCircleIcon } from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { Button } from '../components/ui/Button';
import { Field, Input } from '../components/ui/Field';
import { useApp } from '../contexts/AppContext';

export function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('praxis@drmatin.de');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || password.trim().length < 4) {
      setError('E-Mail oder Passwort ist nicht korrekt.');
      return;
    }
    setError('');
    setLoading(true);
    window.setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 700);
  };

  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="mx-auto flex w-full max-w-app flex-1 flex-col justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}>
          
          <Logo />
          <h1 className="mt-10 text-[28px] font-semibold leading-tight tracking-[-0.015em] text-ink-900">
            Anmelden
          </h1>
          <p className="mt-2 text-[15px] text-ink-500">
            Bitte melden Sie sich an, um Patientenfotos sicher zu teilen.
          </p>

          <form className="mt-8 space-y-5" onSubmit={submit} noValidate>
            <Field label="E-Mail-Adresse" htmlFor="login-email">
              <Input
                id="login-email"
                type="email"
                inputMode="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                invalid={Boolean(error)} />
              
            </Field>
            <Field label="Passwort" htmlFor="login-password">
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                invalid={Boolean(error)} />
              
            </Field>

            {error &&
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-[14px] text-rose-600"
              role="alert">
              
                <AlertCircleIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {error}
              </motion.p>
            }

            <Button type="submit" size="lg" fullWidth loading={loading}>
              {loading ? 'Anmelden …' : 'Anmelden'}
            </Button>
          </form>

          <p className="mt-8 flex items-center justify-center gap-2 text-[12px] text-ink-400">
            <LockIcon className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
            Verschlüsselte Verbindung · Zugriff nur für die Praxis
          </p>
        </motion.div>
      </div>
    </div>);

}