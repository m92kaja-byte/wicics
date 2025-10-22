'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { Locale, Messages } from '@/lib/i18n';
import { AUTH_TOKEN_COOKIE, login } from '@/lib/auth';
import { ApiError } from '@/lib/api';

const ONE_DAY_SECONDS = 60 * 60 * 24;

type LoginFormProps = {
  locale: Locale;
  messages: Messages;
};

export default function LoginForm({ locale, messages }: LoginFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="space-y-4 rounded border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={async (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const email = String(formData.get('email') ?? '').trim();
        const password = String(formData.get('password') ?? '');

        setError(null);

        if (!email || !password) {
          setError(messages.admin.invalidCredentials);
          return;
        }

        try {
          const result = await login(email, password);
          document.cookie = `${AUTH_TOKEN_COOKIE}=${result.token}; path=/; max-age=${result.expiresInSeconds || ONE_DAY_SECONDS}; SameSite=Lax`;

          startTransition(() => {
            router.push('/admin/dashboard');
            router.refresh();
          });
        } catch (err) {
          if (err instanceof ApiError && err.status === 401) {
            setError(messages.admin.invalidCredentials);
            return;
          }

          setError(messages.admin.genericError);
          console.error('Login failed', err);
        }
      }}
    >
      <div className="space-y-2 text-left">
        <label className="block text-sm font-medium text-slate-600" htmlFor="email">
          {messages.admin.email}
        </label>
        <input
          autoComplete="email"
          className="w-full rounded border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none"
          id="email"
          name="email"
          placeholder={`admin@wici.${locale}`}
          type="email"
          disabled={isPending}
          required
        />
      </div>
      <div className="space-y-2 text-left">
        <label className="block text-sm font-medium text-slate-600" htmlFor="password">
          {messages.admin.password}
        </label>
        <input
          autoComplete="current-password"
          className="w-full rounded border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none"
          id="password"
          name="password"
          type="password"
          disabled={isPending}
          required
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        className="w-full rounded bg-primary px-4 py-2 font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? `${messages.actions.login}…` : messages.actions.login}
      </button>
    </form>
  );
}
