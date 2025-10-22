import Link from 'next/link';
import { getActiveLocale, getDictionary } from '@/lib/i18n';

export default async function HomePage() {
  const locale = getActiveLocale();
  const messages = await getDictionary(locale);

  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold">{messages.hero.title}</h1>
      <p className="max-w-2xl text-lg text-slate-600">
        Wici to platforma skupiająca lokalną społeczność wokół wydarzeń,
        tradycji i pasji.
      </p>
      <Link
        href="/events"
        className="inline-block rounded bg-primary px-4 py-2 font-medium text-white transition hover:bg-primary-dark"
      >
        {messages.hero.cta}
      </Link>
    </section>
  );
}
