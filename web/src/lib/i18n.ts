import { cookies } from 'next/headers';
import fr from '../../public/locales/fr/common.json';
import pl from '../../public/locales/pl/common.json';

export const locales = ['pl', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pl';

const LOCALE_COOKIE_KEY = 'wici-locale';

const dictionaries = {
  pl,
  fr
} satisfies Record<Locale, typeof pl>;

export type Messages = (typeof dictionaries)[Locale];

export function resolveLocale(candidate?: string | null): Locale {
  if (candidate && locales.includes(candidate as Locale)) {
    return candidate as Locale;
  }

  return defaultLocale;
}

export function getActiveLocale(): Locale {
  const store = cookies();
  const cookieLocale = store.get(LOCALE_COOKIE_KEY)?.value;
  return resolveLocale(cookieLocale);
}

export async function getDictionary(locale: Locale): Promise<Messages> {
  return dictionaries[locale];
}

export function getLocaleCookieKey(): string {
  return LOCALE_COOKIE_KEY;
}
