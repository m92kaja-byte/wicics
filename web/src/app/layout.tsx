import type { ReactNode } from 'react';
import { cookies } from 'next/headers';
import { Inter } from 'next/font/google';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import '@/styles/globals.css';
import { AUTH_TOKEN_COOKIE } from '@/lib/auth';
import { getActiveLocale, getDictionary, getLocaleCookieKey } from '@/lib/i18n';

const inter = Inter({ subsets: ['latin'] });

type RootLayoutProps = {
  children: ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const locale = getActiveLocale();
  const messages = await getDictionary(locale);
  const cookieStore = cookies();
  const isAuthenticated = Boolean(cookieStore.get(AUTH_TOKEN_COOKIE)?.value);

  return (
    <html lang={locale}>
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <Nav
          isAuthenticated={isAuthenticated}
          locale={locale}
          localeCookieKey={getLocaleCookieKey()}
          messages={messages}
        />
        <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12">
          {children}
        </main>
        <Footer messages={messages} />
      </body>
    </html>
  );
}
