import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import { AUTH_TOKEN_COOKIE } from '@/lib/auth';
import { getActiveLocale, getDictionary } from '@/lib/i18n';

export default async function AdminLoginPage() {
  const cookieStore = cookies();
  const existingToken = cookieStore.get(AUTH_TOKEN_COOKIE)?.value;

  if (existingToken) {
    redirect('/admin/dashboard');
  }

  const locale = getActiveLocale();
  const messages = await getDictionary(locale);

  return (
    <section className="mx-auto max-w-md space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">{messages.admin.loginTitle}</h1>
        <p className="text-slate-600">{messages.admin.loginSubtitle}</p>
      </header>
      <LoginForm locale={locale} messages={messages} />
      <p className="text-center text-sm text-slate-500">
        <Link className="text-primary hover:text-primary-dark" href="/">
          {messages.nav.home}
        </Link>
      </p>
    </section>
  );
}
