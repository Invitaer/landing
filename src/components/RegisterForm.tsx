'use client';

import { type FormEvent, useState } from 'react';
import { ApiError, registerAccount, resendVerification } from '@/lib/auth';
import { userDashboardUrl } from '@/lib/urls';

type ResendState = 'idle' | 'sending' | 'sent';

function errorMessage(error: unknown): string {
  if (error instanceof ApiError && error.status === 400) {
    return 'Revisa los datos: el correo debe ser válido y todos los campos son obligatorios.';
  }
  if (error instanceof ApiError) {
    return 'No pudimos crear tu cuenta. Si ese correo ya está registrado, inicia sesión; si no, inténtalo más tarde.';
  }
  return 'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.';
}

const inputClass =
  'mt-1 w-full rounded-xl border border-sand bg-white px-4 py-3 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30';

export default function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [resend, setResend] = useState<ResendState>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const cleanEmail = email.trim();
      await registerAccount({ name: name.trim(), email: cleanEmail, password });
      setRegisteredEmail(cleanEmail);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function onResend() {
    if (!registeredEmail) return;
    setResend('sending');
    // The API answers the same whether or not the address exists, and a
    // failure here has nothing useful to tell the user either.
    await resendVerification(registeredEmail).catch(() => undefined);
    setResend('sent');
  }

  if (registeredEmail) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-3xl">
          ✉️
        </div>
        <h3 className="mt-6 font-serif text-3xl text-ink">Confirma tu correo</h3>
        <p className="mt-4 text-ink/70">Te enviamos un enlace de confirmación a</p>
        <p className="mt-1 font-semibold text-ink">{registeredEmail}</p>
        <p className="mt-4 text-sm text-ink/60">
          Abre el enlace para activar tu cuenta: hasta confirmarlo no podrás iniciar sesión. El
          enlace vence en 24 horas. Si no lo ves, revisa la carpeta de spam.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onResend}
            disabled={resend === 'sending'}
            className="rounded-full border border-gold px-6 py-3 text-sm font-medium text-gold-dark transition hover:bg-gold/10 disabled:opacity-60"
          >
            {resend === 'sending' ? 'Enviando…' : 'Reenviar correo'}
          </button>
          <a
            href={`${userDashboardUrl()}/login`}
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink/85"
          >
            Ir a iniciar sesión
          </a>
        </div>
        {resend === 'sent' && (
          <p role="status" className="mt-4 text-sm text-ink/60">
            Si esa dirección tiene una cuenta pendiente, te enviamos un nuevo enlace.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div>
        <label htmlFor="name" className="text-sm font-medium text-ink/80">
          Nombre
        </label>
        <input
          id="name"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink/80">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="password" className="text-sm font-medium text-ink/80">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="confirm" className="text-sm font-medium text-ink/80">
            Confirmar contraseña
          </label>
          <input
            id="confirm"
            type="password"
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-gold px-6 py-4 font-medium text-white shadow-lg shadow-gold/30 transition hover:bg-gold-dark disabled:opacity-60"
      >
        {submitting ? 'Creando tu cuenta…' : 'Crear mi cuenta'}
      </button>
      <p className="text-center text-sm text-ink/60">
        ¿Ya tienes cuenta?{' '}
        <a href={`${userDashboardUrl()}/login`} className="font-medium text-gold-dark underline">
          Inicia sesión
        </a>
      </p>
    </form>
  );
}
