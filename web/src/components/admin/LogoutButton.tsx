'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { AUTH_TOKEN_COOKIE } from '@/lib/auth';

type LogoutButtonProps = {
  label: string;
};

export default function LogoutButton({ label }: LogoutButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    document.cookie = `${AUTH_TOKEN_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
    startTransition(() => {
      router.push('/admin/login');
      router.refresh();
    });
  };

  return (
    <button
      className="rounded border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-primary hover:text-primary disabled:opacity-60"
      disabled={isPending}
      onClick={handleLogout}
      type="button"
    >
      {label}
    </button>
  );
}
