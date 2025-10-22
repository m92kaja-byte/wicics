import Link from 'next/link';
import LangSwitch from '@/components/LangSwitch';
import LogoutButton from '@/components/admin/LogoutButton';
import type { Locale, Messages } from '@/lib/i18n';

type NavProps = {
  isAuthenticated: boolean;
  locale: Locale;
  localeCookieKey: string;
  messages: Messages;
};

export default function Nav({
  isAuthenticated,
  locale,
  localeCookieKey,
  messages
}: NavProps) {
  const adminHref = isAuthenticated ? '/admin/dashboard' : '/admin/login';

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold text-primary">
          Wici
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary-dark">
            {messages.nav.home}
          </Link>
          <Link href="/events" className="hover:text-primary-dark">
            {messages.nav.events}
          </Link>
          <Link href="/gallery" className="hover:text-primary-dark">
            {messages.nav.gallery}
          </Link>
          <Link href={adminHref} className="hover:text-primary-dark">
            {messages.nav.admin}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <LangSwitch
            cookieKey={localeCookieKey}
            locale={locale}
            options={[
              { value: 'pl', label: messages.actions.switchToPolish },
              { value: 'fr', label: messages.actions.switchToFrench }
            ]}
          />
          {isAuthenticated ? (
            <LogoutButton label={messages.actions.logout} />
          ) : (
            <Link
              href="/admin/login"
              className="text-xs font-semibold text-primary hover:text-primary-dark"
            >
              {messages.actions.login}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
