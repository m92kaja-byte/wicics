'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

type LangOption = {
  label: string;
  value: string;
};

type LangSwitchProps = {
  cookieKey: string;
  locale: string;
  options: LangOption[];
};

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export default function LangSwitch({
  cookieKey,
  locale,
  options
}: LangSwitchProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const setLocale = (value: string) => {
    document.cookie = `${cookieKey}=${value}; path=/; max-age=${ONE_YEAR_SECONDS}`;
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-2">
      {options.map((option) => {
        const isActive = option.value === locale;

        return (
          <button
            key={option.value}
            className={`rounded border px-2 py-1 text-xs transition ${
              isActive
                ? 'border-primary bg-primary text-white'
                : 'border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
            }`}
            disabled={isActive || isPending}
            onClick={() => setLocale(option.value)}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
