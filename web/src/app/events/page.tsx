import { getActiveLocale, getDictionary } from '@/lib/i18n';

const sampleEvents = [
  {
    id: 1,
    date: '2025-03-21',
    title: 'Wiosenne spotkanie'
  },
  {
    id: 2,
    date: '2025-04-15',
    title: 'Warsztaty rękodzieła'
  }
];

export default async function EventsPage() {
  const locale = getActiveLocale();
  const messages = await getDictionary(locale);

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{messages.nav.events}</h1>
        <p className="text-slate-600">
          Nadchodzące wydarzenia społeczności Wici.
        </p>
      </header>
      <ul className="space-y-4">
        {sampleEvents.map((event) => (
          <li
            key={event.id}
            className="rounded border border-slate-200 bg-white p-4 shadow-sm"
          >
            <span className="text-xs uppercase text-slate-400">
              {new Date(event.date).toLocaleDateString(locale)}
            </span>
            <h2 className="text-xl font-medium">{event.title}</h2>
          </li>
        ))}
      </ul>
    </section>
  );
}
